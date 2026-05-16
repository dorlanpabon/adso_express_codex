# ADSO Express Auth Backend

Backend sencillo con Express.js para aprender registro e inicio de sesion.

## Requisitos

- Node.js LTS o estable
- npm

## Instalacion

```powershell
npm install
Copy-Item .env.example .env
npm run db:migrate
```

## Ejecutar

```powershell
npm run dev
```

Servidor local:

```text
http://localhost:3000
```

## Endpoints

### Registro

```http
POST /api/auth/register
Content-Type: application/json
```

```json
{
  "name": "Juan Perez",
  "email": "juan@email.com",
  "password": "123456"
}
```

### Login

```http
POST /api/auth/login
Content-Type: application/json
```

```json
{
  "email": "juan@email.com",
  "password": "123456"
}
```

### Perfil protegido

```http
GET /api/auth/profile
Authorization: Bearer TOKEN_AQUI
```

## Postman

Importar:

```text
postman/adso-express-auth.postman_collection.json
```

La coleccion guarda automaticamente el token al registrar o iniciar sesion.

## Tests

```powershell
npm test
```
