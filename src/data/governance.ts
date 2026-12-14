export type BoardSeat = {
  name: string;
  roleKey: "presidentRole" | "viceRole" | "secretaryRole" | "treasurerRole";
  clusterSlug?: string;
  photo?: string;
  vacant?: boolean;
  /** On a narrow screen this seat sits directly under the president. */
  leadsMobileStack?: boolean;
  /** Copy key for the seat rationale shown in the dialog. */
  rationaleKey?: "president" | "vice" | "secretary";
};

export const boardLead: BoardSeat = {
  name: "Roberto Javier López Méndez",
  roleKey: "presidentRole",
  clusterSlug: "cluster-de-educacion-y-desarrollo-del-talento",
  photo: "/gobernanza/roberto-javier-lopez-blanco.webp",
  rationaleKey: "president",
};

export const boardVice: BoardSeat = {
  name: "Yamil Álvarez",
  roleKey: "viceRole",
  clusterSlug: "cluster-de-startups-e-innovacion",
  photo: "/gobernanza/yamil-alvarez.webp",
  rationaleKey: "vice",
};

export const boardSeats: BoardSeat[] = [
  {
    name: "Silvia Ávila Cholula",
    roleKey: "secretaryRole",
    clusterSlug: "cluster-de-plasticos-y-economia-circular",
    photo: "/gobernanza/silvia-avila-blanco.webp",
    rationaleKey: "secretary",
  },
  {
    name: "",
    roleKey: "treasurerRole",
    vacant: true,
  },
];

export const liaison = {
  name: "María del Pilar Pozos",
  photo: "/gobernanza/maria-del-pilar-pozos.webp",
};
