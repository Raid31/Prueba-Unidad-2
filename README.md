# Prueba-Unidad-2

Descripcion
    Es un backend sencillo hecho con Node.js y Express para un formulario de registro de fans de Twenty One Pilots.
    Toda la lógica la dejé en un solo archivo (`app.js`), conectado a una base de datos local en XAMPP y usando sesiones para cumplir con la seguridad básica.

Comandos npm utilizados
-express: para levantar el servidor
-express-session: para hacer el login de seguridad
-mysql2: para conectar todo a XAMPP

Paso a paso:
crear la base de datos: abrir XAMPP y encender apache y mysql, dentro de phpmyadmin crear la base de datos "top_fans" con una tabla "fans"(id, nombre, cancion_fav y album_favorito)
instalar los modulos: abrir la terminal y correr npm install y los comandos antes mencionaddos.

logica del flujo:
frontend: crear el archivo index.html que sera lo que ve el usuario, escribe su nombre, su cancin favorita y su album favorito. al presionar enviar la pagina empaqueta los datos y los manda directamente al servidor a travez de la ruta /submit.
backend: crear el archivo app.js gestiona la seguridad de la pagina y administra. primero revisa que el usuario tenga permiso para estar ahi.luego verifica que los datos no esten en blanco. si todo esta bien toma la informacion, escribe la consulta de SQL y se la pasa a la base de datos.
Base de datos: El servidor XAMPP resive la consulta de app.js y guarad la informacion de forma permanente en la tabla fans. Asi la lista queda segura y no se borra aunque se apague el servidor.

prender el servidor: en la misma terminal escribir  "node app.js",  debe aparecer que esta escuchando el puerto 3000 y conectado a la base de datos.
probar la pagina: entrar a localhost:3000 en el navegador
*primero hay que darle al botón de iniciar sesión por el tema de seguridad, y después ya se puede llenar y enviar el formulario del Clique normal.

