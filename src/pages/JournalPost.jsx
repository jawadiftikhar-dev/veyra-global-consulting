import { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Copy, Check } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SiteImage } from '../components/Media';
import { PersonAvatar } from '../components/PersonAvatar';
import { NewsletterForm } from '../components/NewsletterForm';
import { PostCard } from '../components/Cards';
import { posts, team } from '../data/content';
import { usePageMeta } from '../hooks/usePageMeta';
import { articleSchema, breadcrumbSchema, schemaGraph } from '../lib/seo';

const formatDate = (date) =>
  new Date(date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

export default function JournalPost() {
  const { slug } = useParams();
  const post = posts.find((item) => item.slug === slug);
  const [copied, setCopied] = useState(false);

  usePageMeta({
    title: post ? post.title : 'Article not found',
    description: post?.excerpt,
    type: 'article',
    publishedTime: post?.date,
    jsonLd: post
      ? schemaGraph(
          articleSchema({
            title: post.title,
            description: post.excerpt,
            path: `/journal/${post.slug}`,
            image: `/images/post-${post.slug}-960.webp`,
            datePublished: post.date,
            author: post.author,
          }),
          breadcrumbSchema([
            { label: 'Home', path: '/' },
            { label: 'Journal', path: '/journal' },
            { label: post.title, path: `/journal/${post.slug}` },
          ]),
        )
      : undefined,
  });

  if (!post) return <Navigate to="/404" replace />;

  const author = team.find((person) => person.name === post.author);
  const related = posts.filter((item) => item.slug !== post.slug && item.category === post.category).slice(0, 2);
  const fallbackRelated = posts.filter((item) => item.slug !== post.slug).slice(0, 2);
  const relatedPosts = related.length ? related : fallbackRelated;

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <article className="journal-post">
        <header className="journal-post-header">
          <div className="container">
            <Breadcrumbs items={[{ label: 'Journal', path: '/journal' }, { label: post.category }]} />
            <Reveal className="journal-post-heading">
              <div className="journal-post-meta">
                <span className="tag">{post.category}</span>
                <span>{formatDate(post.date)}</span>
                <span>{post.readTime}</span>
              </div>
              <h1>{post.title}</h1>
              <p>{post.excerpt}</p>
              <div className="journal-post-byline">
                <PersonAvatar person={author} />
                <div><strong>{post.author}</strong><span>{post.role}</span></div>
                <button type="button" className="journal-copy" onClick={copyLink}>
                  {copied ? <Check size={14} /> : <Copy size={14} />} {copied ? 'Link copied' : 'Copy link'}
                </button>
              </div>
            </Reveal>
            <Reveal delay={100} className="journal-post-art">
              <SiteImage
                id={`post-${post.slug}`}
                sizes="(max-width: 720px) 100vw, 90vw"
                priority
              />
            </Reveal>
          </div>
        </header>

        <div className="container journal-post-body">
          {post.content.map((block, index) => {
            if (block.type === 'h2') return <h2 key={index}>{block.text}</h2>;
            if (block.type === 'quote') return <blockquote key={index}>“{block.text}”</blockquote>;
            if (block.type === 'list') {
              return (
                <ul key={index}>
                  {block.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              );
            }
            return <p key={index}>{block.text}</p>;
          })}

          <div className="journal-post-footer">
            <Link to="/journal" className="text-link"><ArrowLeft size={15} /> Back to the journal</Link>
            <button type="button" className="text-link" onClick={copyLink}>
              {copied ? <Check size={15} /> : <Copy size={15} />} {copied ? 'Copied' : 'Share this idea'}
            </button>
          </div>

          <div className="journal-author-card">
            <PersonAvatar person={author} size="lg" />
            <div>
              <p className="eyebrow">Written by</p>
              <h3>{post.author}</h3>
              <p>{author?.bio || post.role}</p>
              <Link to="/team" className="text-link">Meet the team <ArrowUpRight size={14} /></Link>
            </div>
          </div>
        </div>
      </article>

      <section className="section section-rule">
        <div className="container">
          <div className="related-heading">
            <p className="eyebrow">Keep reading</p>
            <h2>Related ideas.</h2>
          </div>
          <div className="posts-grid posts-grid-two">
            {relatedPosts.map((item, index) => (
              <Reveal key={item.slug} delay={index * 60}>
                <PostCard post={item} />
              </Reveal>
            ))}
          </div>
          <div className="journal-post-newsletter">
            <div>
              <p className="eyebrow">Field notes</p>
              <h2>Get the next one.</h2>
            </div>
            <NewsletterForm />
          </div>
        </div>
      </section>
    </>
  );
}
