import React, { useEffect, useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Helmet } from 'react-helmet-async';
import { blogPosts } from '../data/blogPosts';
import { Calendar, Clock, User, ArrowLeft, Share2, Facebook, Twitter, Linkedin, ChevronRight } from 'lucide-react';

export default function BlogPost() {
  const { id } = useParams<{ id: string }>();
  const post = blogPosts.find(p => p.id === id);
  const [readingProgress, setReadingProgress] = useState(0);

  useEffect(() => {
    const updateScroll = () => {
      const currentScrollY = window.scrollY;
      const scrollHeight = document.body.scrollHeight - window.innerHeight;
      if (scrollHeight) {
        setReadingProgress(Number((currentScrollY / scrollHeight).toFixed(2)) * 100);
      }
    };
    window.addEventListener('scroll', updateScroll, { passive: true });
    return () => window.removeEventListener('scroll', updateScroll);
  }, []);

  if (!post) {
    return <Navigate to="/blog" replace />;
  }

  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
  const siteUrl = typeof window !== 'undefined' ? window.location.origin : 'https://urfasiragecesi.com.tr';
  const siteName = "Urfa Sıra Gecesi";
  
  // Calculate word count for schema
  const wordCount = post.content.replace(/<[^>]*>?/gm, '').split(/\s+/).length;

  // JSON-LD Structured Data for Article
  const articleStructuredData = {
    "@context": "https://schema.org",
    "@type": "Article",
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": currentUrl
    },
    "headline": post.title,
    "image": [post.image],
    "datePublished": post.date,
    "dateModified": post.date,
    "author": [{
        "@type": "Person",
        "name": post.author,
        "url": `${siteUrl}/blog`
    }],
    "publisher": {
      "@type": "Organization",
      "name": siteName,
      "logo": {
        "@type": "ImageObject",
        "url": `${siteUrl}/logo.png` // Placeholder
      }
    },
    "description": post.metaDescription,
    "wordCount": wordCount,
    "inLanguage": "tr-TR"
  };

  // JSON-LD Structured Data for Breadcrumbs
  const breadcrumbStructuredData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Ana Sayfa",
        "item": siteUrl
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Blog",
        "item": `${siteUrl}/blog`
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": post.title,
        "item": currentUrl
      }
    ]
  };

  // Get related posts (excluding current one, max 3)
  const relatedPosts = blogPosts
    .filter(p => p.id !== post.id)
    .slice(0, 3);

  // Generate Table of Contents from content (simple regex for H2s)
  const headings = post.content.match(/<h2>(.*?)<\/h2>/g)?.map(h => {
    const text = h.replace(/<\/?h2>/g, '');
    const id = text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    return { text, id };
  }) || [];

  // Add IDs to H2s in content for TOC links
  let contentWithIds = post.content;
  headings.forEach(({ text, id }) => {
    contentWithIds = contentWithIds.replace(`<h2>${text}</h2>`, `<h2 id="${id}">${text}</h2>`);
  });

  const handleShare = (platform: string) => {
    let shareUrl = '';
    const text = encodeURIComponent(post.title);
    const url = encodeURIComponent(currentUrl);

    switch (platform) {
      case 'facebook':
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}`;
        break;
      case 'twitter':
        shareUrl = `https://twitter.com/intent/tweet?url=${url}&text=${text}`;
        break;
      case 'linkedin':
        shareUrl = `https://www.linkedin.com/shareArticle?mini=true&url=${url}&title=${text}`;
        break;
    }

    if (shareUrl) {
      window.open(shareUrl, '_blank', 'width=600,height=400');
    }
  };

  return (
    <article className="pt-32 pb-24 bg-urfa-light min-h-screen">
      <Helmet>
        <title>{post.title} | {siteName}</title>
        <meta name="description" content={post.metaDescription} />
        <meta name="keywords" content={post.keywords.join(', ')} />
        
        {/* Open Graph / Facebook */}
        <meta property="og:type" content="article" />
        <meta property="og:url" content={currentUrl} />
        <meta property="og:title" content={post.title} />
        <meta property="og:description" content={post.metaDescription} />
        <meta property="og:image" content={post.image} />
        <meta property="article:published_time" content={post.date} />
        <meta property="article:author" content={post.author} />

        {/* Twitter */}
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content={currentUrl} />
        <meta property="twitter:title" content={post.title} />
        <meta property="twitter:description" content={post.metaDescription} />
        <meta property="twitter:image" content={post.image} />

        {/* Canonical URL */}
        <link rel="canonical" href={currentUrl} />

        {/* Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify(articleStructuredData)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(breadcrumbStructuredData)}
        </script>
      </Helmet>

      {/* Reading Progress Bar */}
      <div 
        className="fixed top-0 left-0 h-1.5 bg-urfa-red z-[60] transition-all duration-150 ease-out"
        style={{ width: `${readingProgress}%` }}
        role="progressbar"
        aria-valuenow={readingProgress}
        aria-valuemin={0}
        aria-valuemax={100}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex items-center space-x-2 text-sm text-urfa-dark/60 font-medium">
            <li>
              <Link to="/" className="hover:text-urfa-red transition-colors">Ana Sayfa</Link>
            </li>
            <li><span className="mx-2">/</span></li>
            <li>
              <Link to="/blog" className="hover:text-urfa-red transition-colors">Blog</Link>
            </li>
            <li><span className="mx-2">/</span></li>
            <li className="text-urfa-dark truncate" aria-current="page">{post.title}</li>
          </ol>
        </nav>

        <Link to="/blog" className="inline-flex items-center gap-2 text-urfa-dark/60 hover:text-urfa-red transition-colors mb-8 font-medium group">
          <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
          Tüm Yazılara Dön
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <header>
            <div className="flex items-center gap-6 text-sm text-urfa-dark/60 mb-6 font-medium uppercase tracking-wider flex-wrap">
              <div className="flex items-center gap-2" title="Yayınlanma Tarihi">
                <Calendar size={16} className="text-urfa-gold" aria-hidden="true" />
                <time dateTime={post.date}>{post.displayDate}</time>
              </div>
              <div className="flex items-center gap-2" title="Okuma Süresi">
                <Clock size={16} className="text-urfa-gold" aria-hidden="true" />
                <span>{post.readTime}</span>
              </div>
              <div className="flex items-center gap-2" title="Yazar">
                <User size={16} className="text-urfa-gold" aria-hidden="true" />
                <span rel="author">{post.author}</span>
              </div>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-urfa-dark mb-8 leading-tight">
              {post.title}
            </h1>
          </header>

          <figure className="rounded-2xl overflow-hidden shadow-xl mb-12 kilim-border relative">
            <img 
              src={post.image} 
              alt={`${post.title} görseli`} 
              className="w-full h-[400px] md:h-[500px] object-cover"
              referrerPolicy="no-referrer"
              loading="eager"
              fetchPriority="high"
            />
            <figcaption className="sr-only">{post.title}</figcaption>
          </figure>

          <div className="flex flex-col lg:flex-row gap-12">
            {/* Social Share Sidebar (Desktop) / Top bar (Mobile) */}
            <aside className="lg:w-16 flex-shrink-0">
              <div className="sticky top-32 flex lg:flex-col gap-4 items-center p-4 bg-white rounded-full shadow-sm border border-urfa-border">
                <span className="text-xs font-medium text-urfa-dark/50 uppercase writing-vertical-rl lg:mb-2 hidden lg:block">Paylaş</span>
                <Share2 size={16} className="text-urfa-dark/50 lg:hidden" />
                <button onClick={() => handleShare('facebook')} aria-label="Facebook'ta Paylaş" className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors">
                  <Facebook size={18} />
                </button>
                <button onClick={() => handleShare('twitter')} aria-label="Twitter'da Paylaş" className="w-10 h-10 rounded-full bg-sky-50 text-sky-500 flex items-center justify-center hover:bg-sky-500 hover:text-white transition-colors">
                  <Twitter size={18} />
                </button>
                <button onClick={() => handleShare('linkedin')} aria-label="LinkedIn'de Paylaş" className="w-10 h-10 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center hover:bg-indigo-600 hover:text-white transition-colors">
                  <Linkedin size={18} />
                </button>
              </div>
            </aside>

            {/* Main Content */}
            <div className="flex-grow max-w-none">
              {/* Table of Contents */}
              {headings.length > 0 && (
                <nav className="bg-white p-6 rounded-2xl shadow-sm border border-urfa-border mb-8" aria-label="İçindekiler">
                  <h2 className="font-serif text-xl font-bold text-urfa-dark mb-4">İçindekiler</h2>
                  <ul className="space-y-2">
                    {headings.map((heading, index) => (
                      <li key={index}>
                        <a 
                          href={`#${heading.id}`} 
                          className="text-urfa-dark/70 hover:text-urfa-red transition-colors flex items-center gap-2 text-sm md:text-base"
                        >
                          <ChevronRight size={14} className="text-urfa-gold" />
                          {heading.text}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              )}

              <div 
                className="prose prose-lg md:prose-xl max-w-none
                  prose-headings:font-serif prose-headings:font-bold prose-headings:text-left
                  prose-h2:text-3xl md:prose-h2:text-4xl prose-h2:text-urfa-red prose-h2:mt-16 prose-h2:mb-8 prose-h2:border-b-2 prose-h2:border-urfa-gold/40 prose-h2:pb-4 prose-h2:scroll-mt-32
                  prose-p:text-urfa-dark/80 prose-p:font-light prose-p:leading-loose prose-p:mb-8 prose-p:text-justify
                  prose-a:text-urfa-red prose-a:no-underline hover:prose-a:underline
                  prose-strong:text-urfa-dark prose-strong:font-semibold
                  prose-ul:list-disc prose-ul:pl-6 prose-ul:mb-8 prose-li:text-urfa-dark/80 prose-li:font-light prose-li:mb-3"
                dangerouslySetInnerHTML={{ __html: contentWithIds }}
              />
            </div>
          </div>
          
          {/* Tags Section */}
          <footer className="mt-16 pt-8 border-t border-urfa-border">
            <div className="flex flex-wrap gap-2 items-center mb-12">
              <span className="text-sm font-bold text-urfa-dark uppercase tracking-wider mr-2">Etiketler:</span>
              {post.keywords.map((keyword, index) => (
                <Link key={index} to="/blog" className="bg-white border border-urfa-border text-urfa-dark/70 px-3 py-1 rounded-full text-sm hover:border-urfa-gold hover:text-urfa-dark transition-colors">
                  #{keyword}
                </Link>
              ))}
            </div>

            {/* Author Bio */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-urfa-border flex flex-col sm:flex-row items-center sm:items-start gap-6 mb-16">
              <div className="w-20 h-20 rounded-full bg-urfa-red/10 flex items-center justify-center text-urfa-red font-serif font-bold text-3xl shrink-0">
                {post.author.charAt(0)}
              </div>
              <div className="text-center sm:text-left">
                <h3 className="font-serif text-2xl font-bold text-urfa-dark mb-2">{post.author}</h3>
                <p className="text-urfa-dark/70 font-light leading-relaxed mb-4">
                  Şanlıurfa'nın köklü kültürü, sıra gecesi gelenekleri ve yöresel lezzetleri üzerine uzmanlaşmış içerik üreticisi. Amacımız bu eşsiz mirası gelecek nesillere aktarmaktır.
                </p>
                <Link to="/blog" className="text-urfa-red font-semibold hover:text-urfa-dark transition-colors text-sm uppercase tracking-wider">
                  Yazarın Tüm Yazıları →
                </Link>
              </div>
            </div>

            {/* Related Posts */}
            {relatedPosts.length > 0 && (
              <div className="border-t border-urfa-border pt-12">
                <h3 className="font-serif text-3xl font-bold text-urfa-dark mb-8 text-center">İlginizi Çekebilecek Diğer Yazılar</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {relatedPosts.map((relatedPost) => (
                    <Link key={relatedPost.id} to={`/blog/${relatedPost.id}`} className="group block">
                      <div className="rounded-xl overflow-hidden mb-4 h-48">
                        <img 
                          src={relatedPost.image} 
                          alt={relatedPost.title} 
                          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                          loading="lazy"
                        />
                      </div>
                      <h4 className="font-serif font-bold text-lg text-urfa-dark group-hover:text-urfa-red transition-colors line-clamp-2 mb-2">
                        {relatedPost.title}
                      </h4>
                      <p className="text-sm text-urfa-dark/60 font-light line-clamp-2">
                        {relatedPost.excerpt}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </footer>
        </motion.div>
      </div>
    </article>
  );
}
