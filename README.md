# NestJS Backend Template

## 🚀 Descripción

Template profesional para backend con NestJS, TypeScript y PostgreSQL, siguiendo las mejores prácticas de arquitectura y desarrollo.

## ✨ Características

- **Framework**: NestJS con TypeScript
- **Base de datos**: PostgreSQL con TypeORM
- **Autenticación**: JWT con Passport
- **Documentación**: Swagger/OpenAPI
- **Seguridad**: Helmet, CORS, Rate Limiting
- **Validación**: class-validator y class-transformer
- **Logging**: Winston
- **Docker**: Configuración para desarrollo y producción
- **Testing**: Jest para unit y e2e tests
- **CI/CD Ready**: Configuración lista para pipelines

## 📋 Prerrequisitos

- Node.js (v18 o superior)
- npm o yarn
- PostgreSQL (o usar Docker)
- Docker y Docker Compose (opcional)

## 🛠️ Instalación

### Opción 1: Instalación local

```bash
# Clonar o copiar el proyecto
cd nest-backend-template

# Instalar dependencias
npm install

# Copiar archivo de configuración
cp .env.example .env

# Configurar la base de datos en .env
# DB_HOST=localhost
# DB_PORT=5432
# DB_USERNAME=postgres
# DB_PASSWORD=postgres
# DB_DATABASE=nest_backend_db

# Ejecutar la aplicación en desarrollo
npm run start:dev
```

### Opción 2: Usando Docker

```bash
# Construir y ejecutar con Docker Compose
docker-compose up -d

# Ver logs
docker-compose logs -f app
```

## 📂 Estructura del Proyecto

```
nest-backend-template/
├── src/
│   ├── common/               # Funcionalidades compartidas
│   │   ├── decorators/       # Decoradores personalizados
│   │   ├── dto/             # DTOs comunes
│   │   ├── exceptions/       # Excepciones personalizadas
│   │   ├── filters/         # Filtros de excepciones
│   │   ├── guards/          # Guards de seguridad
│   │   ├── interceptors/    # Interceptores
│   │   ├── interfaces/      # Interfaces comunes
│   │   ├── pipes/           # Pipes de validación
│   │   └── utils/           # Utilidades
│   │
│   ├── config/              # Configuración de la aplicación
│   │   ├── app.config.ts
│   │   ├── database.config.ts
│   │   └── jwt.config.ts
│   │
│   ├── database/            # Migraciones y seeds
│   │   ├── migrations/
│   │   └── seeds/
│   │
│   ├── modules/             # Módulos de funcionalidades
│   │   ├── auth/           # Autenticación y autorización
│   │   ├── users/          # Gestión de usuarios
│   │   └── health/         # Health checks
│   │
│   ├── shared/             # Servicios compartidos
│   │   ├── services/
│   │   ├── repositories/
│   │   └── entities/
│   │
│   ├── app.module.ts       # Módulo principal
│   └── main.ts            # Punto de entrada
│
├── test/                   # Tests e2e
├── .env.example           # Ejemplo de variables de entorno
├── docker-compose.yml     # Configuración Docker
├── Dockerfile            # Imagen Docker
└── package.json          # Dependencias y scripts
```

## 🔧 Scripts Disponibles

```json
{
  "start": "Ejecutar en producción",
  "start:dev": "Ejecutar en desarrollo con hot-reload",
  "start:debug": "Ejecutar en modo debug",
  "build": "Compilar el proyecto",
  "test": "Ejecutar tests unitarios",
  "test:watch": "Ejecutar tests en modo watch",
  "test:cov": "Ejecutar tests con cobertura",
  "test:e2e": "Ejecutar tests e2e",
  "lint": "Ejecutar linter",
  "format": "Formatear código con Prettier"
}
```

## 📚 API Documentation

La documentación de la API está disponible en Swagger cuando la aplicación está en ejecución:

```
http://localhost:3000/api-docs
```

Credenciales por defecto (solo en desarrollo):
- Usuario: admin
- Contraseña: admin123

## 🔐 Autenticación y Seguridad

### JWT Authentication
- Token de acceso con expiración configurable
- Refresh tokens para renovación automática
- Guards para proteger rutas

### Seguridad Implementada
- Helmet para headers de seguridad
- CORS configurado
- Rate limiting global
- Validación de entrada con class-validator
- Sanitización de datos
- Encriptación de contraseñas con bcrypt

## 💾 Base de Datos

### Migraciones

```bash
# Generar una nueva migración
npm run migration:generate -- -n NombreMigracion

# Ejecutar migraciones
npm run migration:run

# Revertir última migración
npm run migration:revert
```

### Entidades Incluidas
- **User**: Gestión completa de usuarios con roles y permisos

## 🧪 Testing

```bash
# Tests unitarios
npm run test

# Tests e2e
npm run test:e2e

# Coverage
npm run test:cov
```

## 🚀 Despliegue

### Variables de Entorno en Producción

Asegúrate de configurar todas las variables de entorno necesarias:

```bash
NODE_ENV=production
APP_PORT=3000
DB_HOST=your-db-host
DB_PORT=5432
DB_USERNAME=your-db-user
DB_PASSWORD=your-secure-password
DB_DATABASE=your-db-name
JWT_SECRET=your-super-secret-jwt-key
JWT_REFRESH_SECRET=your-super-secret-refresh-key
```

### Docker Production Build

```bash
# Construir imagen de producción
docker build -t nest-backend:latest --target production .

# Ejecutar contenedor
docker run -d -p 3000:3000 --env-file .env nest-backend:latest
```

## 📦 Dependencias Principales

- **@nestjs/core**: Framework principal
- **@nestjs/typeorm**: ORM para base de datos
- **@nestjs/swagger**: Documentación API
- **@nestjs/passport**: Autenticación
- **@nestjs/jwt**: Manejo de tokens JWT
- **@nestjs/config**: Configuración
- **typeorm**: ORM
- **pg**: Driver PostgreSQL
- **class-validator**: Validación de datos
- **bcryptjs**: Encriptación de contraseñas
- **helmet**: Seguridad HTTP
- **compression**: Compresión de respuestas

## 🎯 Próximos Pasos

Para comenzar a desarrollar tu aplicación:

1. **Crear nuevos módulos**: Usa el CLI de NestJS
   ```bash
   nest g module modules/nuevo-modulo
   nest g service modules/nuevo-modulo
   nest g controller modules/nuevo-modulo
   ```

2. **Agregar nuevas entidades**: Crea en la carpeta entities del módulo

3. **Configurar autenticación**: Implementa el módulo auth con JWT

4. **Agregar más validaciones**: Usa decoradores de class-validator

5. **Implementar caché**: Agrega Redis para mejorar performance

6. **Configurar CI/CD**: Agrega pipelines de GitHub Actions o GitLab CI

## 📝 Licencia

MIT

## 👥 Contribución

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea tu feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la branch (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 🤝 Soporte

Si tienes alguna pregunta o problema, por favor abre un issue en el repositorio.
