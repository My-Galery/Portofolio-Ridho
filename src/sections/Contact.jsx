import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import Reveal from '../components/Reveal.jsx';
import { ArrowUpRight, AtSign, Briefcase, Code2, LoaderCircle, Mail } from 'lucide-react';
import { contactContent as content } from '../data/contactContent.js';
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference.js';
import '../styles/contact.css';

// Lucide versi ini tidak selalu menyediakan ikon merek, jadi dipakai ikon umum.
const icons = { email: Mail, instagram: AtSign, linkedin: Briefcase, github: Code2 };
const empty = { name: '', email: '', subject: '', message: '', website: '' };
const limits = { name: 100, email: 254, subject: 150, message: 5000 };

export default function Contact() {
  const reduced = useReducedMotionPreference();
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const sending = useRef(false);

  const reveal = (delay = 0) => ({
    reduced, amount: 0.2, hidden: { opacity: 0, y: 32 }, visible: { opacity: 1, y: 0 }, transition: { duration: 0.5, delay },
  });

  function change(event) {
    const { name, value } = event.target;
    setValues((old) => ({ ...old, [name]: value }));
    setErrors((old) => ({ ...old, [name]: '' }));
    if (status !== 'sending') setStatus('idle');
  }

  async function submit(event) {
    event.preventDefault();
    if (sending.current) return;
    const found = {};
    if (!values.name.trim()) found.name = content.fields.name.error;
    if (!/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(values.email.trim())) found.email = content.fields.email.error;
    if (!values.message.trim()) found.message = content.fields.message.error;
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) return event.target.elements[first].focus();

    sending.current = true;
    setStatus('sending');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(values),
        signal: AbortSignal.timeout(15000),
      });
      const data = await response.json();
      if (!response.ok || data.ok !== true) throw new Error('send_failed');
      setValues(empty);
      setStatus('success');
    } catch {
      setStatus('error'); // isi form dipertahankan
    } finally {
      sending.current = false;
    }
  }

  const field = (name, extra = {}) => {
    const Tag = name === 'message' ? 'textarea' : 'input';
    const info = content.fields[name];
    return (
      <div className={`ct-field ct-${name}`}>
        <label htmlFor={`ct-${name}`}>{info.label}</label>
        <Tag id={`ct-${name}`} name={name} value={values[name]} onChange={change} placeholder={info.placeholder} maxLength={limits[name]}
          readOnly={status === 'sending'} aria-required={Boolean(info.error)} aria-invalid={Boolean(errors[name])}
          aria-describedby={errors[name] ? `ct-${name}-error` : undefined} {...extra} />
        {errors[name] && <p id={`ct-${name}-error`} className="ct-error">{errors[name]}</p>}
      </div>
    );
  };

  const links = content.links.filter((link) => link.url);

  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <p className="ct-label">{content.label}</p>
      <h2 id="contact-title" className="display-name">
        {content.headline.map((line, i) => <Reveal as={motion.span} key={line} {...reveal(i * 0.1)}>{line}</Reveal>)}
        <Reveal as={motion.span} className="ct-accent" {...reveal(0.25)}>{content.headlineAccent}</Reveal>
      </h2>

      <div className="ct-layout">
        <div className="ct-aside">
          <p className="ct-description">{content.description}</p>
          {links.length > 0 && (
            <>
              <h3>{content.directTitle}</h3>
              <ul>
                {links.map(({ type, label, handle, url }) => {
                  const Icon = icons[type] ?? ArrowUpRight;
                  return (
                    <li key={type}>
                      <a href={url} {...(url.startsWith('mailto:') ? {} : { target: '_blank', rel: 'noreferrer' })}>
                        <Icon aria-hidden="true" /><span><strong>{label}</strong>{handle}</span><ArrowUpRight aria-hidden="true" />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </>
          )}
        </div>

        <Reveal as={motion.form} className="ct-form" onSubmit={submit} noValidate {...reveal(0.1)}>
          {field('name', { autoComplete: 'name' })}
          {field('email', { type: 'email', autoComplete: 'email' })}
          {field('subject')}
          {field('message', { rows: 6 })}
          <div className="ct-trap" aria-hidden="true">
            <label>Website<input name="website" value={values.website} onChange={change} tabIndex={-1} autoComplete="off" /></label>
          </div>
          <button type="submit" disabled={status === 'sending'}>
            {status === 'sending' ? content.sending : content.submit}
            {status === 'sending' ? <LoaderCircle className="ct-spin" aria-hidden="true" /> : <ArrowUpRight aria-hidden="true" />}
          </button>
          <div role="status" className="ct-status">
            {(status === 'success' || status === 'error') && (
              <motion.p data-type={status} initial={reduced ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
                {status === 'success' ? content.success : content.failure}
              </motion.p>
            )}
          </div>
        </Reveal>
      </div>

      <p className="ct-closing display-name">{content.closing}</p>
    </section>
  );
}
