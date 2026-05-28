const express = require('express');
const session = require('express-session');
const mysql = require('mysql2/promise');
const path = require('path');

const app = express();
const port = 3000;

// Configuración obligatoria para leer tu HTML y usar las sesiones
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'VIEWS')));
app.use(session({
    secret: 'SECRETO',
    resave: false,
    saveUninitialized: true
}));

// ==========================================
// CAPA DE DATOS Y NEGOCIO (Lógica)
// ==========================================
const dbConfig = { host: 'localhost', user: 'root', password: '', database: 'top_fans_db' };

async function guardarFan(nombre, cancion, album) {
    // Validación básica mínima: que no estén vacíos
    if (!nombre || !cancion) {
        throw new Error('El nombre y la canción no pueden estar vacíos.');
    }
    
    const connection = await mysql.createConnection(dbConfig);
    await connection.execute(
        'INSERT INTO fans (nombre, cancion_favorita, album_favorito) VALUES (?, ?, ?)', 
        [nombre, cancion, album || 'No especificado']
    );
    await connection.end();
}

// ==========================================
// CAPA DE PRESENTACIÓN (Rutas)
// ==========================================

// Iniciar sesión (Seguridad mínima)
app.post('/login', (req, res) => {
    req.session.logueado = true;
    res.send('Sesión iniciada. <a href="/">Volver al formulario</a>');
});

// Recibir formulario HTML
app.post('/submit', async (req, res) => {
    // Verificar seguridad de session
    if (!req.session.logueado) {
        return res.send('Debes iniciar sesión primero. <a href="/">Volver</a>');
    }

    try {
        await guardarFan(req.body.name, req.body.cancion_favorita, req.body.album_favorito);
        res.send('¡Fan guardado con éxito! <a href="/">Volver</a>');
    } catch (error) {
        res.send('Error: ' + error.message + ' <a href="/">Volver</a>');
    }
});

// Listar recursos
app.get('/api/fans', async (req, res) => {
    const connection = await mysql.createConnection(dbConfig);
    const [rows] = await connection.execute('SELECT * FROM fans');
    await connection.end();
    res.json(rows);
});

// Detalle por id
app.get('/api/fans/:id', async (req, res) => {
    const connection = await mysql.createConnection(dbConfig);
    const [rows] = await connection.execute('SELECT * FROM fans WHERE id = ?', [req.params.id]);
    await connection.end();
    res.json(rows[0]);
});

app.listen(port, () => {
    console.log(`Servidor corriendo en el puerto ${port}`);
});