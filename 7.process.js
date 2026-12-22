console.log(process.argv); // Muestra los argumentos de la línea de comandos

process.exit(0); // Finaliza el proceso con un código de salida 0 (éxito)

//podemos controlar eventos del proceso

process.on('exit', () => {
    //limpiar recursos, cerrar conexiones, etc.)
});

//curent working directory
console.log('Directorio de trabajo actual:', process.cwd());
