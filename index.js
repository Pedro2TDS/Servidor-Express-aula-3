const express = require('express');

const app = express();

app.get('/', (req, res) => {
  res.send('Bem-vindo ao nosso site!');
});

app.get('/sobre', (req, res) => {
  res.send('Somos uma empresa especializada em tecnologia.');
});

app.get('/contato', (req, res) => {
  res.send('contato@empresa.com');
});

app.get('/serviços', (req, res) => {
  res.send('Desenvolvimento Web, Suporte Técnico e Consultoria');
});

app.listen(3000);
