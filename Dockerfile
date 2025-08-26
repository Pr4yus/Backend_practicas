# Usamos la imagen oficial de Node.js 18 (LTS)
FROM node:18-alpine

# Establecemos el directorio de trabajo dentro del contenedor
WORKDIR /app

# Copiamos package.json y package-lock.json (si existe) para optimizar el cache de Docker
COPY package*.json ./

# Instalamos las dependencias
RUN npm ci --only=production && npm cache clean --force

# Copiamos el resto del código de la aplicación
COPY . .

# Creamos un usuario no-root para mayor seguridad
RUN addgroup -g 1001 -S nodejs && \
    adduser -S nextjs -u 1001

# Cambiamos la propiedad de los archivos al usuario nodejs
RUN chown -R nextjs:nodejs /app
USER nextjs

# Exponemos el puerto 3000
EXPOSE 3000

# Agregamos información de metadatos
LABEL maintainer="tu-email@dominio.com"
LABEL description="API REST para CRUD de usuarios con Express"
LABEL version="1.0.0"

# Comando para iniciar la aplicación
CMD ["npm", "start"]
