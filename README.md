---
title: ASU Investor — Asuncion Buildings Demo
sdk: static
app_file: index.html
---

# ASU Investor — Demo de edificios en Asunción

Sitio estático bilingüe **español/inglés** para presentar una demo de venta de edificios en Asunción, Paraguay.

## Demo publicada

https://huggingface.co/spaces/Stefii1a/asuncion-edificios-demo

## Funcionalidades

- Selector de idioma ES/EN.
- Cuatro propiedades de ejemplo con dirección, año, fotos, precio y ID Google de demo.
- Buscador y filtro por tipo.
- Google Maps con selección de propiedad.
- Guía de referencia al Aeropuerto Silvio Pettirossi (ASU).
- Conversor USD → PYG con tasa simulada.
- Tabla de bancos con tasas inventadas.
- Datos de venta ficticios e índice en puntos.
- Formulario de contacto para inversionistas, sin backend.
- Diseño responsive y documentos de investigación en Markdown.

## Archivos

- `index.html`: estructura y contenido bilingüe.
- `styles.css`: diseño responsive.
- `app.js`: datos editables e interacciones.
- `INVESTIGACION.md`: comparación de cuatro referencias inmobiliarias.
- `README.md`: esta documentación y configuración del Space.

## Ejecutar localmente

Abrir `index.html` en un navegador o servir la carpeta:

```bash
python -m http.server 8000
```

Luego visitar `http://localhost:8000`.

## Personalización

Editar `app.js`:

- `properties`: propiedades, fotografías, coordenadas e IDs.
- `DEMO_RATE`: tasa USD/PYG de demostración.
- `banks`: tasas de referencia.
- `sales`: datos comerciales de ejemplo.

Para producción, reemplazar los IDs `DEMO-GOOGLE-*` por Place IDs reales, usar fotos propias con autorización y conectar el formulario a un servicio real.

## Aviso importante

Este proyecto es **solo una demo para cliente**. Las propiedades, precios, ventas, cotizaciones, tasas bancarias, distancias y tiempos son datos de referencia o simulados, según corresponda. No son ofertas reales ni cotizaciones en tiempo real. Las imágenes de Unsplash son de referencia y no muestran las propiedades ficticias.

La palabra ambigua “porwpoitn” se interpretó como solicitud de datos de venta e índice en puntos; ambos están incluidos y son editables.

## Créditos

- Fotografías de referencia: [Unsplash](https://unsplash.com).
- Mapas e indicaciones: [Google Maps](https://www.google.com/maps).
