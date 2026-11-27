# Contrato de API

## Autenticación
- POST /api/auth/login

## Productos
- GET /api/productos
- POST /api/productos
- PUT /api/productos/:id
- DELETE /api/productos/:id
- GET /api/productos/stock-bajo

## Ventas
- POST /api/ventas
- GET /api/ventas

*Formato de respuesta exitosa: { ok: true, data: ... }*