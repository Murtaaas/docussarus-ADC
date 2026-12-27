import Link from '@docusaurus/Link';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

const FUNCIONALIDADES = [
  {
    titulo: 'Cria',
    texto: 'Escolhe entre desafios de texto, emoji ou matemática, em três dificuldades.',
    link: '/docs/tipos-de-captcha',
    acao: 'Ver os tipos',
  },
  {
    titulo: 'Descarrega',
    texto: 'Vê os CAPTCHAs de texto no terminal ou guarda a imagem em PNG.',
    link: '/docs/imagens',
    acao: 'Ver as imagens',
  },
  {
    titulo: 'Partilha',
    texto: 'Publica na comunidade local e vota nos CAPTCHAs dos outros utilizadores.',
    link: '/docs/comunidade',
    acao: 'Conhecer a comunidade',
  },
];

export default function HomepageFeatures() {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FUNCIONALIDADES.map(({titulo, texto, link, acao}) => (
            <div key={titulo} className="col col--4">
              <Heading as="h2">{titulo}</Heading>
              <p>{texto}</p>
              <Link to={link}>{acao}</Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
