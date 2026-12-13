import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  filterClusters,
  listingStatusOf,
  type FilterableCluster,
} from "./cluster-filters.ts";

function cluster(partial: Partial<FilterableCluster> & Pick<FilterableCluster, "name">): FilterableCluster {
  return {
    legalName: "",
    address: "",
    category: "transformacion",
    listingStatus: "activo",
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
});
