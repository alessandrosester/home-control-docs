import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import Translate from '@docusaurus/Translate';

import styles from './index.module.css';

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <Heading as="h1" className="hero__title">
          {siteConfig.title}
        </Heading>
        <p className="hero__subtitle">
          <Translate id="homepage.tagline">
            La casa, i suoi dispositivi e le sue automazioni in un unico posto:
            guida pratica per chi la vive e per chi la installa.
          </Translate>
        </p>
        <div className={styles.buttons}>
          <Link className="button button--secondary button--lg" to="/docs/intro">
            <Translate id="homepage.start">Inizia dalla guida</Translate>
          </Link>
          <Link className="button button--outline button--secondary button--lg" to="/docs/plugin/panoramica">
            <Translate id="homepage.plugins">Plugin e integrazioni</Translate>
          </Link>
        </div>
      </div>
    </header>
  );
}

function Features() {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          <div className={clsx('col col--4')}>
            <div className="text--center padding-horiz--md">
              <Heading as="h3">
                <Translate id="homepage.feature.user.title">Per chi vive la casa</Translate>
              </Heading>
              <p>
                <Translate id="homepage.feature.user.text">
                  Dashboard, cancelli, telecamere, eventi e notifiche spiegati con parole semplici, pulsante per pulsante.
                </Translate>
              </p>
            </div>
          </div>
          <div className={clsx('col col--4')}>
            <div className="text--center padding-horiz--md">
              <Heading as="h3">
                <Translate id="homepage.feature.installer.title">Per l’installatore</Translate>
              </Heading>
              <p>
                <Translate id="homepage.feature.installer.text">
                  Primo avvio, ruoli, plugin, verifiche e risoluzione dei problemi, senza dover conoscere il codice.
                </Translate>
              </p>
            </div>
          </div>
          <div className={clsx('col col--4')}>
            <div className="text--center padding-horiz--md">
              <Heading as="h3">
                <Translate id="homepage.feature.privacy.title">Privacy e controllo</Translate>
              </Heading>
              <p>
                <Translate id="homepage.feature.privacy.text">
                  Accessi personali, PIN, permessi revocabili e funzioni locali pensate per tenere la casa sotto il tuo controllo.
                </Translate>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <Layout
      title="Wiki"
      description="Guida utente e installatore di Home Control">
      <HomepageHeader />
      <main>
        <Features />
      </main>
    </Layout>
  );
}
