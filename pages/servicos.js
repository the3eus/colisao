import Layout from '../components/Layout';
import SectionHeader from '../components/SectionHeader';
import ServiceCard from '../components/ServiceCard';
import { services, specialties } from '../lib/siteData';

export default function Servicos() {
  return (
    <Layout title="Serviços" description="Conheça os serviços da Clínica Veterinária Baby Dog: emergência 24h, consultas, exames, cirurgias e especialidades.">
      <section className="pageHero section">
        <div className="container narrow">
          <span className="eyebrow">Serviços</span>
          <h1>Cuidado veterinário completo em um só lugar.</h1>
          <p>Da prevenção à emergência, a Baby Dog reúne infraestrutura, tecnologia e especialistas para cuidar do seu pet com segurança.</p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="cardGrid twoColumns">
            {services.map((service) => <ServiceCard key={service.title} service={service} />)}
          </div>
        </div>
      </section>
      <section className="section accentSection">
        <div className="container">
          <SectionHeader eyebrow="Especialistas" title="Especialidades disponíveis" description="Atendimento multidisciplinar para diagnóstico e tratamento de casos simples ou complexos." />
          <ul className="specialtyGrid">
            {specialties.map((specialty) => <li key={specialty}>{specialty}</li>)}
          </ul>
        </div>
      </section>
    </Layout>
  );
}
