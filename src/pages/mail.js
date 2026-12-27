import React, {useState} from 'react';
import Layout from '@theme/Layout';
import Translate, {translate} from '@docusaurus/Translate';

const ACCESS_KEY = '4cb48893-9b30-451f-9cd4-94de2399abfc';

export default function Mail() {
  const [state, setState] = useState('idle');

  async function onSubmit(event) {
    event.preventDefault();
    setState('sending');
    const data = new FormData(event.target);
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {'Content-Type': 'application/json', Accept: 'application/json'},
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          name: data.get('name'),
          email: data.get('email'),
          subject: `Home Control - ${data.get('subject')}`,
          message: data.get('message'),
          from_name: 'Home Control Wiki',
        }),
      });
      const result = await response.json();
      if (result.success) {
        setState('sent');
        event.target.reset();
      } else {
        setState('error');
      }
    } catch {
      setState('error');
    }
  }

  const field = {display: 'block', width: '100%', padding: '0.7rem', marginTop: '0.35rem', borderRadius: '8px', border: '1px solid var(--ifm-color-emphasis-300)', background: 'var(--ifm-background-surface-color)', color: 'var(--ifm-font-color-base)'};
  const label = {display: 'block', marginBottom: '1rem', fontWeight: 600};

  return (
    <Layout
      title={translate({id: 'contact.title', message: 'Contatti'})}
      description={translate({id: 'contact.description', message: 'Scrivi ad Alessandro per informazioni su Home Control.'})}>
      <main className="container margin-vert--lg" style={{maxWidth: '640px'}}>
        <h1>
          <Translate id="contact.title">Contatti</Translate>
        </h1>
        <p>
          <Translate id="contact.intro">
            Compila il modulo: il messaggio arriva direttamente ad Alessandro via email.
          </Translate>
        </p>
        <form onSubmit={onSubmit}>
          <label style={label}>
            <Translate id="contact.name">Nome</Translate>
            <input style={field} type="text" name="name" required />
          </label>
          <label style={label}>
            <Translate id="contact.email">La tua email</Translate>
            <input style={field} type="email" name="email" required />
          </label>
          <label style={label}>
            <Translate id="contact.subject">Oggetto</Translate>
            <input
              style={field}
              type="text"
              name="subject"
              required
              defaultValue={translate({id: 'contact.subjectDefault', message: 'Richiesta informazioni'})}
            />
          </label>
          <label style={label}>
            <Translate id="contact.message">Messaggio</Translate>
            <textarea style={field} name="message" rows="6" required />
          </label>
          <button className="button button--primary button--lg" type="submit" disabled={state === 'sending'}>
            {state === 'sending' ? (
              <Translate id="contact.sending">Invio in corso…</Translate>
            ) : (
              <Translate id="contact.send">Invia</Translate>
            )}
          </button>
        </form>
        {state === 'sent' && (
          <p className="alert alert--success margin-top--md" role="status">
            <Translate id="contact.sent">Messaggio inviato. Grazie, Alessandro ti risponderà via email.</Translate>
          </p>
        )}
        {state === 'error' && (
          <p className="alert alert--danger margin-top--md" role="alert">
            <Translate id="contact.error">Invio non riuscito. Riprova, oppure scrivi a</Translate>{' '}
            <a href="mailto:alessandro.sester@gmail.com">alessandro.sester@gmail.com</a>.
          </p>
        )}
        <p className="margin-top--lg">
          <Translate id="contact.staticIntro">
            Per informazioni su Home Control puoi contattarmi via email:
          </Translate>{' '}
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
