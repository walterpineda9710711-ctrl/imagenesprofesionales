# INSTRUCTIVO RÁPIDO — Imágenes Profesionales

Este sitio ya está terminado. Los dos elementos que normalmente necesitará actualizar son las redes sociales y el video de la página **Invierta con nosotros**.

## 1. Cambiar los botones de “Síganos en redes sociales”

1. Abra el archivo `contacto.html` con Bloc de notas, Notepad++, Visual Studio Code o un editor similar.
2. Presione `Ctrl + F` y busque: `Síganos en redes sociales`.
3. Debajo encontrará enlaces parecidos a estos:

```html
<a href="https://facebook.com" target="_blank" rel="noopener noreferrer">Facebook</a>
<a href="https://instagram.com" target="_blank" rel="noopener noreferrer">Instagram</a>
<a href="https://youtube.com" target="_blank" rel="noopener noreferrer">YouTube</a>
<a href="https://wa.me/50242987944" target="_blank" rel="noopener noreferrer">WhatsApp</a>
```

4. Cambie **solamente lo que está dentro de `href="..."`** por el enlace oficial de cada red.

Ejemplo para Facebook:

```html
<a href="https://www.facebook.com/imagenesprofesionales" target="_blank" rel="noopener noreferrer">Facebook</a>
```

Ejemplo para WhatsApp, si cambia el número:

```html
<a href="https://wa.me/502XXXXXXXX" target="_blank" rel="noopener noreferrer">WhatsApp</a>
```

Use el código de país **502** seguido del número, sin espacios ni guiones.

## 2. Colocar el video de YouTube en “Invierta con nosotros”

1. Abra `invierte.html`.
2. Presione `Ctrl + F` y busque: `video-placeholder`.
3. Encontrará el bloque que dice **“Conozca nuestra propuesta”**.
4. Cuando tenga publicado el video en YouTube, copie el identificador del video.

Ejemplo:

URL normal:
`https://www.youtube.com/watch?v=ABC123XYZ`

El identificador es:
`ABC123XYZ`

5. Sustituya todo el bloque `<div class="video-placeholder" ...>...</div>` por:

```html
<div class="video-embed">
  <iframe
    src="https://www.youtube.com/embed/ABC123XYZ"
    title="Presentación para inversionistas de Imágenes Profesionales"
    loading="lazy"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowfullscreen>
  </iframe>
</div>
```

6. Reemplace `ABC123XYZ` con el identificador real de su video.

## 3. Estilo del video

El archivo `style.css` ya puede recibir un video adaptable. Si desea asegurarse de que ocupe todo el espacio, agregue al final:

```css
.video-embed {
  aspect-ratio: 16 / 9;
  border-radius: 18px;
  overflow: hidden;
  box-shadow: 0 18px 50px rgba(11,43,69,.14);
}
.video-embed iframe {
  width: 100%;
  height: 100%;
  border: 0;
}
```

## Recomendación

Antes de modificar cualquier archivo, haga una copia de seguridad del sitio completo. Después de guardar los cambios, abra `index.html` y pruebe los botones de redes y la página `invierte.html`.
