# ICRPG (Español)

Módulo de Foundry VTT (v13+) que añade la **traducción al español** del sistema [ICRPG](https://github.com/ClipplerBlood/icrpgme) (`icrpgme`), ya que el sistema no incluye español entre sus idiomas.

## Instalación

### Con manifiesto (recomendado)
1. En Foundry: **Configuración > Módulos complementarios > Instalar módulo**.
2. Pega en *URL del manifiesto*:
   ```
   https://github.com/razorin/icrpg-es/releases/latest/download/module.json
   ```
3. Pulsa **Instalar**.

### Instalación manual
1. Descarga `icrpg-es.zip` desde [Releases](https://github.com/razorin/icrpg-es/releases/latest).
2. Descomprímelo en `Data/modules/icrpg-es/` (debe quedar `Data/modules/icrpg-es/module.json`).
3. Reinicia Foundry.

## Uso
1. Crea o abre un mundo con el sistema **ICRPG**.
2. **Configuración > Gestionar módulos**: activa *ICRPG (Español)*.
3. **Configuración > Idioma preferido**: selecciona **Español**. Recarga.

## Estructura
```
module.json            # manifiesto (languages registra lang/es.json)
lang/es.json           # traducción
scripts/icrpg-es.mjs   # inicialización
.github/workflows/     # empaquetado automático de releases
```

## Publicar una versión (mantenedores)
1. Crea un release en GitHub con tag `v1.0.1` (el flujo ajusta la versión de `module.json`).
2. La acción adjunta `module.json` e `icrpg-es.zip`, y la URL de manifiesto `latest` funciona sola.

## Contribuir
Correcciones de traducción vía issues o pull requests sobre `lang/es.json`.

## Licencia
MIT
