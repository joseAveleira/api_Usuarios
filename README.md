# API REST - Sensores

API REST para gestión de sensores, lecturas y alertas, con autenticación JWT.

## Tecnologías

- Node.js + Express
- MongoDB + Mongoose
- JWT (jsonwebtoken) + bcryptjs

## Configuración

Crea un archivo `.env` en la raíz con:

```
JWT_SECRET=tu_clave_secreta
```

La base de datos se conecta automáticamente a `mongodb://localhost:27017/sensores`.

## Iniciar el servidor

```bash
node server.js
```

El servidor corre en `http://localhost:3000`.

---

## Autenticación — `/auth`

| Método | Ruta | Descripción | Auth |
|--------|------|-------------|------|
| POST | `/auth/register` | Registrar nuevo usuario | No |
| POST | `/auth/login` | Iniciar sesión, devuelve JWT (válido 30 días) | No |

**Body registro:**
```json
{ "name": "Juan", "email": "juan@mail.com", "password": "123456" }
```

**Body login:**
```json
{ "email": "juan@mail.com", "password": "123456" }
```

> Las rutas protegidas requieren el header: `Authorization: Bearer <token>`

---

## Sensores — `/sensors`

| Método | Ruta | Descripción | Auth |
|--------|------|-------------|------|
| GET | `/sensors` | Listar todos los sensores | No |
| GET | `/sensors/:id` | Obtener sensor por ID | No |
| POST | `/sensors` | Crear sensor | **Sí** |
| PUT | `/sensors/:id` | Actualizar sensor | No |
| DELETE | `/sensors/:id` | Eliminar sensor | No |

**Body crear/actualizar:**
```json
{ "name": "Sensor-01", "type": "temperatura", "location": "Sala A" }
```

---

## Lecturas — `/readings`

| Método | Ruta | Descripción | Auth |
|--------|------|-------------|------|
| GET | `/readings/:sensorId` | Lecturas de un sensor | No |
| POST | `/readings` | Registrar nueva lectura | No |
| DELETE | `/readings/:sensorId` | Eliminar lecturas de un sensor | No |

**Body crear lectura:**
```json
{ "sensorId": "abc123", "value": 23.5, "unit": "°C" }
```

---

## Alertas — `/alerts`

| Método | Ruta | Descripción | Auth |
|--------|------|-------------|------|
| GET | `/alerts` | Listar todas las alertas | No |
| GET | `/alerts/:id` | Obtener alerta por ID | No |
| POST | `/alerts` | Crear alerta | No |
| PUT | `/alerts/:id` | Actualizar alerta | No |
| DELETE | `/alerts/:id` | Eliminar alerta | No |
| GET | `/alerts/sensor/:sensorName` | Alertas de un sensor por nombre | No |
| DELETE | `/alerts/sensor/:sensorName` | Eliminar alertas de un sensor | No |

**Body crear/actualizar:**
```json
{ "sensorName": "Sensor-01", "active": true }
```

---

## Ruta de prueba

```
GET /test  →  { "msg": "El API REST funciona!" }
```
