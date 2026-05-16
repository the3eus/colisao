import { useState } from 'react';

const initialState = { name: '', email: '', phone: '', message: '' };

export default function ContactForm() {
  const [form, setForm] = useState(initialState);
  const [status, setStatus] = useState({ type: 'idle', message: '' });

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus({ type: 'loading', message: 'Enviando mensagem...' });

    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    });

    if (response.ok) {
      setForm(initialState);
      setStatus({ type: 'success', message: 'Mensagem enviada com sucesso! Em breve entraremos em contato.' });
      return;
    }

    const data = await response.json().catch(() => ({}));
    setStatus({ type: 'error', message: data.error || 'Não foi possível enviar sua mensagem. Tente novamente.' });
  }

  return (
    <form className="contactForm" onSubmit={handleSubmit}>
      <label htmlFor="name">Nome</label>
      <input id="name" name="name" value={form.name} onChange={handleChange} autoComplete="name" required />

      <label htmlFor="email">E-mail</label>
      <input id="email" name="email" type="email" value={form.email} onChange={handleChange} autoComplete="email" required />

      <label htmlFor="phone">Telefone</label>
      <input id="phone" name="phone" value={form.phone} onChange={handleChange} autoComplete="tel" required />

      <label htmlFor="message">Mensagem</label>
      <textarea id="message" name="message" value={form.message} onChange={handleChange} rows="5" required />

      <button className="button" type="submit" disabled={status.type === 'loading'}>
        {status.type === 'loading' ? 'Enviando...' : 'Enviar mensagem'}
      </button>
      {status.message && <p className={`formStatus ${status.type}`} role="status">{status.message}</p>}
    </form>
  );
}
