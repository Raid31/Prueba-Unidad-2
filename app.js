const express = require('express');
const session = require('express-session');
const mysql = require('mysql2');
const path = require('path');

const app = express();
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Servidor escuchando en el puerto ${PORT}`);
});


app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'VIEWS')));
app.use(session({
    secret: 'SECRETO',
    resave: false,
    saveUninitialized: true
}));


const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'top_fans_db'
});

db.connect((err) => {
    if (err) {
        console.log('Error al conectar con la base de datos');
    } else {
        console.log('Conectado correctamente a la base de datos');
    }
});


//inicio de sesion
app.post('/login', (req, res) => {
    req.session.logueado = true;
    res.send('Sesión iniciada. <a href="/">Volver al formulario</a>');
});


app.post('/submit', (req, res) => {
    // Validar seguridad
    if (!req.session.logueado) {
        return res.send('Debes iniciar sesión primero. <a href="/">Volver</a>');
    }

    const nombre = req.body.name;
    const cancion = req.body.cancion_favorita;
    const album = req.body.album_favorito;


    if (nombre === "" || cancion === "") {
        return res.send('El nombre y la canción no pueden estar vacíos. <a href="/">Volver</a>');
    }

    const sql = 'INSERT INTO fans (nombre, cancion_favorita, album_favorito) VALUES (?, ?, ?)';
    db.query(sql, [nombre, cancion, album], (err, result) => {
        if (err) {
            res.send('Ocurrió un error al guardar en la base de datos.');
        } else {
            res.send('¡Fan guardado con éxito! <a href="/">Volver</a>');
        }
    });
});


app.get('/api/fans', (req, res) => {
    db.query('SELECT * FROM fans', (err, results) => {
        if (err) {
            res.send('Error ');
        } else {
            res.json(results); 
        }
    });
});


app.get('/api/fans/:id', (req, res) => {
    const id = req.params.id;
    db.query('SELECT * FROM fans WHERE id = ?', [id], (err, results) => {
        if (err) {
            res.send('Error consultando la base de datos');
        } else {
            res.json(results[0]);
        }
    });
});

