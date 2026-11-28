/**
 * icrpg-es: traducción al español para el sistema ICRPG (icrpgme).
 * El archivo de idioma se registra desde module.json (campo "languages").
 * Este script solo avisa si el módulo se activa en un mundo con otro sistema.
 */
const MODULE_ID = "icrpg-es";

Hooks.once("init", () => {
  if (game.system.id !== "icrpgme") {
    console.warn(`${MODULE_ID} | Este módulo solo traduce el sistema ICRPG (icrpgme); sistema actual: ${game.system.id}.`);
    return;
  }
  console.log(`${MODULE_ID} | Traducción al español cargada. Selecciona "Español" en Ajustes > Idioma.`);
});
