import Layout from '../components/Layout';
import ContactForm from '../components/ContactForm';
import { company } from '../lib/siteData';

export default function Contato() {
  return (
    <Layout title="Contato" description="Entre em contato com a Clínica Veterinária Baby Dog em Jundiaí e agende atendimento para seu pet.">
      <section className="pageHero section">
        <div className="container narrow">
          <span className="eyebrow">Contato</span>
          <h1>Fale com a Baby Dog.</h1>
          <p>Envie sua mensagem pelo formulário, ligue ou chame no WhatsApp. Em emergências, procure atendimento imediatamente.</p>
        </div>
      </section>
      <section className="section">
        <div className="container contactGrid">
          <ContactForm />
          <aside className="contactAside" aria-label="Informações de contato">
            <h2>Informações</h2>
            <p><strong>Endereço:</strong><br />{company.address}</p>
            <p><strong>Horário:</strong><br />{company.hours}</p>
            <p><strong>Telefone:</strong><br /><a href={`tel:${company.phone.replace(/\D/g, '')}`}>{company.phone}</a></p>
            <p><strong>E-mail:</strong><br /><a href={`mailto:${company.email}`}>{company.email}</a></p>
            <a className="button" href={`https://wa.me/${company.whatsapp}`} target="_blank" rel="noreferrer">Conversar no WhatsApp</a>
            <a className="button buttonSecondary" href={company.mapsUrl} target="_blank" rel="noreferrer">Ver no mapa</a>
          </aside>
        </div>
      </section>
    </Layout>
  );
}
