import { Fragment } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowUpRight } from 'lucide-react';
import SiteNav from '@/components/SiteNav';
import SiteFooter from '@/components/SiteFooter';
import PageHero from '@/components/PageHero';
import { POSTS, postBySlug, fmtDate } from '@/lib/blog';
import { SITE_URL } from '@/lib/site';
import { JsonLd, breadcrumbLd, faqLd, pageMeta } from '@/lib/seo';

export const dynamicParams = false;
export function generateStaticParams() { return POSTS.map((p) => ({ slug: p.slug })); }

export async function generateMetadata({ params }) {
  const p = postBySlug((await params).slug);
  if (!p) return {};
  const m = pageMeta({ title: `${p.title} | Bait Systematics`, description: p.description, path: `/blog/${p.slug}` });
  return { ...m, openGraph: { ...m.openGraph, type: 'article', publishedTime: p.date } };
}

// Turns "[label](/path)" inside text into links.
function Rich({ text }) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g);
  return parts.map((s, i) => {
    const m = s.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    return m ? <Link key={i} href={m[2]}>{m[1]}</Link> : <Fragment key={i}>{s}</Fragment>;
  });
}

export default async function BlogPost({ params }) {
  const p = postBySlug((await params).slug);
  if (!p) notFound();
  const url = `${SITE_URL}/blog/${p.slug}`;
  const more = POSTS.filter((x) => x.slug !== p.slug).slice(0, 3);
  return (
    <div className="sf">
      <JsonLd items={[
        breadcrumbLd([['Home', '/'], ['Blog', '/blog'], [p.title, `/blog/${p.slug}`]]),
        { '@type': 'BlogPosting', headline: p.title, description: p.description, url, mainEntityOfPage: url, datePublished: p.date, dateModified: p.date, image: `${SITE_URL}/images/og-image.png`, author: { '@type': 'Organization', name: 'Bait Systematics', url: SITE_URL }, publisher: { '@id': `${SITE_URL}/#org` }, inLanguage: 'en' },
        faqLd(p.faqs),
      ]} />
      <SiteNav active="/blog" />
      <main>
        <PageHero id="post-title" eyebrow={`Blog · ${p.tag}`} title={p.title} lede={p.lede}
          chips={[fmtDate(p.date), `${p.read} min read`]} />
        <section className="sf-sv" aria-labelledby="post-title">
          <article className="sf-blog-article">
            {p.body.map(([kind, v], i) => kind === 'h2' ? <h2 key={i}>{v}</h2>
              : kind === 'ul' ? <ul key={i}>{v.map((li) => <li key={li}><Rich text={li} /></li>)}</ul>
              : <p key={i}><Rich text={v} /></p>)}
            <h2>Frequently asked questions</h2>
            <div className="sf-sv-faq">
              {p.faqs.map((f, n) => <details key={f.q} open={n === 0}><summary>{f.q}</summary><p>{f.a}</p></details>)}
            </div>
            <div className="sf-blog-links">
              <span className="sf-featured-services-eyebrow">RELATED</span>
              <ul className="sf-sv-chips">{p.links.map(([href, label]) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul>
            </div>
          </article>
        </section>
        <section className="sf-sv sf-sv-alt" aria-labelledby="more-posts">
          <div className="sf-sv-wrap">
            <span className="sf-featured-services-eyebrow">KEEP READING</span>
            <h2 id="more-posts">More from the blog.</h2>
            <ul className="sf-blog-list">
              {more.map((x) => (
                <li key={x.slug}><Link href={`/blog/${x.slug}`}>
                  <span className="sf-blog-meta">{x.tag} · {x.read} min read</span>
                  <strong>{x.title}</strong>
                  <ArrowUpRight size={22} aria-hidden="true" />
                </Link></li>
              ))}
            </ul>
            <div className="sf-sv-cta">
              <h2>Need a fixed quote for <em>your project?</em></h2>
              <p>Tell us what you need. A founder replies the same day with a clear first step.</p>
              <div className="sf-pghero-actions">
                <Link className="sf-pghero-primary" href="/contact">Start a conversation<ArrowUpRight size={18} aria-hidden="true" /></Link>
                <a className="sf-pghero-ghost" href="https://wa.me/923110429799" target="_blank" rel="noopener noreferrer">WhatsApp us</a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
