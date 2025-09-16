const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const app = express();
app.use(cors());
app.use(express.json());

// Configuración de la base de datos
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '', // Cambia esto por tu contraseña
  database: 'socialnet'
});

db.connect((err) => {
  if (err) throw err;
  console.log('Conectado a MySQL');
});

// Rutas básicas
app.get('/', (req, res) => {
  res.send('API SocialNet funcionando');
});

// ...aquí irán las rutas de usuarios, posts y mensajes...

// Registro de usuario
app.post('/api/register', async (req, res) => {
  const { username, email, password } = req.body;
  if (!username || !email || !password) return res.status(400).json({ error: 'Faltan datos' });
  const hash = await bcrypt.hash(password, 10);
  db.query('INSERT INTO users (username, email, password) VALUES (?, ?, ?)', [username, email, hash], (err, result) => {
    if (err) return res.status(500).json({ error: 'Error al registrar usuario' });
    res.json({ success: true });
  });
});

// Login de usuario
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) return res.status(400).json({ error: 'Faltan datos' });
  db.query('SELECT * FROM users WHERE username = ?', [username], async (err, results) => {
    if (err || results.length === 0) return res.status(401).json({ error: 'Usuario no encontrado' });
    const user = results[0];
    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ error: 'Contraseña incorrecta' });
    const token = jwt.sign({ id: user.id, username: user.username }, 'secret', { expiresIn: '1d' });
    res.json({ token, user: { id: user.id, username: user.username, email: user.email } });
  });
});

// Crear post
app.post('/api/posts', (req, res) => {
  const { user_id, content } = req.body;
  if (!user_id || !content) return res.status(400).json({ error: 'Faltan datos' });
  db.query('INSERT INTO posts (user_id, content) VALUES (?, ?)', [user_id, content], (err, result) => {
    if (err) return res.status(500).json({ error: 'Error al crear post' });
    res.json({ success: true });
  });
});

// Listar posts
app.get('/api/posts', (req, res) => {
  db.query('SELECT posts.*, users.username FROM posts JOIN users ON posts.user_id = users.id ORDER BY posts.created_at DESC', (err, results) => {
    if (err) return res.status(500).json({ error: 'Error al obtener posts' });
    res.json(results);
  });
});

// Crear mensaje privado
app.post('/api/messages', (req, res) => {
  const { sender_id, receiver_id, content } = req.body;
  if (!sender_id || !receiver_id || !content) return res.status(400).json({ error: 'Faltan datos' });
  db.query('INSERT INTO messages (sender_id, receiver_id, content) VALUES (?, ?, ?)', [sender_id, receiver_id, content], (err, result) => {
    if (err) return res.status(500).json({ error: 'Error al enviar mensaje' });
    res.json({ success: true });
  });
});

// Listar mensajes privados entre dos usuarios
app.get('/api/messages', (req, res) => {
  const { user1, user2 } = req.query;
  if (!user1 || !user2) return res.status(400).json({ error: 'Faltan datos' });
  db.query('SELECT * FROM messages WHERE (sender_id = ? AND receiver_id = ?) OR (sender_id = ? AND receiver_id = ?) ORDER BY created_at', [user1, user2, user2, user1], (err, results) => {
    if (err) return res.status(500).json({ error: 'Error al obtener mensajes' });
    res.json(results);
  });
});

app.listen(3001, () => {
  console.log('Backend corriendo en puerto 3001');
});
