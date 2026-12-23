import { readFile } from 'node:fs/promises';

Promise.all([
    readFile('./archivo.txt', 'utf8'),
    readFile('./archivo2.txt', 'utf8')
]).then(([text1, text2]) => {
    console.log('Contenido del primer archivo:', text1);
    console.log('Contenido del segundo archivo:', text2);
}).catch(err => {
    console.error('Error al leer los archivos:', err);
});
