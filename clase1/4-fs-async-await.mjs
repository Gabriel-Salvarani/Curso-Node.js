import { readFile } from 'node:fs/promises';

console.log('Leyendo el primer archivo de texto...');
const text1 = await readFile('./archivo.txt', 'utf8');
console.log('Contenido del primer archivo:', text1);

console.log('Hacer algo mientras se lee el archivo...');

console.log('Leyendo el segundo archivo de texto...');
const text2 = await readFile('./archivo2.txt', 'utf8');
console.log('Contenido del segundo archivo:', text2);

