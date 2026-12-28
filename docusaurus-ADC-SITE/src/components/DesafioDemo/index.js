import {useState} from 'react';
import styles from './styles.module.css';

// Mesmas regras de client/src/captchas/desafios.py
const NIVEIS = {
  facil: {nome: 'Fácil', min: 1, max: 10, operadores: ['+', '-']},
  medio: {nome: 'Médio', min: 10, max: 50, operadores: ['+', '-', '*']},
  dificil: {nome: 'Difícil', min: 50, max: 100, operadores: ['+', '-', '*', '/']},
};

const CONTAS = {
  '+': (a, b) => a + b,
  '-': (a, b) => a - b,
  '*': (a, b) => a * b,
  '/': (a, b) => Math.round((a / b) * 100) / 100,
};

function aleatorio(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function gerar(nivel) {
  const {min, max, operadores} = NIVEIS[nivel];
  return {
    a: aleatorio(min, max),
    b: aleatorio(min, max),
    operador: operadores[aleatorio(0, operadores.length - 1)],
  };
}

export default function DesafioDemo() {
  const [nivel, setNivel] = useState('facil');
  // Desafio inicial fixo, para o HTML estático e o browser mostrarem o mesmo
  const [desafio, setDesafio] = useState({a: 2, b: 4, operador: '+'});
  const [resposta, setResposta] = useState('');
  const [mensagem, setMensagem] = useState('');

  function novo(proximoNivel = nivel) {
    setNivel(proximoNivel);
    setDesafio(gerar(proximoNivel));
    setResposta('');
    setMensagem('');
  }

  function verificar(evento) {
    evento.preventDefault();
    const valor = Number(resposta.trim().replace(',', '.'));
    if (resposta.trim() === '' || Number.isNaN(valor)) {
      setMensagem('Por favor, introduz um número válido.');
      return;
    }
    const solucao = CONTAS[desafio.operador](desafio.a, desafio.b);
    setMensagem(Math.abs(valor - solucao) < 0.005 ? 'Resposta correta!' : 'Resposta incorreta.');
  }

  return (
    <form className={styles.demo} onSubmit={verificar}>
      <label className={styles.campo}>
        Dificuldade
        <select value={nivel} onChange={(e) => novo(e.target.value)}>
          {Object.entries(NIVEIS).map(([id, {nome}]) => (
            <option key={id} value={id}>
              {nome}
            </option>
          ))}
        </select>
      </label>
      <p className={styles.operacao}>
        {desafio.a} {desafio.operador} {desafio.b}
      </p>
      <label className={styles.campo}>
        {desafio.operador === '/' ? 'Resposta, com 2 casas decimais' : 'Resposta'}
        <input
          type="text"
          autoComplete="off"
          value={resposta}
          onChange={(e) => setResposta(e.target.value)}
        />
      </label>
      <div className={styles.botoes}>
        <button type="submit" className="button button--primary">
          Verificar
        </button>
        <button type="button" className="button button--secondary" onClick={() => novo()}>
          Outro desafio
        </button>
      </div>
      <p className={styles.mensagem} role="status">
        {mensagem}
      </p>
    </form>
  );
}
