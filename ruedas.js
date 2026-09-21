/**
 * =============================================================
 *  BASE DE DATOS DE LLANTAS BMX — ruedas.js
 * =============================================================
 *
 *  ¿CÓMO AÑADIR UNA LLANTA NUEVA?
 *  --------------------------------
 *  1. Copia cualquier bloque { ... }, entre comas.
 *  2. Rellena los campos con los datos del fabricante.
 *  3. Guarda el commit en GitHub → el sitio se actualiza solo.
 *
 *  CAMPOS OBLIGATORIOS:
 *  --------------------
 *  marca   → Nombre del fabricante  (ej: "tioga")
 *  modelo  → Nombre del modelo      (ej: "powerblock")  — null si no aplica
 *  medida  → Medida impresa en la llanta (ej: "20 x 1.75")
 *  mm      → ⚡ Diámetro exterior REAL en milímetros.
 *              Este es el dato más importante para los cálculos.
 *              Se mide con calibre o se busca en la hoja técnica del fabricante.
 *  pulgadas → Diámetro en pulgadas.
 *              Se calcula con: mm / 25.4  (o buscar en hoja técnica)
 *  peso    → Peso de la llanta SOLA en gramos (sin cámara).
 *              Poner null si no se conoce.
 *  iso     → Estándar de aro:
 *              406 = Rueda Ancha  (Expert XL, Pro, Élite) — aro BMX moderno
 *              451 = Rueda Delgada (Mini, Junior, Expert)  — aro BMX clásico/niños
 *              "cruiser" = Categoría Cruiser (ruedas 24")
 *
 *  EJEMPLO DE ENTRADA NUEVA:
 *  --------------------------
 *  {
 *      marca: "tioga",
 *      modelo: "fastr react",
 *      medida: "20 x 1.75",
 *      mm: 507,
 *      pulgadas: 19.93,
 *      peso: 300,
 *      iso: 406
 *  },
 * =============================================================
 */

const ruedas = [
  // ─────────────────────────────────────────────────────────
  //  ISO 451 — RUEDA DELGADA (Mini, Junior, Expert)
  // ─────────────────────────────────────────────────────────
  {
    marca: "maxxis",
    modelo: null,
    medida: "20 x 1-3/8",
    mm: 515,
    pulgadas: 20.27,
    peso: null,
    iso: 451,
  },
  {
    marca: "box",
    modelo: null,
    medida: "20 x 1-1/8",
    mm: 508,
    pulgadas: 19.96,
    peso: null,
    iso: 451,
  },
  {
    marca: "tioga",
    modelo: "powerblock",
    medida: "20 x 1-1/8",
    mm: 518,
    pulgadas: 20.36,
    peso: 470,
    iso: 451,
  },
  {
    marca: "box",
    modelo: null,
    medida: "20 x 1-3/8",
    mm: 508,
    pulgadas: 19.96,
    peso: null,
    iso: 451,
  },
  {
    marca: "tioga",
    modelo: "powerblock",
    medida: "20 x 1-3/8",
    mm: 531,
    pulgadas: 20.87,
    peso: null,
    iso: 451,
  },
  {
    marca: "kenda",
    modelo: "cosmo",
    medida: "20 x 1-3/8",
    mm: 520,
    pulgadas: 20.44,
    peso: null,
    iso: 451,
  },
  {
    marca: "tioga",
    modelo: "powerblock",
    medida: "os 20x1.6",
    mm: 534,
    pulgadas: 20.99,
    peso: 348,
    iso: 451,
  },
  {
    marca: "tioga",
    modelo: "powerblock",
    medida: "os 20x1.85",
    mm: 548,
    pulgadas: 21.54,
    peso: null,
    iso: 451,
  },

  // ─────────────────────────────────────────────────────────
  //  ISO 406 — RUEDA ANCHA (Expert XL, Pro, Élite)
  // ─────────────────────────────────────────────────────────
  {
    marca: "micleling",
    modelo: "",
    medida: "20 x 1.7",
    mm: 493,
    pulgadas: 19.4,
    peso: null,
    iso: 406,
  },
  {
    marca: "tioga",
    modelo: "powerblock",
    medida: "20 x 1.4",
    mm: 428,
    pulgadas: 16.85,
    peso: 295,
    iso: 406,
  },
  {
    marca: "tioga",
    modelo: "powerblock",
    medida: "20 x 1.6",
    mm: 495,
    pulgadas: 19.45,
    peso: 240,
    iso: 406,
  },
  {
    marca: "tioga",
    modelo: "fastr-x",
    medida: "20 x 1.6",
    mm: 494,
    pulgadas: 19.41,
    peso: 325,
    iso: 406,
  },
  {
    marca: "tioga",
    modelo: "fastr react",
    medida: "20 x 1.6",
    mm: 494,
    pulgadas: 19.41,
    peso: 280,
    iso: 406,
  },
  {
    marca: "alineation",
    modelo: "r1",
    medida: "20 x 1.6",
    mm: 498,
    pulgadas: 19.57,
    peso: 255,
    iso: 406,
  },
  {
    marca: "vee rubber",
    modelo: "speedster",
    medida: "20 x 1.6",
    mm: 496,
    pulgadas: 19.49,
    peso: 430,
    iso: 406,
  },
  {
    marca: "box",
    modelo: null,
    medida: "20 x 1.5",
    mm: 492,
    pulgadas: 19.34,
    peso: null,
    iso: 406,
  },
  {
    marca: "tioga",
    modelo: "powerblock",
    medida: "20 x 1.75",
    mm: 506,
    pulgadas: 19.89,
    peso: 310,
    iso: 406,
  },
  {
    marca: "tioga",
    modelo: "fastr-x",
    medida: "20 x 1.75",
    mm: 507,
    pulgadas: 19.93,
    peso: 335,
    iso: 406,
  },
  {
    marca: "tioga",
    modelo: "fastr react",
    medida: "20 x 1.75",
    mm: 507,
    pulgadas: 19.93,
    peso: 300,
    iso: 406,
  },
  {
    marca: "alineation",
    modelo: "r2",
    medida: "20 x 1.75",
    mm: 505,
    pulgadas: 19.85,
    peso: 340,
    iso: 406,
  },
  {
    marca: "maxxis",
    modelo: "torch",
    medida: "20 x 1.75",
    mm: 491,
    pulgadas: 19.3,
    peso: 380,
    iso: 406,
  },
  {
    marca: "intense",
    modelo: "mk2",
    medida: "20 x 1.75",
    mm: 490,
    pulgadas: 19.26,
    peso: 395,
    iso: 406,
  },
  {
    marca: "box",
    modelo: null,
    medida: "20 x 1.75",
    mm: 498,
    pulgadas: 19.57,
    peso: null,
    iso: 406,
  },
  {
    marca: "tioga",
    modelo: "powerblock",
    medida: "20 x 1.95",
    mm: 515,
    pulgadas: 20.24,
    peso: 380,
    iso: 406,
  },
  {
    marca: "kenda",
    modelo: "kompact",
    medida: "20 x 1.95",
    mm: 500,
    pulgadas: 19.65,
    peso: 455,
    iso: 406,
  },
  {
    marca: "goodyear",
    modelo: null,
    medida: "20 x 2.0",
    mm: 500,
    pulgadas: 19.65,
    peso: 650,
    iso: 406,
  },
  {
    marca: "arisun",
    modelo: "xlr8",
    medida: "20 x 2.2",
    mm: 517,
    pulgadas: 20.32,
    peso: 470,
    iso: 406,
  },
  {
    marca: "kenda",
    modelo: "kompact",
    medida: "20 x 1.75",
    mm: 491,
    pulgadas: 19.3,
    peso: null,
    iso: 406,
  },
  {
    marca: "tioga",
    modelo: "fastr-x",
    medida: "20 x 1.95",
    mm: 515,
    pulgadas: 20.24,
    peso: 385,
    iso: 406,
  },
  {
    marca: "alineation",
    modelo: "f1",
    medida: "20 x 1.95",
    mm: 512,
    pulgadas: 20.12,
    peso: 350,
    iso: 406,
  },
  {
    marca: "box",
    modelo: null,
    medida: "20 x 1.9",
    mm: 509,
    pulgadas: 20.0,
    peso: null,
    iso: 406,
  },

  // ─────────────────────────────────────────────────────────
  //  CRUISER — Ruedas 24"
  // ─────────────────────────────────────────────────────────

  {
    marca: "tioga",
    modelo: "powerblock",
    medida: "24 x 1.6",
    mm: 600,
    pulgadas: 23.58,
    peso: 470,
    iso: "cruiser",
  },
  {
    marca: "tioga",
    modelo: "powerblock",
    medida: "24 x 1.75",
    mm: 610,
    pulgadas: 23.97,
    peso: 470,
    iso: "cruiser",
  },
  {
    marca: "tioga",
    modelo: "powerblock",
    medida: "24 x 2.1",
    mm: 624,
    pulgadas: 24.52,
    peso: 470,
    iso: "cruiser",
  },
];

// ─────────────────────────────────────────────────────────────
//  LLANTAS DESACTIVADAS (datos incompletos o pendientes de medir)
//  Para reactivar: quitar los /* */ y el objeto pasará a estar activo.
// ─────────────────────────────────────────────────────────────
