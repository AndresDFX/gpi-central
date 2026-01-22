# Dockerfile para Frontend (React + Nx)
FROM node:20-bullseye-slim

# Establecer directorio de trabajo
WORKDIR /app

# Evitar que Nx intente usar su daemon compartido al correr dentro del contenedor
ENV NX_DAEMON=false

# Copiar package.json y lock si existe, instalar dependencias con npm
COPY package.json package-lock.json* ./
RUN npm install --no-audit --silent

# Copiar código del monorepo
COPY . .

# Exponer puerto
EXPOSE 5173

# Comando para desarrollo (usa npx para delegar en Node)
CMD ["sh", "-c", "cd estudio-mfe && npx vite --host 0.0.0.0 --port 5173"]
