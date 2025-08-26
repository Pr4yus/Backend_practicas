const express = require('express');
const app = express();
const port = process.env.PORT || 3000;


app.use(express.json());

// Datos estáticos para ejemplo
let users = [
  {
    id: 1,
    name: "Juan Pérez",
    email: "juan.perez@email.com",
    age: 30
  },
  {
    id: 2,
    name: "María García",
    email: "maria.garcia@email.com",
    age: 25
  },
  {
    id: 3,
    name: "Carlos López",
    email: "carlos.lopez@email.com",
    age: 35
  }
];

// Variable para auto-incrementar IDs
let nextId = 4;

// Middleware para logs
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Rutas del CRUD

// GET /users - Obtener todos los usuarios
app.get('/users', (req, res) => {
  res.json({
    success: true,
    data: users,
    total: users.length
  });
});

// GET /users/:id - Obtener un usuario por ID
app.get('/users/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const user = users.find(u => u.id === id);
  
  if (!user) {
    return res.status(404).json({
      success: false,
      message: `Usuario con ID ${id} no encontrado`
    });
  }
  
  res.json({
    success: true,
    data: user
  });
});

// POST /users - Crear un nuevo usuario
app.post('/users', (req, res) => {
  const { name, email, age } = req.body;
  
  // Validación básica
  if (!name || !email) {
    return res.status(400).json({
      success: false,
      message: 'Los campos name y email son requeridos'
    });
  }
  
  // Verificar si el email ya existe
  const existingUser = users.find(u => u.email === email);
  if (existingUser) {
    return res.status(400).json({
      success: false,
      message: 'Ya existe un usuario con ese email'
    });
  }
  
  const newUser = {
    id: nextId++,
    name,
    email,
    age: age || null
  };
  
  users.push(newUser);
  
  res.status(201).json({
    success: true,
    data: newUser,
    message: 'Usuario creado exitosamente'
  });
});

// PUT /users/:id - Actualizar un usuario
app.put('/users/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { name, email, age } = req.body;
  
  const userIndex = users.findIndex(u => u.id === id);
  
  if (userIndex === -1) {
    return res.status(404).json({
      success: false,
      message: `Usuario con ID ${id} no encontrado`
    });
  }
  
  // Validación básica
  if (!name || !email) {
    return res.status(400).json({
      success: false,
      message: 'Los campos name y email son requeridos'
    });
  }
  
  // Verificar si el email ya existe en otro usuario
  const existingUser = users.find(u => u.email === email && u.id !== id);
  if (existingUser) {
    return res.status(400).json({
      success: false,
      message: 'Ya existe un usuario con ese email'
    });
  }
  
  // Actualizar usuario
  users[userIndex] = {
    ...users[userIndex],
    name,
    email,
    age: age || users[userIndex].age
  };
  
  res.json({
    success: true,
    data: users[userIndex],
    message: 'Usuario actualizado exitosamente'
  });
});

// DELETE /users/:id - Eliminar un usuario
app.delete('/users/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const userIndex = users.findIndex(u => u.id === id);
  
  if (userIndex === -1) {
    return res.status(404).json({
      success: false,
      message: `Usuario con ID ${id} no encontrado`
    });
  }
  
  const deletedUser = users.splice(userIndex, 1)[0];
  
  res.json({
    success: true,
    data: deletedUser,
    message: 'Usuario eliminado exitosamente'
  });
});

// Ruta de salud del servidor
app.get('/health', (req, res) => {
  res.json({
    success: true,
    message: 'Servidor funcionando correctamente',
    timestamp: new Date().toISOString()
  });
});

// Manejo de rutas no encontradas
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'Ruta no encontrada'
  });
});

// Iniciar servidor
app.listen(port, '0.0.0.0', () => {
  console.log(`🚀 Servidor corriendo en puerto ${port}`);
  console.log(`📋 API disponible en: http://localhost:${port}/users`);
  console.log(`💓 Health check en: http://localhost:${port}/health`);
});
