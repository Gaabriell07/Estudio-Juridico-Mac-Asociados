# Estudio Jurídico MAC Asociados — Sitio web

Página web del **Estudio MAC Asociados – Asesoría Integral S.A.C.**, dirigido por la
**Dra. Karla B. Morales Fiestas**, abogada laboral y tributaria en Castilla, Piura.
Incluye una sección para la **Red Jurídica Femenina del Perú**.

🌐 **En línea:** https://gaabriell07.github.io/Estudio-Juridico-Mac-Asociados/

## Tecnología

- [Astro](https://astro.build): sitio estático, rápido y sin dependencias en el navegador.
- Publicación automática en **GitHub Pages** con cada `push` a `main` (`.github/workflows/deploy.yml`).

## Editar el contenido

**Todos los textos, teléfonos, redes y enlaces están en un solo archivo:**
[`src/data/site.ts`](src/data/site.ts)

| Qué cambiar | Dónde |
|---|---|
| WhatsApp / teléfono | `firma.whatsapp`, `firma.telefonos` |
| Mensaje prellenado de WhatsApp | `firma.whatsappMensaje` |
| Dirección exacta y mapa | `firma.sedes`, `mapa.direccion`, `mapa.consulta` |
| Áreas de práctica | `areas.lista` |
| Biografía de la directora | `directora` |
| Sección de la Red | `red` |

Las imágenes están en `public/images/`. Para cambiar una, reemplaza el archivo y mantén el mismo nombre.

## Paleta

Azul marino `#14264a` / `#0b1730`, dorado `#b8955a`, crema `#faf6ef` y un acento vino `#8a2f4f`
para la Red Jurídica Femenina. Están definidos en `src/styles/global.css`.

## Desarrollo local

```bash
npm install
npm run dev      # http://localhost:4321/Estudio-Juridico-Mac-Asociados/
npm run build    # genera /dist
```

## Créditos de imágenes

Fotos de Piura vía Wikimedia Commons (CC BY-SA 4.0): Edward J. Quevedo Macalupú, Solperuano y Pitxiquin.
Las fotos de la Dra. Morales y el afiche de la Red provienen de sus redes oficiales.
