import React from 'react';
import { ArrowUpRight, Layers, Globe } from 'lucide-react';
import { PHAZEIT_PRODUCTS } from '../lib/productsData';

const OurProducts = () => {
  return (
    <section
      id="our-products"
      aria-labelledby="our-products-heading"
      itemScope
      itemType="https://schema.org/ItemList"
      className="py-24 md:py-28 relative px-6 max-w-6xl mx-auto"
    >
      <meta itemProp="name" content="Phazeit Products" />
      <meta itemProp="itemListOrder" content="https://schema.org/ItemListOrderAscending" />
      <meta itemProp="numberOfItems" content={String(PHAZEIT_PRODUCTS.length)} />

      {/* Subtle ambient background glow */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[360px] bg-purple-900/10 rounded-full blur-[140px] pointer-events-none"
      />

      {/* Section Header */}
      <div className="text-center mb-16 relative z-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.07] text-gray-500 text-xs font-mono uppercase tracking-[0.15em] mb-7">
          <Layers size={12} className="text-purple-400" aria-hidden="true" />
          Our Ecosystem
        </div>
        <h2
          id="our-products-heading"
          className="text-4xl md:text-5xl font-serif font-medium text-white mb-5 tracking-tight"
        >
          Our{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-fuchsia-400 italic">
            Products.
          </span>
        </h2>
        <p className="text-base text-gray-500 max-w-2xl mx-auto font-sans leading-relaxed">
          Explore the platforms built under Phazeit — engineered to streamline how teams build, collaborate, and ship.
        </p>
      </div>

      {/* Linearly Stacked Product Rows */}
      <ol className="space-y-6 relative z-10 list-none p-0 m-0">
        {PHAZEIT_PRODUCTS.map((product, idx) => (
          <li
            key={product.id}
            itemProp="itemListElement"
            itemScope
            itemType="https://schema.org/ListItem"
          >
            <meta itemProp="position" content={String(idx + 1)} />

            <article
              id={product.id}
              itemProp="item"
              itemScope
              itemType="https://schema.org/SoftwareApplication"
              className="group relative rounded-2xl border border-white/[0.07] bg-white/[0.015] hover:border-purple-500/30 hover:bg-white/[0.025] transition-all duration-500 overflow-hidden hover:shadow-[0_20px_60px_rgba(168,85,247,0.08)]"
            >
              <meta itemProp="applicationCategory" content={product.category} />
              <meta itemProp="operatingSystem" content="Web" />

              {/* Subtle purple ambient glow on hover */}
              <div
                aria-hidden="true"
                className="absolute -top-24 -right-24 w-[320px] h-[320px] bg-purple-600/0 group-hover:bg-purple-600/[0.07] rounded-full blur-[90px] transition-colors duration-700 pointer-events-none"
              />

              <div className="grid grid-cols-1 md:grid-cols-12 items-stretch relative z-10">
                {/* Product Image Panel */}
                <a
                  href={product.url}
                  target="_blank"
                  rel="noopener"
                  aria-label={`Open ${product.name} at ${product.displayUrl}`}
                  className="md:col-span-5 relative flex items-center justify-center min-h-[220px] md:min-h-[270px] p-10 md:p-12 bg-black/50 border-b md:border-b-0 md:border-r border-white/[0.06] overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500/60"
                >
                  {/* Soft radial vignette so white/color transparent logos stand out cleanly */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(168,85,247,0.08)_0%,rgba(0,0,0,0)_70%)] opacity-70 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  />

                  {/* Index badge */}
                  <span
                    aria-hidden="true"
                    className="absolute top-4 left-5 font-mono text-xs tracking-[0.2em] text-gray-600 group-hover:text-purple-400/80 transition-colors"
                  >
                    {product.index}
                  </span>

                  <img
                    src={product.image}
                    alt={product.imageAlt}
                    itemProp="image"
                    loading="lazy"
                    decoding="async"
                    className={`relative z-10 object-contain transition-transform duration-500 group-hover:scale-[1.04] ${product.imageClass || 'max-h-24 w-auto max-w-[240px]'}`}
                  />
                </a>

                {/* Product Details Panel */}
                <div className="md:col-span-7 p-7 sm:p-8 md:p-10 flex flex-col justify-center">
                  {/* Top metadata row */}
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                    <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.15em] text-purple-400/80">
                      <span
                        aria-hidden="true"
                        className="w-1.5 h-1.5 rounded-full bg-purple-500 shadow-[0_0_6px_rgba(168,85,247,0.8)]"
                      />
                      {product.category}
                    </span>

                    <a
                      href={product.url}
                      target="_blank"
                      rel="noopener"
                      className="inline-flex items-center gap-1.5 text-xs font-mono text-gray-500 hover:text-purple-300 transition-colors"
                    >
                      <Globe size={12} aria-hidden="true" />
                      {product.displayUrl}
                    </a>
                  </div>

                  {/* Title & Tagline */}
                  <h3 className="text-2xl sm:text-3xl font-serif font-medium text-white tracking-tight mb-2">
                    <a
                      href={product.url}
                      target="_blank"
                      rel="noopener"
                      itemProp="url"
                      className="hover:text-purple-300 transition-colors duration-200 focus:outline-none focus-visible:underline"
                    >
                      <span itemProp="name">{product.name}</span>
                    </a>
                  </h3>

                  <p
                    itemProp="abstract"
                    className="text-sm sm:text-base font-medium font-sans text-gray-300 mb-4 leading-snug"
                  >
                    {product.tagline}
                  </p>

                  {/* Description */}
                  <p
                    itemProp="description"
                    className="text-sm text-gray-500 group-hover:text-gray-400 font-sans leading-relaxed mb-6 transition-colors duration-300"
                  >
                    {product.description}
                  </p>

                  {/* Feature pills + CTA */}
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 pt-5 border-t border-white/[0.06]">
                    <ul className="flex flex-wrap gap-2 list-none p-0 m-0" aria-label={`${product.name} highlights`}>
                      {product.highlights.map((item) => (
                        <li
                          key={item}
                          className="text-xs font-sans text-gray-400 bg-white/[0.03] border border-white/[0.06] rounded-full px-3 py-1"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>

                    <a
                      href={product.url}
                      target="_blank"
                      rel="noopener"
                      className="w-full sm:w-auto shrink-0 inline-flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-500 active:scale-[0.98] text-white text-sm font-sans font-medium px-5 py-2.5 rounded-full transition-all duration-200 shadow-lg shadow-purple-900/30 hover:shadow-purple-900/50 cursor-pointer"
                    >
                      {product.ctaLabel}
                      <ArrowUpRight
                        size={15}
                        aria-hidden="true"
                        className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </a>
                  </div>

                  {/* Hidden publisher relation for microdata */}
                  <span
                    itemProp="publisher"
                    itemScope
                    itemType="https://schema.org/Organization"
                    className="hidden"
                  >
                    <meta itemProp="name" content="Phazeit" />
                    <link itemProp="url" href="https://phazeit.com/" />
                  </span>
                </div>
              </div>
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
};

export default OurProducts;
