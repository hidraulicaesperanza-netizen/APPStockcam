# stockVSM

App web instalable (PWA) para contar stock desde el celular y obtener diferencias contra el sistema.

## Publicar en GitHub Pages
1. Subí **todos** los archivos de esta carpeta (incluida `icons/`) a un repositorio.
2. Settings → Pages → Branch `main` / `(root)` → Save.
3. Abrí `https://TU-USUARIO.github.io/NOMBRE-DEL-REPO/` en el celular e instalala (Chrome: ⋮ → Instalar app).

## Uso
- Buscá un artículo, escribí lo contado y la app muestra la diferencia.
- 👁️ **Foto**: reconoce el artículo comparando con las fotos de referencia guardadas. Siempre te muestra los 5 más parecidos para que confirmes.
- 📸 (en cada artículo): guarda una foto de referencia. Conviene 2-3 fotos desde distintos ángulos.
- ▮▯▮ **Código**: lee códigos de barras/QR (Chrome en Android).
- ⬇ Excel: descarga todo, solo contados o solo diferencias. También respalda/restaura las fotos de referencia.

El reconocimiento visual descarga un modelo (~15 MB) la primera vez que se usa; después queda guardado y funciona sin internet.

## Actualizar el stock del sistema
Reemplazá `data.js` (formato `[codigo, nombre, stock]`) y subí el número de `CACHE` en `sw.js`.
Los conteos y las fotos guardadas se mantienen.
