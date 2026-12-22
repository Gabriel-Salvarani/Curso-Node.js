const fs = require('node:fs/promises');

console.log('Leyendo el primer archivo de texto...');
fs.readFile('./archivo.txt', 'utf8').then(text => {
    console.log('Contenido del primer archivo:', text);
}).catch(err => {
    console.error('Error al leer el archivo:', err);
});

console.log('Hacer algo mientras se lee el archivo...');

console.log('Leyendo el segundo archivo de texto...');
fs.readFile('./archivo2.txt', 'utf8').then(text => {
    console.log('Contenido del segundo archivo:', text);
}).catch(err => {
    console.error('Error al leer el archivo:', err);
});
