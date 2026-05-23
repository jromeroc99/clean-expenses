# clean-expenses

API REST para gestión de finanzas personales. Permite registrar cuentas bancarias, categorías y movimientos económicos por usuario.

## Stack

- **Runtime:** Node.js con TypeScript (ES2022, ESM)
- **Framework:** Express 5
- **Persistencia:** En memoria (sin base de datos por ahora)
- **Arquitectura:** Clean Architecture — dominio, aplicación e infraestructura desacoplados

## Estructura del proyecto

```
src/
├── domain/               # Entidades y value objects
├── application/          # Casos de uso y puertos (interfaces)
├── infrastructure/       # HTTP (Express), persistencia y seguridad
│   ├── http/routes/
│   ├── persistence/in-memory/
│   └── security/
├── composition/          # Contenedor de dependencias (IoC manual)
└── shared/               # Tipos utilitarios (Result)
```

El dominio no depende de ninguna capa externa. Los casos de uso consumen repositorios a través de interfaces, lo que permite cambiar la implementación de persistencia sin tocar la lógica de negocio.

## Requisitos

- Node.js >= 18
- npm

## Instalación

```bash
npm install
```

## Ejecución

Modo desarrollo (con tsx, sin compilar):

```bash
npm run dev
```

Compilar y ejecutar:

```bash
npm run build
npm start
```

El servidor arranca por defecto en `http://localhost:3000`. Se puede cambiar el puerto con la variable de entorno `PORT`.

## Endpoints

### Usuarios

| Método | Ruta | Descripción |
|--------|------|-------------|
| POST | `/users/register` | Registrar usuario |
| POST | `/users/login` | Iniciar sesión |
| DELETE | `/users/:id` | Eliminar usuario |

### Cuentas bancarias

| Método | Ruta | Descripción |
|--------|------|-------------|
| POST | `/banks` | Crear cuenta |
| GET | `/banks/:id` | Obtener cuenta |
| PUT | `/banks/:id` | Actualizar cuenta |
| DELETE | `/banks/:id` | Eliminar cuenta |

### Categorías

| Método | Ruta | Descripción |
|--------|------|-------------|
| POST | `/categories` | Crear categoría |
| GET | `/categories/:id` | Obtener categoría |
| PUT | `/categories/:id` | Actualizar categoría |
| DELETE | `/categories/:id` | Eliminar categoría |

### Movimientos

| Método | Ruta | Descripción |
|--------|------|-------------|
| POST | `/movements` | Registrar movimiento |
| GET | `/movements/:id` | Obtener movimiento |
| PUT | `/movements/:id` | Actualizar movimiento |
| DELETE | `/movements/:id` | Eliminar movimiento |

Todos los endpoints devuelven errores en formato `{ "error": "mensaje" }`.

## Notas

- La persistencia es en memoria: los datos se pierden al reiniciar el servidor.
- Las contraseñas se hashean con el módulo `crypto` nativo de Node.
- No hay autenticación por token en los endpoints protegidos aún.
