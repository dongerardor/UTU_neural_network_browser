# AI Color & Contraste

Mini‑proyecto en JavaScript que utiliza **[jscolor](https://jscolor.com/)** y **[brain.js](https://github.com/BrainJS/brain.js/)** para entrenar una red neuronal simple que decide si el texto debe mostrarse en blanco o negro según el color de fondo elegido.

## Cómo funciona
- Selecciona un color con el botón (jscolor).
- El valor RGB elegido se normaliza (0–255 → 0–1).
- Una red neuronal entrenada con **brain.js** predice el color de texto más legible:
  - `1` → blanco  
  - `0` → negro  

## Archivos principales
- `index.html` → estructura básica de la página  
- `pintador.js` → código de entrenamiento y lógica de predicción  
- `estilos.css` → estilos opcionales  
- `jscolor-2.5.2/` → librería local de selección de color  
- `brain.js` → cargado desde CDN  

## Cómo usarlo
Tienes dos opciones:

### Opción 1: Clonar con Git
Sigue las instrucciones de chatgpt para ello.

### Opción 2: Descargar ZIP
1. Ve al repositorio en GitHub.  
2. Haz clic en el botón verde **Code**.  
3. Selecciona **Download ZIP**.  
4. Extrae el archivo descargado.  

### Ejecutar
1. Abre la carpeta del proyecto.  
2. Haz doble clic en `index.html` para abrirlo en tu navegador.  
3. Selecciona un color con el botón y observa cómo cambia automáticamente el color del texto según el contraste.

## Créditos
- [jscolor](https://jscolor.com/) para el selector de color  
- [brain.js](https://github.com/BrainJS/brain.js/) para la red neuronal  
