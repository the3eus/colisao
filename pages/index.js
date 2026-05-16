import Link from 'next/link';
import Layout from '../components/Layout';
import Hero from '../components/Hero';
import SectionHeader from '../components/SectionHeader';
import ServiceCard from '../components/ServiceCard';
import { company, services, specialties, testimonials } from '../lib/siteData';

export default function Home() {
  return (
    <Layout title="Atendimento veterinário 24h" description="Clínica Veterinária Baby Dog em Jundiaí: emergência 24h, consultas, cirurgias, laboratório, ultrassom e especialidades.">
      <Hero />
      <section className="section">
        <div className="container">
          <SectionHeader eyebrow="Cuidado completo" title="Serviços mais buscados" description="Estrutura de primeira qualidade para prevenção, diagnóstico e tratamento com agilidade." />
          <div className="cardGrid">
            {services.slice(0, 3).map((service) => <ServiceCard key={service.title} service={service} />)}
          </div>
        </div>
      </section>
      <section className="section accentSection">
        <div className="container splitGrid">
          <div>
            <span className="eyebrow">Emergência</span>
            <h2>Plantão 24 horas, 7 dias por semana.</h2>
            <p>Caso precise de atendimento imediato, nossa equipe está preparada para acolher seu pet e orientar a família com transparência.</p>
            <a className="button" href={`tel:${company.phone.replace(/\D/g, '')}`}>Ligue agora</a>
          </div>
          <div className="featureList" aria-label="Diferenciais Baby Dog">
            <p>✓ Agendamento personalizado</p>
            <p>✓ Diagnóstico imediato</p>
            <p>✓ Laboratório próprio</p>
            <p>✓ Ambiente acolhedor para tutores e pets</p>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHeader eyebrow="Especialidades" title="Centro de especialidades" description="Profissionais focados em prevenção, diagnóstico de alta precisão e tratamentos de maior complexidade." />
          <ul className="specialtyGrid">
            {specialties.map((specialty) => <li key={specialty}>{specialty}</li>)}
          </ul>
        </div>
      </section>
      <section className="section testimonials">
        <div className="container">
          <SectionHeader eyebrow="Avaliações" title={`${company.rating} estrelas no Google`} description="Depoimentos de tutores que confiam no cuidado da Baby Dog." />
          <div className="testimonialGrid">
            {testimonials.map((testimonial) => <blockquote key={testimonial}>“{testimonial}”</blockquote>)}
          </div>
          <div className="center"><Link className="button buttonSecondary" href="/contato">Fale com a equipe</Link></div>
        </div>
      </section>
    </Layout>
  );
}
