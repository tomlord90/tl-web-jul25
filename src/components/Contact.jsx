import { useEffect, useRef, useState } from 'react';
import { useForm } from '@formspree/react';
import { Heading } from '../art/Lettering';
import Pigeon from '../art/Pigeon';

const rules = {
  name: { valid: (value) => value.trim() !== '', message: 'Enter your name.' },
  email: { valid: (value) => /^\S+@\S+\.\S+$/.test(value.trim()), message: 'Enter a valid email address.' },
  message: { valid: (value) => value.trim() !== '', message: 'Enter a message.' },
};

const errorFor = (field, value) => (rules[field].valid(value) ? '' : rules[field].message);

export default function Contact() {
  const [state, submit] = useForm('mpwlapag');
  const [errors, setErrors] = useState({});
  const form = useRef(null);

  useEffect(() => {
    if (state.succeeded && !state.submitting) form.current.reset();
  }, [state.succeeded, state.submitting]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (state.submitting) return;
    const { elements } = e.currentTarget;
    const found = {};
    for (const field of Object.keys(rules)) {
      found[field] = errorFor(field, elements.namedItem(field).value);
    }
    setErrors(found);
    const firstBad = Object.keys(found).find((field) => found[field]);
    if (firstBad) elements.namedItem(firstBad).focus();
    else submit(e);
  };

  // A message that is already showing updates while you type.
  const recheck = (e) => {
    const { name, value } = e.target;
    if (errors[name]) setErrors({ ...errors, [name]: errorFor(name, value) });
  };

  const fieldProps = (field) => ({
    id: field,
    name: field,
    required: true,
    'aria-invalid': Boolean(errors[field]),
    'aria-describedby': `${field}-error`,
    onChange: recheck,
  });

  let status = '';
  if (state.submitting) status = '';
  else if (state.succeeded) status = "Thanks. I'll write back soon.";
  else if (state.errors) status = "That didn't send. Try again, or email me.";

  return (
    <section className={state.succeeded ? 'contact sent' : 'contact'} id="contact">
      <Heading lines={['WRITE', 'TO ME']}>Write to me</Heading>
      <div className="columns">
        <Pigeon />
        <div>
          <p className="links-out">
            <a href="mailto:hey@tomlord.dev">hey@tomlord.dev</a>
            <a href="https://linkedin.com/in/tom-lord">LinkedIn</a>
            <a href="https://github.com/tomlord90">GitHub</a>
          </p>
          <form ref={form} onSubmit={handleSubmit} noValidate>
            <label htmlFor="name">Name</label>
            <input {...fieldProps('name')} autoComplete="name" />
            <p className="error" id="name-error">{errors.name}</p>
            <label htmlFor="email">Email</label>
            <input {...fieldProps('email')} type="email" autoComplete="email" />
            <p className="error" id="email-error">{errors.email}</p>
            <label htmlFor="message">Message</label>
            <textarea {...fieldProps('message')} rows="4" />
            <p className="error" id="message-error">{errors.message}</p>
            <p className="status" role="status">{status}</p>
            <button className="btn send" type="submit" aria-disabled={state.submitting}>
              {state.submitting ? 'Sending' : 'Send'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
