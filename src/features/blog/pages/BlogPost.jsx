
import React from "react";
import { motion } from "framer-motion";
import { useParams, Link, Navigate } from "react-router-dom";
import { blogPosts } from "../data/blogData";
import Canonical from "../../../components/Canonical";

const SITE_URL = "https://www.happywaytravels.com";

const BlogPost = () => {

  // ================= FIND BLOG BY SLUG OR ID =================

  const { slug } = useParams();

  const post = blogPosts.find(
    (p) => p.slug === slug || String(p.id) === slug
  );

  // ================= BLOG NOT FOUND =================

  if (!post) {
    return (
      <div className="text-center py-20">

        <Canonical
          title="Blog Post Not Found"
          noindex={true}
        />

        <h2 className="text-2xl font-semibold">
          Blog post not found.
        </h2>

        <Link
          to="/blog"
          className="text-blue-600 underline mt-4 block"
        >
          Back to Blog
        </Link>

      </div>
    );
  }

  // ================= SEO FRIENDLY URL =================

  const correctSlug = post.slug || String(post.id);

  // Redirect old numeric URLs to new slug URLs
  if (slug !== correctSlug) {
    return (
      <Navigate
        to={`/blog/${correctSlug}`}
        replace
      />
    );
  }

  const canonicalPath = `/blog/${correctSlug}`;

  // ================= RELATED POSTS =================

  const relatedPosts = blogPosts
    .filter((p) => p.id !== post.id)
    .slice(0, 3);

  // ================= BLOG STRUCTURED DATA =================

  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",

    "@id": `${SITE_URL}${canonicalPath}#article`,

    headline: post.title,

    description: post.seoDescription || post.excerpt,

    image: new URL(post.image, SITE_URL).href,

    ...(post.date && {
      datePublished: post.date,
    }),

    ...(post.dateModified && {
      dateModified: post.dateModified,
    }),

    author: {
      "@type": "Organization",
      name: post.author || "Happy Way Travels",
      url: SITE_URL,
    },

    publisher: {
      "@type": "Organization",
      name: "Happy Way Travels",
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/assets/logo.png`,
      },
    },

    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}${canonicalPath}`,
    },

    inLanguage: "en",

    articleSection: post.category || "Sri Lanka Travel Guide",
  };

  return (
    <div className="font-poppins text-[var(--color-darkGray)]">

      {/* ================= PAGE SEO ================= */}

      <Canonical
        path={canonicalPath}
        title={post.seoTitle || post.title}
        description={post.seoDescription || post.excerpt}
        image={post.image}
        type="article"
      />

      {/* ================= STRUCTURED DATA ================= */}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(blogSchema).replace(
            /</g,
            "\\u003c"
          ),
        }}
      />

      {/* ================= PARALLAX HERO ================= */}

      <div
        className="relative h-screen bg-fixed bg-cover bg-center flex items-center justify-center"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.6)), url("${post.image}")`,
        }}
      >
        <div className="text-center text-white px-6 md:px-12">

          <h1 className="text-5xl md:text-7xl font-playfair font-bold mt-4 leading-tight">
            {post.title}
          </h1>

          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="#content"
            className="mt-8 inline-block bg-[#105050] text-white px-8 py-4 rounded-xl font-semibold shadow-lg hover:bg-[#0e3c3c] transition-colors duration-300"
          >
            Explore More
          </motion.a>

        </div>
      </div>

      {/* ================= MAIN CONTENT ================= */}

      <section
        className="py-16 px-6 md:px-16 max-w-6xl mx-auto"
        id="content"
      >

        {/* Intro */}

        <p className="text-lg md:text-xl mb-16 leading-relaxed text-[var(--color-darkGray)]">
          {post.excerpt}
        </p>

        {/* Dynamically Render Sections */}

        <div className="space-y-24">

          {post.content.map((section, idx) => (

            <div
              key={idx}
              className={`md:flex md:items-center md:gap-12 ${
                idx % 2 !== 0 ? "md:flex-row-reverse" : ""
              }`}
            >

              <div className="md:w-1/2 mb-6 md:mb-0">

                <img
                  src={section.image || post.image}
                  alt={section.imageAlt || section.title}
                  loading="lazy"
                  decoding="async"
                  className="rounded-xl shadow-lg object-cover w-full h-80 md:h-[400px] hover:scale-105 transition-transform duration-500"
                />

              </div>

              <div className="md:w-1/2">

                <h2 className="text-3xl md:text-4xl font-semibold text-[var(--color-primary)] mb-4">
                  {section.title}
                </h2>

                <p className="text-lg md:text-xl leading-relaxed mb-4">
                  {section.description}
                </p>

                {section.highlights &&
                  section.highlights.length > 0 && (

                  <ul className="list-disc list-inside space-y-2 text-lg md:text-xl">

                    {section.highlights.map((hl, i) => (
                      <li key={i}>{hl}</li>
                    ))}

                  </ul>

                )}

              </div>

            </div>

          ))}

          {/* Conclusion */}

          {post.conclusion && (

            <p className="text-lg md:text-xl mt-16 font-semibold">
              {post.conclusion}
            </p>

          )}

        </div>

        {/* ================= RELATED POSTS ================= */}

        {relatedPosts.length > 0 && (

          <div className="mt-32">

            <h2 className="text-4xl md:text-5xl font-playfair font-bold text-[var(--color-primary)] mb-8 text-center">
              You Might Also Like
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

              {relatedPosts.map((rp) => (

                <Link
                  to={`/blog/${rp.slug || rp.id}`}
                  key={rp.id}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition relative"
                >

                  <div className="overflow-hidden rounded-t-xl">

                    <img
                      src={rp.image}
                      alt={rp.imageAlt || rp.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                    />

                  </div>

                  <div className="p-6 bg-white">

                    <h3 className="text-xl md:text-2xl font-semibold mb-2 group-hover:text-[var(--color-accent)] transition">
                      {rp.title}
                    </h3>

                    <p className="text-gray-600 text-sm md:text-base">
                      {rp.excerpt}
                    </p>

                  </div>

                </Link>

              ))}

            </div>

          </div>

        )}

        {/* ================= BACK BUTTON ================= */}

        <div className="mt-20 text-center">

          <Link
            to="/blog"
            className="text-[var(--color-accent)] hover:text-[var(--color-primary)] font-semibold text-lg"
          >
            ← Back to Blog
          </Link>

        </div>

      </section>

    </div>
  );
};

export default BlogPost;
