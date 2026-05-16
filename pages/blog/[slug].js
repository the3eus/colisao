import Layout from '../../components/Layout';
import { getAllPosts, getPostBySlug } from '../../lib/blog';

export default function BlogPost({ post }) {
  return (
    <Layout title={post.title} description={post.description}>
      <article className="section article">
        <div className="container narrow contentCard">
          <p className="postMeta">{new Intl.DateTimeFormat('pt-BR').format(new Date(post.date))} • {post.readingTime}</p>
          <h1>{post.title}</h1>
          {post.content.split('\n\n').map((paragraph) => {
            if (paragraph.startsWith('## ')) {
              return <h2 key={paragraph}>{paragraph.replace('## ', '')}</h2>;
            }
            return <p key={paragraph}>{paragraph}</p>;
          })}
        </div>
      </article>
    </Layout>
  );
}

export function getStaticPaths() {
  return {
    paths: getAllPosts().map((post) => ({ params: { slug: post.slug } })),
    fallback: false
  };
}

export function getStaticProps({ params }) {
  return { props: { post: getPostBySlug(params.slug) } };
}
