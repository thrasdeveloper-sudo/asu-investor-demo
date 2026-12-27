---
name: asuncion-investor-demo
version: 1.0.0
description: Crear y publicar una demo bilingüe de propiedades en Asunción como sitio estático, con datos de ejemplo y documentación para agentes.
---

# Skill: ASU Investor Demo

## Propósito

Generar una web estática bilingüe para presentar edificios en Asunción, Paraguay, con portfolio, mapa, conversor de moneda, datos de venta de ejemplo y guía para inversionistas.

## Entradas

- Nombre del proyecto.
- Idioma predeterminado: `es` o `en`.
- Datos de propiedades, si el usuario proporciona datos reales.
- Destino local dentro del workspace, si el agente tiene filesystem.
- Destino remoto, solo con autorización expresa.

## Pasos

1. Crear una carpeta de proyecto con `index.html`, `styles.css`, `app.js` y `README.md`.
2. Incorporar selector ES/EN, tarjetas de propiedades, buscador, filtros y Google Maps.
3. Marcar precios, tasas, bancos, ventas, distancias y fotografías como datos de demo cuando no estén verificados.
4. Agregar `INVESTIGACION.md` y una guía de publicación.
5. Validar la estructura y la sintaxis disponible antes de entregar.
6. Si se solicita publicación, usar un Space estático con `sdk: static` y `app_file: index.html` en el README.
7. Informar URLs, archivos creados, permisos utilizados y limitaciones.

## Permisos

- Escritorio local: requiere agente con filesystem/shell y confirmación del usuario.
- Hugging Face: requiere token con `repo.write` para el repositorio de destino.
- GitHub: requiere el permiso de contents/administration correspondiente; no asumir que está disponible.
- Nunca incluir tokens en archivos del proyecto.

## Restricciones

- No presentar datos ficticios como oferta real.
- No modificar archivos fuera del workspace sin autorización.
- No prometer compatibilidad con una ruta global de VS Code o Hermes sin conocer su configuración.
- El formulario de demo no envía datos salvo que se conecte un backend.

## Salida

Entregar la carpeta del proyecto, la URL de la demo si se publicó y una lista de los permisos utilizados.
