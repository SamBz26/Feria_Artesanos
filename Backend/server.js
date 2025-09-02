const app = require('./src/app'); // Asegúrate de que la ruta sea correcta
require('dotenv').config(); // Cargar variables de entorno

const PORT = process.env.PORT || 3000; // Usa el puerto definido en las variables de entorno o 3000 por defecto

app.listen(PORT, () => { // Inicia el servidor
    console.log(`Servidor corriendo en el puerto ${PORT}`); // Mensaje en consola
});