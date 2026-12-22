const fs = require('node:fs');

console.log('Leyendo el primer archivo de texto...');
fs.readFile('./archivo.txt', 'utf8', (err, text) => {
    if (err) {
        console.error('Error al leer el archivo:', err);
        return;
    }
    console.log('Contenido del primer archivo:', text);
});

console.log('Hacer algo mientras se lee el archivo...');

console.log('Leyendo el segundo archivo de texto...');
fs.readFile('./archivo2.txt', 'utf8', (err, text) => {
    if (err) {
        console.error('Error al leer el archivo:', err);
        return;
    }
    console.log('Contenido del segundo archivo:', text);
});
