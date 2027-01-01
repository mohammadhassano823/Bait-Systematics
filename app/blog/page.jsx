import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import SiteNav from '@/components/SiteNav';
import SiteFooter from '@/components/SiteFooter';
import PageHero from '@/components/PageHero';
import { POSTS, fmtDate } from '@/lib/blog';
import { SITE_URL } from '@/lib/site';
import { JsonLd, breadcrumbLd, pageMeta } from '@/lib/seo';

export const metadata = pageMeta({ title: 'Blog — Software, Websites & ERP Guides | Bait Systematics', description: 'Practical guides from Bait Systematics on website costs, ERP, pharmacy and business software, and choosing a software house in Pakistan and the UK.', path: '/blog' });

export default function BlogIndex() {
  return (
    <div className="sf">
      <JsonLd items={[breadcrumbLd([['Home', '/'], ['Blog', '/blog']]), { '@type': 'Blog', name: 'Bait Systematics Blog', url: `${SITE_URL}/blog`, publisher: { '@id': `${SITE_URL}/#org` }, blogPost: POSTS.map((p) => ({ '@type': 'BlogPosting', headline: p.title, url: `${SITE_URL}/blog/${p.slug}`, datePublished: p.date })) }]} />
      <SiteNav active="/blog" />
      <main>
        <PageHero id="blog-title" eyebrow="Bait Systematics · Blog" title={<>Guides that save you <em>time and money.</em></>}
          lede="Straight answers on website costs, ERP, business software and hiring the right team — written by the people who build it."
          primary={{ href: '/contact', label: 'Get a free consultation' }} secondary={{ href: '/services', label: 'Our services' }} />
        <section className="sf-sv" aria-label="Articles">
          <div className="sf-sv-wrap">
            <ul className="sf-blog-list">
              {POSTS.map((p) => (
                <li key={p.slug}>
                  <Link href={`/blog/${p.slug}`}>
                    <span className="sf-blog-meta">{p.tag} · {fmtDate(p.date)} · {p.read} min read</span>
                    <strong>{p.title}</strong>
                    <span className="sf-blog-desc">{p.description}</span>
                    <ArrowUpRight size={22} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
