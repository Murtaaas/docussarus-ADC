import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import DesafioDemo from '@site/src/components/DesafioDemo';
import HomepageFeatures from '@site/src/components/HomepageFeatures';
import Heading from '@theme/Heading';
import Layout from '@theme/Layout';
import styles from './index.module.css';

function Cabecalho() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={styles.cabecalho}>
      <div className={`container ${styles.grelha}`}>
        <div>
          <Heading as="h1" className={styles.titulo}>
            {siteConfig.title}
          </Heading>
          <p className={styles.subtitulo}>{siteConfig.tagline}</p>
          <div className={styles.botoes}>
            <Link className="button button--primary button--lg" to="/docs/demonstracao">
              Instalar a aplicação
            </Link>
            <Link className="button button--outline button--primary button--lg" to="/docs/intro">
              Ler a documentação
            </Link>
          </div>
        </div>
        <img
          className={styles.imagem}
          src={useBaseUrl('/img/captchas/captcha-medio.png')}
          alt="CAPTCHA de texto gerado pela aplicação, com o código riscado por traços coloridos"
          width="288"
          height="80"
        />
      </div>
    </header>
  );
}

export default function Home() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout description={siteConfig.tagline}>
      <Cabecalho />
      <main>
        <HomepageFeatures />
        <section className={styles.experimenta}>
          <div className={`container ${styles.grelha}`}>
            <div>
              <Heading as="h2">Experimenta um desafio</Heading>
              <p>
                Este exemplo segue as mesmas regras dos CAPTCHAs matemáticos da aplicação. Muda a
                dificuldade para veres operações diferentes.
              </p>
            </div>
            <DesafioDemo />
          </div>
        </section>
      </main>
    </Layout>
  );
}
