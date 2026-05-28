// server.js
const express = require('express');
const nodemailer = require('nodemailer');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(bodyParser.json({limit: '10mb'}));

app.post('/enviar-correo', async (req, res) => {
  const { to, subject, body, pdfBase64 } = req.body;

  try {
    // Configura tu correo Gmail y contraseña de aplicación
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: 'miguelfloressalas34@gmail.com', // tu correo
        pass: 'TU_CONTRASEÑA_DE_APLICACIÓN'   // contraseña de aplicación
      }
    });

    const pdfBuffer = Buffer.from(pdfBase64.split(',')[1], 'base64');

    await transporter.sendMail({
      from: 'miguelfloressalas34@gmail.com',
      to,
      subject,
      text: body,
      attachments: [{ filename: 'reporte_asistencia.pdf', content: pdfBuffer }]
    });

    res.json({ success: true, message: 'Correo enviado correctamente' });
  } catch (err) {
    console.error(err);
    res.json({ success: false, error: err.toString() });
  }
});

app.listen(3000, () => console.log('Servidor escuchando en http://localhost:3000'));
