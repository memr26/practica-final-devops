const request = require('supertest');
const app = require('../src/app');

describe('Aplicacion Hola Mundo', () => {
  test('GET / responde con Hola Mundo', async () => {
    const respuesta = await request(app).get('/');
    expect(respuesta.statusCode).toBe(200);
    expect(respuesta.text).toContain('Hola Mundo');
  });

  test('GET /saludo/:nombre responde con el nombre recibido', async () => {
    const respuesta = await request(app).get('/saludo/Maria');
    expect(respuesta.statusCode).toBe(200);
    expect(respuesta.body.mensaje).toBe('Hola, Maria');
  });
});
