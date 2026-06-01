import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';

function App() {
  return (
    <div>
      <h1>Barbearia do Yuri</h1>
      <p>Agendamento de serviços</p>
      <ul>
        <li>Corte Masculino - R$30</li>
        <li>Barba - R$20</li>
        <li>Corte + Barba - R$45</li>
      </ul>
    </div>
  );
}

test('renderiza o título da barbearia', () => {
  render(<App />);
  expect(screen.getByText(/Barbearia do Yuri/i)).toBeInTheDocument();
});

test('renderiza o texto de agendamento', () => {
  render(<App />);
  expect(screen.getByText(/Agendamento de serviços/i)).toBeInTheDocument();
});

test('renderiza os serviços', () => {
  render(<App />);

  expect(screen.getByText('Corte Masculino - R$30')).toBeInTheDocument();
  expect(screen.getByText('Barba - R$20')).toBeInTheDocument();
  expect(screen.getByText('Corte + Barba - R$45')).toBeInTheDocument();
});