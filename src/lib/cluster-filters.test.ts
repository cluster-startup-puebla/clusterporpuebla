import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import {
  filterClusters,
  isListedCluster,
  listingStatusOf,
  type FilterableCluster,
} from "./cluster-filters.ts";

function cluster(partial: Partial<FilterableCluster> & Pick<FilterableCluster, "name">): FilterableCluster {
  return {
    legalName: "",
    address: "",
    category: "transformacion",
    listingStatus: "activo",
    searchTerms: [],
    ...partial,
  };
}

describe("listingStatusOf", () => {
  it("keeps Activo and the agro subcluster contactable", () => {
    assert.equal(listingStatusOf("Activo"), "activo");
    assert.equal(listingStatusOf("Subclúster en Agro"), "activo");
  });

  it("does not hide Inactivo inside Activo", () => {
    assert.equal(listingStatusOf("Inactivo"), "inactivo");
    assert.equal(listingStatusOf("Independiente"), "independiente");
    assert.equal(listingStatusOf("En proceso"), "en_proceso");
  });
});

describe("filterClusters", () => {
  const rows = [
    cluster({
      name: "Clúster Automotriz Puebla-Tlaxcala",
      legalName: "Clúster Automotriz de la Región Puebla-Tlaxcala A.C.",
      address: "Puebla",
      category: "transformacion",
      listingStatus: "activo",
    }),
    cluster({
      name: "Clúster Agroalimentario",
      address: "Calle 16 Nte. 110, Segunda Secc, 75560 Esperanza, Pue.",
      category: "transformacion",
      listingStatus: "activo",
    }),
    cluster({
      name: "Clúster del Mueble",
      category: "transformacion",
      listingStatus: "inactivo",
    }),
    cluster({
      name: "Clúster de Turismo de Cholula",
      address: "Cholula, Puebla",
      category: "turismo",
      listingStatus: "activo",
    }),
  ];

  it("matches a sector by name", () => {
    const found = filterClusters(rows, { query: "automotriz", category: "all", status: "all" });
    assert.deepEqual(found.map((row) => row.name), ["Clúster Automotriz Puebla-Tlaxcala"]);
  });

  it("matches a municipality in the address", () => {
    const found = filterClusters(rows, { query: "esperanza", category: "all", status: "all" });
    assert.deepEqual(found.map((row) => row.name), ["Clúster Agroalimentario"]);
  });

  it("matches Cholula without an accent", () => {
    const found = filterClusters(rows, { query: "cholula", category: "all", status: "all" });
    assert.equal(found.length, 1);
  });

  it("filters Inactivo out of Activo", () => {
    const found = filterClusters(rows, { query: "", category: "all", status: "activo" });
    assert.equal(found.some((row) => row.listingStatus === "inactivo"), false);
    assert.equal(found.some((row) => row.name.includes("Mueble")), false);
  });

  it("ignores a query buried inside another word", () => {
    const found = filterClusters(
      [
        cluster({ name: "Plásticos", searchTerms: ["plasticos"] }),
        cluster({ name: "Agro", searchTerms: ["agricultura"] }),
      ],
      { query: "tic", category: "all", status: "all" },
    );
    assert.equal(found.length, 0);
    const cultura = filterClusters(
      [cluster({ name: "Agro", searchTerms: ["agricultura"] })],
      { query: "cultura", category: "all", status: "all" },
    );
    assert.equal(cultura.length, 0);
  });

  it("matches a plural that is not in the official name", () => {
    const found = filterClusters(
      [
        cluster({
          name: "Clúster del Mueble y la Madera",
          searchTerms: ["muebles", "carpinteria", "mobiliario"],
        }),
      ],
      { query: "muebles", category: "all", status: "all" },
    );
    assert.equal(found.length, 1);
  });
});

describe("public directory", () => {
  const rows = JSON.parse(
    readFileSync(new URL("../data/clusters.json", import.meta.url), "utf8"),
  ) as { name: string; status: string }[];

  it("lists only the 18 clusters whose status is Activo", () => {
    const listed = rows.filter((row) => isListedCluster(row.status));
    assert.equal(listed.length, 18);
    assert.equal(listed.every((row) => row.status === "Activo"), true);
    assert.equal(rows.some((row) => row.status !== "Activo" && isListedCluster(row.status)), false);
  });
});

describe("directory search terms", () => {
  const rows = JSON.parse(
    readFileSync(new URL("../data/clusters.json", import.meta.url), "utf8"),
  ).map((cluster: { name: string; legalName: string; address: string; searchTerms?: string[] }) => ({
    name: cluster.name,
    legalName: cluster.legalName ?? "",
    address: cluster.address ?? "",
    category: "transformacion" as const,
    listingStatus: "activo" as const,
    searchTerms: cluster.searchTerms ?? [],
  }));

  function namesFor(query: string) {
    return filterClusters(rows, { query, category: "all", status: "all" }).map((row) => row.name);
  }

  it("finds furniture from the plural", () => {
    assert.deepEqual(namesFor("muebles"), ["Clúster del Mueble y la Madera"]);
    assert.deepEqual(namesFor("mueble"), ["Clúster del Mueble y la Madera"]);
  });

  it("finds agro from alimentos", () => {
    assert.deepEqual(namesFor("alimentos"), ["Clúster Agroalimentario"]);
  });

  it("finds the creative economy from creativa and creativos", () => {
    assert.deepEqual(namesFor("creativa"), ["Clúster de Economía Creativa"]);
    assert.deepEqual(namesFor("creativos"), ["Clúster de Economía Creativa"]);
  });

  it("treats tecnologica as tech and startups", () => {
    assert.deepEqual(namesFor("tecnologica"), [
      "Clúster de Startups e Innovación",
      "Clúster de Tecnologías y Servicios Empresariales",
    ]);
    assert.deepEqual(namesFor("tecnológica"), namesFor("tecnologica"));
  });

  it("shares a sector word with the neighboring cluster", () => {
    assert.deepEqual(namesFor("salud"), [
      "Clúster de Química Farmacéutica",
      "Clúster de Turismo Médico",
    ]);
    assert.deepEqual(namesFor("automotriz"), [
      "Clúster Automotriz Puebla-Tlaxcala",
      "Clúster Metalmecánica",
    ]);
    assert.deepEqual(namesFor("sustentable"), [
      "Clúster Energético",
      "Clúster de Plásticos y Economía Circular",
    ]);
    assert.deepEqual(namesFor("turismo"), [
      "Clúster Vive Puebla",
      "Clúster de Turismo de Atlixco",
      "Clúster de Turismo Chignahuapan-Zacatlán",
      "Clúster de Turismo de Cholula",
      "Clúster Turístico Sierra Nororiental",
      "Clúster de Turismo de Xicotepec",
      "Clúster Turístico del Centro de Puebla",
      "Clúster de Turismo Médico",
    ]);
    assert.deepEqual(namesFor("cultura"), [
      "Clúster de Arte y Cultura",
      "Clúster de Economía Creativa",
      "Clúster de Turismo de Cholula",
    ]);
    assert.deepEqual(namesFor("alimentos"), ["Clúster Agroalimentario"]);
  });
});
