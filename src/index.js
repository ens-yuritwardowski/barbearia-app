import React from "react";
import ReactDOM from "react-dom/client";

function App() {
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>💈 Barbearia do Yuri</h1>
      <p>Agendamento de serviços</p>

      <ul style={{ listStyle: "none" }}>
        <li>Corte Masculino - R$30</li>
        <li>Barba - R$20</li>
        <li>Corte + Barba - R$45</li>
      </ul>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
