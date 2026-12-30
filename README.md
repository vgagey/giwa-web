# Sitio web de GIWA {IA}

Sitio estático hecho con Jekyll y publicado en GitHub Pages. HTML, CSS y JavaScript simples, sin paso de compilación propio.

## Ver el sitio en tu computadora

Con Ruby instalado:

```bash
gem install jekyll webrick
jekyll serve
```

Queda en http://localhost:4000. Los cambios en `_config.yml` se ven al reiniciar el comando.

## Qué se cambia en `_config.yml`

| Dato | Para qué sirve |
|---|---|
| `dominio` | Dirección pública, sin barra final. La usan el mapa del sitio, la vista previa al compartir y la página 404 |
| `whatsapp` | Número con código de país, sólo dígitos. Vacío: no se muestra |
| `email` | Email de contacto. Vacío: no se muestra |
| `analytics` | ID de Google Analytics (`G-…`). Vacío: no se mide nada |

`dominio` tiene que coincidir con el archivo `CNAME`, que le indica a GitHub Pages el dominio propio.

## Dónde está cada cosa

| Lugar | Contenido |
|---|---|
| `index.html` | Home. Usa `assets/home.css`; el resto del sitio, `assets/site.css` |
| `_includes/` | Partes comunes: cabecera, menú, pie y tarjetas de servicios |
| `servicios/` | Servicios |
| `quienes-somos/` | Casos de éxito y política de datos |
| `contacto/` | Cotizador. Lógica en `assets/cotizador.js`, funcionalidades en `assets/cotizador-catalogo.js` |
| `demos/`, `simulador/`, `telegram/` | Demos. `telegram/` tiene su propio diseño y archivos |
| `portal-interno/` | Portal interno. No se indexa, pero la página es pública |

Los colores, botones y el pie están definidos en `home.css` y en `site.css`: si cambian, hay que tocar los dos.

## Crear una página

Cada página empieza con estos datos:

```yaml
---
raiz: "../"          # Camino hasta la carpeta principal
titulo: "Título · GIWA {IA}"
descripcion: "Una frase para buscadores y para compartir."
---
```

Opcionales: `buscadores: false` la oculta de los buscadores y del mapa del sitio; `canonica: "/servicios/"` indica que la página redirige a otra.

## Cómo trabajamos

Cada cambio va en una rama propia y entra a `main` por pull request.
