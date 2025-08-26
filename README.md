# API CRUD de Usuarios con Docker

API REST sencilla para gestionar usuarios con NodeJS, Express y Docker.

## 📋 Características

- ✅ **CRUD completo de usuarios** (GET, POST, PUT, DELETE)
- ✅ **Endpoint principal**: `/users`
- ✅ **Validaciones básicas** y manejo de errores
- ✅ **Datos estáticos** para pruebas iniciales
- ✅ **Dockerfile optimizado** con Node.js 18 Alpine
- ✅ **Preparado para DockerHub**

## Endpoints disponibles

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/users` | Obtener todos los usuarios |
| GET | `/users/:id` | Obtener usuario por ID |
| POST | `/users` | Crear nuevo usuario |
| PUT | `/users/:id` | Actualizar usuario |
| DELETE | `/users/:id` | Eliminar usuario |
| GET | `/health` | Health check del servidor |

## Estructura del proyecto

```
Backend/
├── app.js              # Servidor Express con CRUD
├── package.json        # Dependencias del proyecto
├── Dockerfile          # Imagen Docker
├── .dockerignore       # Archivos excluidos de Docker
└── README.md           # Este archivo
```

## Comandos Docker - Paso a paso

### 1. Construir la imagen Docker

```bash
# Construcción básica
docker build -t users-crud-api .

# Construcción con tag específico
docker build -t users-crud-api:v1.0.0 .
```

### 2. Etiquetar para DockerHub

```bash
# Reemplaza 'tu-usuario' con tu username de DockerHub
docker tag users-crud-api:latest tu-usuario/users-crud-api:latest
docker tag users-crud-api:latest tu-usuario/users-crud-api:v1.0.0

# Ejemplo completo:
docker tag users-crud-api:latest dockerhub.io/miorganizacion/app-server:latest
docker tag users-crud-api:latest dockerhub.io/miorganizacion/app-server:v1.0.0
```

### 3. Subir a DockerHub

```bash
# Hacer login en DockerHub
docker login

# Subir la imagen (reemplaza con tu usuario/organización)
docker push tu-usuario/users-crud-api:latest
docker push tu-usuario/users-crud-api:v1.0.0

# Ejemplo completo:
docker push dockerhub.io/miorganizacion/app-server:latest
docker push dockerhub.io/miorganizacion/app-server:v1.0.0
```

### 4. Ejecutar el contenedor

```bash
# Ejecución básica
docker run -p 3000:3000 users-crud-api

# Ejecución en segundo plano con nombre
docker run -d --name mi-api-usuarios -p 3000:3000 users-crud-api

# Ejecución desde DockerHub
docker run -d --name mi-api-usuarios -p 3000:3000 tu-usuario/users-crud-api:latest
```

## 🧪 Pruebas con curl

### Verificar que el servidor está funcionando

```bash
# Health check
curl http://localhost:3000/health
```

### Probar el CRUD de usuarios

```bash
# 1. Obtener todos los usuarios (GET)
curl http://localhost:3000/users

# 2. Obtener usuario por ID (GET)
curl http://localhost:3000/users/1

# 3. Crear nuevo usuario (POST)
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Ana Martínez","email":"ana.martinez@email.com","age":28}'

# 4. Actualizar usuario (PUT)
curl -X PUT http://localhost:3000/users/1 \
  -H "Content-Type: application/json" \
  -d '{"name":"Juan Carlos Pérez","email":"juan.carlos@email.com","age":31}'

# 5. Eliminar usuario (DELETE)
curl -X DELETE http://localhost:3000/users/1
```

## 📸 Capturas de ejecución esperadas

### Ejemplo de docker run:
```
$ docker run -d --name mi-api-usuarios -p 3000:3000 users-crud-api
f8d9e7c6b5a4... (ID del contenedor)

$ docker logs mi-api-usuarios
🚀 Servidor corriendo en puerto 3000
📋 API disponible en: http://localhost:3000/users
💓 Health check en: http://localhost:3000/health
```

### Ejemplo de curl GET:
```
$ curl http://localhost:3000/users
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "Juan Pérez",
      "email": "juan.perez@email.com",
      "age": 30
    },
    {
      "id": 2,
      "name": "María García",
      "email": "maria.garcia@email.com",
      "age": 25
    },
    {
      "id": 3,
      "name": "Carlos López",
      "email": "carlos.lopez@email.com",
      "age": 35
    }
  ],
  "total": 3
}
```

## Desarrollo local (sin Docker)

probar sin Docker:

```bash
# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run dev

# Ejecutar en producción
npm start
```

##Checklist de comandos Docker

- [ ] `docker build -t users-crud-api .`
- [ ] `docker tag users-crud-api:latest tu-usuario/users-crud-api:latest`
- [ ] `docker login`
- [ ] `docker push tu-usuario/users-crud-api:latest`
- [ ] `docker run -d --name mi-api-usuarios -p 3000:3000 users-crud-api`
- [ ] `curl http://localhost:3000/users`

##Troubleshooting

### El contenedor no inicia
```bash
# Ver logs del contenedor
docker logs mi-api-usuarios

# Verificar que el puerto no esté ocupado
netstat -an | grep 3000
```

### Problemas con la construcción
```bash
# Construir sin cache
docker build --no-cache -t users-crud-api .

# Ver el proceso de construcción detallado
docker build --progress=plain -t users-crud-api .
```

### Problemas con DockerHub
```bash
# Verificar login
docker info

# Re-hacer login
docker logout
docker login
```

---

##Notas importantes

- El servidor escucha en `0.0.0.0:3000` para ser accesible desde Docker
- Se usa Node.js 18 Alpine para una imagen más liviana
- Los datos son estáticos en memoria (se reinician al parar el contenedor)
- Instalar node modulos de ser necesario
  

