const path = require('node:path');

console.log(path.sep); // Muestra el separador de directorios del sistema operativo

const filePath = path.join('carpeta', 'subcarpeta', 'archivo.txt');
console.log(filePath); // Muestra la ruta completa del archivo

const base = path.basename(filePath);
console.log(base); // Muestra el nombre del archivo con extensión

const extension = path.extname(filePath);
console.log(extension); // Muestra la extensión del archivo