# Encanto Capilar

Landing page desarrollada para **Encanto Capilar**, un emprendimiento especializado en alisados y tratamientos capilares.

El sitio web presenta los servicios, beneficios, testimonios y medios de contacto del negocio, con un diseño adaptable a dispositivos móviles y computadores.

## Tecnologías utilizadas

- React
- Vite
- JavaScript
- CSS

## Instalación y ejecución

Para ejecutar el proyecto localmente, sigue estos pasos:

**1. Instalar las dependencias**

```bash
npm install
```

**2. Iniciar el servidor de desarrollo**

```bash
npm run dev
```

**3. Generar la versión de producción**

```bash
npm run build
```

Este comando genera la carpeta `dist` con los archivos optimizados para publicar la página.

**4. Previsualizar la versión de producción**

```bash
npm run preview
```

## Organización del proyecto

El proyecto está organizado para facilitar el mantenimiento y la actualización del contenido.

### Configuración del contenido

La información principal de la página se administra desde tres archivos:

| Archivo                  | Función                                                                      |
| ------------------------ | ---------------------------------------------------------------------------- |
| `src/config/business.js` | Información del negocio, contacto, dirección, horarios y redes sociales.     |
| `src/config/content.js`  | Textos, servicios, preguntas frecuentes, testimonios e imágenes.             |
| `src/config/seo.js`      | Configuración SEO, metadatos e información para compartir en redes sociales. |

### Estructura de carpetas

- `public/images/`: imágenes utilizadas en la página web.
- `assets-originales/`: fotografías originales y archivos de imagen que no se publican.
- `plugins/`: complemento de Vite encargado de generar los elementos SEO.
- `src/components/`: componentes y secciones de la página.
- `src/hooks/`: hooks personalizados para gestionar animaciones, visibilidad y carruseles.
- `src/utils/`: funciones auxiliares.
- `src/styles/`: hojas de estilo organizadas por componentes y secciones.

## Características

- Diseño adaptable a dispositivos móviles y computadores.
- Secciones informativas sobre servicios y tratamientos capilares.
- Galería de imágenes con carruseles.
- Testimonios de clientes.
- Acceso directo a WhatsApp.
- Preguntas frecuentes.
- Optimización SEO y datos estructurados.
- Generación de `robots.txt` y `sitemap.xml` durante la compilación.
- Animaciones que respetan la preferencia de movimiento reducido del usuario.

## Convenciones de desarrollo

- Los estilos utilizan la metodología BEM para organizar las clases CSS.
- Los colores y las tipografías se administran mediante variables en `tokens.css`.
- Los estilos están separados por componentes y secciones.
- Las imágenes deben estar optimizadas y contar con dimensiones y textos alternativos descriptivos.
- Los carruseles comparten controles y respetan las preferencias de accesibilidad.

---

**Proyecto:** Encanto Capilar  
**Tipo:** Landing page  
**Desarrollado con:** React + Vite
