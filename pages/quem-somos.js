import Image from 'next/image';
import Layout from '../components/Layout';

export default function QuemSomos() {
  return (
    <Layout title="Quem somos" description="Conheça a história e a missão da Clínica Veterinária Baby Dog em Jundiaí.">
      <section className="pageHero section">
        <div className="container splitGrid">
          <div>
            <span className="eyebrow">Nossa história</span>
            <h1>Amor incondicional pelos animais.</h1>
            <p>Quando você se depara com o nome Baby Dog, pode pensar em filhotes. Mas Baby Dog é muito mais: é uma homenagem à Baby, a cachorra que inspirou uma história de amor, cuidado e vínculo verdadeiro.</p>
          </div>
          <Image src="/images/about-clinic.svg" width={520} height={380} alt="Fachada ilustrada da Clínica Veterinária Baby Dog" />
        </div>
      </section>
      <section className="section">
        <div className="container contentCard">
          <h2>Uma clínica feita para famílias multiespécie</h2>
          <p>“Baby” foi o nome da cachorra que representa a essência da clínica: amor incondicional pelos animais. Essa inspiração guia cada atendimento, da recepção ao acompanhamento clínico.</p>
          <p>A Baby Dog oferece serviços de alta qualidade, infraestrutura completa e equipe treinada para que cada pet receba atenção, segurança e carinho em todas as fases da vida.</p>
          <h2>Missão</h2>
          <p>Promover saúde, bem-estar e tranquilidade para pets e tutores por meio de atendimento veterinário humanizado, diagnóstico eficiente e condutas responsáveis.</p>
          <h2>Valores</h2>
          <ul>
            <li>Empatia com tutores e pacientes.</li>
            <li>Excelência técnica e atualização constante.</li>
            <li>Transparência na comunicação.</li>
            <li>Cuidado acolhedor, seguro e acessível.</li>
          </ul>
        </div>
      </section>
    </Layout>
  );
}
