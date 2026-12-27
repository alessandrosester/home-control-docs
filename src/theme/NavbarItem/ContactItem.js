import React from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

const TEXTS = {
  it: {
    label: 'Contatti',
    subject: 'Home Control - Richiesta informazioni',
    body: 'Ciao Alessandro,\n\nti scrivo dalla wiki Home Control per:\n\n[descrivere la richiesta]\n\nNome:\nDispositivi / marchi coinvolti:\n',
  },
  en: {
    label: 'Contact',
    subject: 'Home Control - Information request',
    body: 'Hello Alessandro,\n\nI am writing from the Home Control wiki about:\n\n[describe your request]\n\nName:\nDevices / brands involved:\n',
  },
  fr: {
    label: 'Contact',
    subject: "Home Control - Demande d'informations",
    body: "Bonjour Alessandro,\n\nje vous écris depuis le wiki Home Control au sujet de :\n\n[décrire la demande]\n\nNom :\nAppareils / marques concernés :\n",
  },
  es: {
    label: 'Contacto',
    subject: 'Home Control - Solicitud de información',
    body: 'Hola Alessandro,\n\nte escribo desde la wiki de Home Control sobre:\n\n[describir la solicitud]\n\nNombre:\nDispositivos / marcas implicados:\n',
  },
  de: {
    label: 'Kontakt',
    subject: 'Home Control - Informationsanfrage',
    body: 'Hallo Alessandro,\n\nich schreibe dir aus dem Home Control Wiki zu:\n\n[Anfrage beschreiben]\n\nName:\nBetroffene Geräte / Marken:\n',
  },
};

export default function ContactItem() {
  const {i18n} = useDocusaurusContext();
  const text = TEXTS[i18n.currentLocale] || TEXTS.it;
  const href =
    'mailto:alessandro.sester@gmail.com' +
    `?subject=${encodeURIComponent(text.subject)}` +
    `&body=${encodeURIComponent(text.body)}`;
  return (
    <a className="navbar__item navbar__link" href={href}>
      {text.label}
    </a>
  );
}
