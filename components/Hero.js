import Image from 'next/image';
import { company } from '../lib/siteData';

export default function Hero() {
  return (
    <section className="hero section">
      <div className="container heroGrid">
        <div className="heroCopy">
          <span className="eyebrow">Veterinário 24h em Jundiaí</span>
          <h1>Aqui seu pet também é nossa família.</h1>
          <p>Atendimento acolhedor, estrutura completa e especialistas dedicados para cuidar de cães e gatos em todos os momentos.</p>
          <div className="heroActions">
            <a className="button" href={`https://wa.me/${company.whatsapp}`} target="_blank" rel="noreferrer">Faça seu agendamento</a>
            <a className="button buttonSecondary" href={company.mapsUrl} target="_blank" rel="noreferrer">Como chegar</a>
          </div>
          <dl className="heroStats" aria-label="Indicadores da clínica">
            <div><dt>{company.rating}</dt><dd>{company.reviews}</dd></div>
            <div><dt>24h</dt><dd>Plantão todos os dias</dd></div>
            <div><dt>12+</dt><dd>Especialidades</dd></div>
          </dl>
        </div>
        <div className="heroCard" aria-label="Imagem de destaque da clínica">
          <Image src="/images/hero-pets.svg" width={560} height={460} priority alt="Veterinária sorrindo ao lado de cachorro e gato saudáveis" />
        </div>
      </div>
    </section>
  );
}
