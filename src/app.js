const express = require('express');

const app = express();

const pagina = `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Hola Mundo | Práctica Final DevOps</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;800&display=swap" rel="stylesheet">
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: 'Poppins', sans-serif;
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 24px;
      color: #f1f5f9;
      background: linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #312e81 100%);
    }
    .tarjeta {
      width: 100%;
      max-width: 760px;
      padding: 48px 40px;
      text-align: center;
      border-radius: 24px;
      background: rgba(255, 255, 255, 0.06);
      border: 1px solid rgba(255, 255, 255, 0.12);
      box-shadow: 0 25px 60px rgba(0, 0, 0, 0.45);
      backdrop-filter: blur(12px);
      animation: aparecer 0.8s ease-out;
    }
    .etiqueta {
      display: inline-block;
      padding: 6px 16px;
      margin-bottom: 20px;
      border-radius: 999px;
      font-size: 13px;
      font-weight: 600;
      letter-spacing: 1px;
      text-transform: uppercase;
      color: #a5b4fc;
      background: rgba(129, 140, 248, 0.15);
      border: 1px solid rgba(129, 140, 248, 0.35);
    }
    h1 {
      font-size: clamp(44px, 9vw, 72px);
      font-weight: 800;
      line-height: 1.1;
      background: linear-gradient(90deg, #38bdf8, #a78bfa, #f472b6);
      -webkit-background-clip: text;
      background-clip: text;
      color: transparent;
    }
    .subtitulo {
      margin-top: 12px;
      font-size: 18px;
      color: #cbd5e1;
    }
    .flujo {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      align-items: center;
      gap: 10px;
      margin: 36px 0;
    }
    .paso {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 6px;
      width: 120px;
      padding: 16px 8px;
      border-radius: 16px;
      background: rgba(15, 23, 42, 0.55);
      border: 1px solid rgba(148, 163, 184, 0.2);
      transition: transform 0.25s, border-color 0.25s;
    }
    .paso:hover {
      transform: translateY(-4px);
      border-color: #818cf8;
    }
    .icono { font-size: 28px; }
    .nombre-paso { font-size: 13px; font-weight: 600; }
    .flecha { color: #818cf8; font-size: 20px; }
    .tecnologias {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 8px;
      margin-bottom: 32px;
    }
    .tecnologia {
      padding: 4px 12px;
      border-radius: 8px;
      font-size: 12px;
      color: #e2e8f0;
      background: rgba(255, 255, 255, 0.08);
    }
    .estado {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      font-size: 14px;
      color: #86efac;
    }
    .punto {
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: #22c55e;
      box-shadow: 0 0 0 0 rgba(34, 197, 94, 0.7);
      animation: pulso 1.8s infinite;
    }
    footer {
      margin-top: 32px;
      padding-top: 24px;
      border-top: 1px solid rgba(255, 255, 255, 0.1);
      font-size: 14px;
      color: #94a3b8;
    }
    footer strong { color: #f1f5f9; }
    @keyframes aparecer {
      from { opacity: 0; transform: translateY(20px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @keyframes pulso {
      70% { box-shadow: 0 0 0 10px rgba(34, 197, 94, 0); }
      100% { box-shadow: 0 0 0 0 rgba(34, 197, 94, 0); }
    }
  </style>
</head>
<body>
  <main class="tarjeta">
    <span class="etiqueta">Práctica Final · DevOps CI/CD</span>
    <h1>¡Hola Mundo!</h1>
    <p class="subtitulo">Aplicación desplegada automáticamente con GitHub Actions</p>

    <section class="flujo">
      <div class="paso"><span class="icono">📤</span><span class="nombre-paso">Push</span></div>
      <span class="flecha">➜</span>
      <div class="paso"><span class="icono">🧪</span><span class="nombre-paso">Pruebas</span></div>
      <span class="flecha">➜</span>
      <div class="paso"><span class="icono">🐳</span><span class="nombre-paso">Docker Hub</span></div>
      <span class="flecha">➜</span>
      <div class="paso"><span class="icono">🚀</span><span class="nombre-paso">Render</span></div>
    </section>

    <div class="tecnologias">
      <span class="tecnologia">Node.js</span>
      <span class="tecnologia">Express</span>
      <span class="tecnologia">Jest</span>
      <span class="tecnologia">Docker</span>
      <span class="tecnologia">GitHub Actions</span>
      <span class="tecnologia">Render</span>
    </div>

    <span class="estado"><span class="punto"></span>Aplicación en línea</span>

    <footer>
      <strong>María Emilia Mancebo Ramírez</strong> · Matrícula 20230931<br>
      Instituto Tecnológico de las Américas (ITLA)
    </footer>
  </main>
</body>
</html>`;

app.get('/', (req, res) => {
  res.send(pagina);
});

app.get('/saludo/:nombre', (req, res) => {
  res.json({ mensaje: `Hola, ${req.params.nombre}` });
});

module.exports = app;
