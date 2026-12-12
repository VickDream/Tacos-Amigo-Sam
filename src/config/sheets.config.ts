/**
 * Configuración de integración con Google Sheets.
 *
 * Permite actualizar los cortes del día y sus precios directamente
 * desde la hoja de cálculo sin necesidad de modificar el código ni recompilar.
 */

export const sheetsConfig = {
  /**
   * Enlace público de Google Sheets proporcionado por el negocio.
   */
  spreadsheetUrl:
    "https://docs.google.com/spreadsheets/d/1ylGRu4_ZpRBDrJ0Latii1uI4uPKCgZgr/edit?usp=sharing&ouid=101802361131301685269&rtpof=true&sd=true",

  /**
   * ID único de la hoja de cálculo.
   */
  spreadsheetId: "1ylGRu4_ZpRBDrJ0Latii1uI4uPKCgZgr",

  /**
   * Endpoint de exportación CSV usando la API GViz de Google Sheets.
   * Soporta CORS de forma nativa desde el navegador web sin requerir API Keys.
   */
  csvExportUrl:
    "https://docs.google.com/spreadsheets/d/1ylGRu4_ZpRBDrJ0Latii1uI4uPKCgZgr/gviz/tq?tqx=out:csv",

  /**
   * Pestañas disponibles en la hoja de cálculo de Google Sheets.
   */
  tabs: {
    cortes: "Cortes",
    tacos: "Tacos",
    preparados: "Preparados",
    especialidades: "Especialidades",
    combos: "Combos",
    bebidas: "Bebidas",
    extras: "Extras con Costo",
    salsas: "Salsa",
  },

  /**
   * Nombre de la hoja o pestaña por defecto.
   */
  sheetName: "Cortes",

  /**
   * Si está activo, el menú consultará Google Sheets en tiempo real.
   */
  enabled: true,

  /**
   * Intervalo en milisegundos para verificar cambios automáticamente en segundo plano.
   * Por defecto: 20 segundos (20000 ms).
   */
  refreshIntervalMs: 20_000,
} as const;
