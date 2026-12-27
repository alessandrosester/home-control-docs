import React from 'react';
import Layout from '@theme/Layout';
import Translate, {translate} from '@docusaurus/Translate';

export default function Contatti() {
  return (
    <Layout
      title={translate({id: 'contact.title', message: 'Contatti'})}
      description={translate({id: 'contact.description', message: 'Scrivi ad Alessandro per informazioni su Home Control.'})}>
      <main className="container margin-vert--lg" style={{maxWidth: '640px'}}>
        <h1>
          <Translate id="contact.title">Contatti</Translate>
        </h1>
        <p>
          <Translate id="contact.staticIntro">
            Per informazioni su Home Control puoi contattarmi via email:
          </Translate>
        </p>
        <p style={{fontSize: '1.2rem', fontWeight: 600}}>
          <a href="mailto:alessandro.sester@gmail.com">alessandro.sester@gmail.com</a>
        </p>
        <p>
          <Translate id="contact.androidInvite">
            L'accesso all'app Android è disponibile solo su invito: se sei interessato, scrivimi e ti spiegherò come funziona.
          </Translate>
        </p>
      </main>
    </Layout>
  );
}
