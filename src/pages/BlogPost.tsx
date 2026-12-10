import { Link, useParams } from 'react-router-dom';
import { BLOG_POSTS } from '../data/blogs';
import SEO from '../components/SEO';
import ArticleLayout from '../components/ArticleLayout';

export default function BlogPost() {
  const { id } = useParams();
  const post = BLOG_POSTS.find(({ slug }) => slug === id);
  if (post) return <ArticleLayout key={post.slug} post={post} />;

  return (
    <main className="min-h-screen grid place-content-center justify-items-center gap-4">
      <SEO noindex />
      <h1 className="text-3xl font-serif italic">Article not found</h1>
      <Link className="content-back" to="/blogs">
        All articles
      </Link>
    </main>
  );
}
