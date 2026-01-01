# Archivos SEO para Palacios Apart

Esta carpeta contiene los archivos necesarios para el SEO y la optimización del sitio web.

## Archivos Creados

### ✅ Archivos ya creados:
- `robots.txt` - Instrucciones para los motores de búsqueda
- `sitemap.xml` - Mapa del sitio para indexación
- `site.webmanifest` - Manifest para PWA
- `browserconfig.xml` - Configuración para Windows tiles
- `.htaccess` - Configuración del servidor (Apache)

### 📝 Archivos que necesitas crear/agregar:

#### 1. Favicons (Recomendado usar un generador online)
Necesitas crear estos archivos de favicon:
- `favicon.svg` - Favicon moderno en formato SVG
- `favicon-16x16.png` - 16x16 pixels
- `favicon-32x32.png` - 32x32 pixels
- `favicon-192x192.png` - 192x192 pixels (para Android)
- `favicon-512x512.png` - 512x512 pixels (para Android)
- `apple-touch-icon.png` - 180x180 pixels (para iOS)

**Generador recomendado:** https://realfavicongenerator.net/

#### 2. Imagen Open Graph
- `og-image.jpg` - Imagen de 1200x630 pixels para compartir en redes sociales
  - Debe mostrar el logo o una imagen representativa de Palacios Apart
  - Formato: JPG o PNG
  - Tamaño recomendado: 1200x630px

#### 3. Logo
- `logo.png` - Logo de Palacios Apart para el schema.org

## Configuración del Dominio

✅ **URLs actualizadas con el dominio:** `www.palaciosapartsuchales.com`

Los siguientes archivos ya están configurados con el dominio correcto:
- `index.html` - ✅ Actualizado
- `sitemap.xml` - ✅ Actualizado
- `robots.txt` - ✅ Actualizado
- `site.webmanifest` - ✅ Actualizado

## Verificación SEO

1. **Google Search Console**: Registra tu sitio y verifica la propiedad
2. **Bing Webmaster Tools**: Registra tu sitio también
3. **Google Rich Results Test**: Verifica el schema.org
   - URL: https://search.google.com/test/rich-results
4. **Facebook Sharing Debugger**: Verifica las Open Graph tags
   - URL: https://developers.facebook.com/tools/debug/
5. **Twitter Card Validator**: Verifica las Twitter Cards
   - URL: https://cards-dev.twitter.com/validator

## Notas Importantes

- El archivo `.htaccess` solo funciona en servidores Apache
- Si usas Nginx, necesitarás configurar las reglas en el archivo de configuración de Nginx
- Actualiza las fechas en `sitemap.xml` cuando hagas cambios importantes
- El `site.webmanifest` permite que el sitio sea instalable como PWA

## SSL/HTTPS

Cuando tengas certificado SSL:
1. Descomenta las reglas de redirección HTTPS en `.htaccess`
2. Actualiza todas las URLs en los archivos para usar `https://`


