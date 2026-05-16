import Link from 'next/link';
import Layout from '../../components/Layout';
import { getAllPosts } from '../../lib/blog';

export default function Blog({ posts }) {
  return (
    <Layout title="Blog" description="Dicas de saúde, prevenção e cuidados para cães e gatos no blog da Clínica Veterinária Baby Dog.">
      <section className="pageHero section">
        <div className="container narrow">
          <span className="eyebrow">Blog</span>
          <h1>Conteúdo para tutores cuidarem melhor dos pets.</h1>
          <p>Artigos simples e práticos sobre prevenção, emergência, exames e bem-estar animal.</p>
        </div>
      </section>
      <section className="section">
        <div className="container blogGrid">
          {posts.map((post) => (
            <article className="card blogCard" key={post.slug}>
              <p className="postMeta">{new Intl.DateTimeFormat('pt-BR').format(new Date(post.date))} • {post.readingTime}</p>
              <h2>{post.title}</h2>
              <p>{post.description}</p>
              <Link href={`/blog/${post.slug}`} className="textLink">Ler artigo</Link>
            </article>
          ))}
        </div>
      </section>
    </Layout>
  );
}

export function getStaticProps() {
  return { props: { posts: getAllPosts() } };
}
