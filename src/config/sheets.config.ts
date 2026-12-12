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
    "https://docs.google.com/spreadsheets/d/1Eb7ySBIxNwVVkdggxnmQCIr_HD61ValV/edit?usp=sharing&ouid=105163846887675943417&rtpof=true&sd=true",

  /**
   * ID único de la hoja de cálculo.
   */
  spreadsheetId: "1Eb7ySBIxNwVVkdggxnmQCIr_HD61ValV",

  /**
   * Endpoint de exportación CSV usando la API GViz de Google Sheets.
   * Soporta CORS de forma nativa desde el navegador web sin requerir API Keys.
   */
  csvExportUrl:
    "https://docs.google.com/spreadsheets/d/1Eb7ySBIxNwVVkdggxnmQCIr_HD61ValV/gviz/tq?tqx=out:csv",

  /**
   * Nombre de la hoja o pestaña (opcional, por defecto toma la primera).
   */
  sheetName: "CORTES DEL DIA",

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
