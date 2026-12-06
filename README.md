# Practica Final DevOps - CI/CD con GitHub

Aplicacion web "Hola Mundo" en Node.js (Express) con:

- Prueba unitaria (Jest + Supertest)
- Dockerfile para ejecutarla en Docker
- GitHub Actions que, al hacer push a `main`:
  1. Instala dependencias
  2. Ejecuta la prueba unitaria
  3. Sube la imagen a Docker Hub (`memr04/practica-final-devops`)
  4. Publica la aplicacion en produccion (Render)

## Ejecutar localmente

```bash
npm install
npm test
npm start
```

Abrir http://localhost:3000

## Ejecutar con Docker

```bash
docker build -t practica-final-devops .
docker run -p 3000:3000 practica-final-devops
```

## Autora

Maria Emilia Mancebo Ramirez - 20230931
