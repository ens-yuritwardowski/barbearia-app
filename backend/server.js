const express = require('express');
const app = express();

app.get('/servicos', (req, res) => {
  res.json([
    { nome: "Corte Masculino", preco: 30 },
    { nome: "Barba", preco: 20 },
    { nome: "Corte + Barba", preco: 45 }
  ]);
});

app.listen(3001, () => {
  console.log("Backend da barbearia rodando!");
});
