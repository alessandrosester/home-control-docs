import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import Translate, {translate} from '@docusaurus/Translate';
import useBaseUrl from '@docusaurus/useBaseUrl';

import styles from './index.module.css';

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  const logo = useBaseUrl('/img/logo.png');
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <div className={styles.heroBrand}>
          <img src={logo} alt="Home Control" className={styles.heroLogo} />
          <Heading as="h1" className="hero__title">
            {siteConfig.title}
          </Heading>
        </div>
        <p className="hero__subtitle">
          <Translate id="homepage.tagline">
            Home Control centralizza dispositivi e automazioni di marchi diversi in un'unica interfaccia Web, con l'app Android a supporto per smartphone, tablet e notifiche.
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
        <p style={{marginTop: '1rem', fontSize: '0.95rem', opacity: 0.85}}>
          <Translate id="homepage.androidInvite">
            L'accesso all'app Android è disponibile solo su invito.
          </Translate>
        </p>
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

function Screenshots() {
  const desktop = useBaseUrl('/img/dashboard-desktop.webp');
  const mobile = useBaseUrl('/img/dashboard-mobile.webp');
  return (
    <section className={styles.screenshots}>
      <div className="container">
        <Heading as="h2" className="text--center">
          <Translate id="homepage.screenshots.title">La casa in un'unica schermata</Translate>
        </Heading>
        <p className="text--center">
          <Translate id="homepage.screenshots.text">
            Cancelli, basculanti, telecamere, clima e antifurto: la stessa casa da computer, tablet a parete e smartphone.
          </Translate>
        </p>
        <div className={styles.shotGrid}>
          <figure className={styles.shotWide}>
            <img
              src={desktop}
              alt={translate({id: 'homepage.screenshots.desktopAlt', message: 'Dashboard Home Control su schermo grande: cancelli, basculanti, telecamere, termostato e antifurto'})}
              loading="lazy"
            />
            <figcaption>
              <Translate id="homepage.screenshots.desktop">Dashboard su tablet o computer</Translate>
            </figcaption>
          </figure>
          <figure className={styles.shotNarrow}>
            <img
              src={mobile}
              alt={translate({id: 'homepage.screenshots.mobileAlt', message: 'Dashboard Home Control su smartphone: cancelli, basculanti e telecamere'})}
              loading="lazy"
            />
            <figcaption>
              <Translate id="homepage.screenshots.mobile">La stessa casa da smartphone</Translate>
            </figcaption>
          </figure>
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
        <Screenshots />
        <Features />
      </main>
    </Layout>
  );
}
