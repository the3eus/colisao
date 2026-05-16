import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { company } from '../lib/siteData';

const navItems = [
  { href: '/', label: 'Home' },
  { href: '/quem-somos', label: 'Quem somos' },
  { href: '/servicos', label: 'Serviços' },
  { href: '/blog', label: 'Blog' },
  { href: '/contato', label: 'Contato' }
];

export default function Layout({ children, title, description }) {
  const router = useRouter();
  const pageTitle = title ? `${title} | ${company.shortName}` : `${company.name} em Jundiaí`;
  const metaDescription = description || 'Clínica Veterinária Baby Dog: atendimento 24 horas, consultas, cirurgias, diagnóstico e especialidades para cães e gatos em Jundiaí.';

  return (
    <>
      <Head>
        <title>{pageTitle}</title>
        <meta name="description" content={metaDescription} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={metaDescription} />
        <meta property="og:type" content="website" />
        <link rel="icon" href="/favicon.svg" />
      </Head>
      <a className="skipLink" href="#conteudo">Pular para o conteúdo</a>
      <header className="siteHeader">
        <div className="topBar">
          <span>🏥 {company.hours}</span>
          <a href={`tel:${company.phone.replace(/\D/g, '')}`}>Ligue: {company.phone}</a>
        </div>
        <nav className="navbar" aria-label="Navegação principal">
          <Link className="brand" href="/" aria-label="Página inicial Baby Dog">
            <span className="brandIcon" aria-hidden="true">🐾</span>
            <span><strong>Baby Dog</strong><small>Clínica Veterinária</small></span>
          </Link>
          <ul className="navList">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link className={router.pathname === item.href ? 'active' : ''} href={item.href}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <a className="navCta" href={`https://wa.me/${company.whatsapp}`} target="_blank" rel="noreferrer">
            WhatsApp
          </a>
        </nav>
      </header>
      <main id="conteudo">{children}</main>
      <footer className="siteFooter">
        <div className="footerGrid container">
          <div>
            <h2>{company.shortName}</h2>
            <p>Os melhores serviços e profissionais para cuidar de você e do seu pet com amor incondicional.</p>
          </div>
          <div>
            <h3>Contato</h3>
            <address>
              {company.address}<br />
              <a href={`mailto:${company.email}`}>{company.email}</a><br />
              <a href={`tel:${company.landline.replace(/\D/g, '')}`}>{company.landline}</a>
            </address>
          </div>
          <div>
            <h3>Atendimento</h3>
            <p>{company.hours}</p>
            <a className="button buttonLight" href={`https://wa.me/${company.whatsapp}`} target="_blank" rel="noreferrer">Agende online</a>
          </div>
        </div>
        <p className="copyright">© {new Date().getFullYear()} Clínica Veterinária Baby Dog. Todos os direitos reservados.</p>
      </footer>
    </>
  );
}
