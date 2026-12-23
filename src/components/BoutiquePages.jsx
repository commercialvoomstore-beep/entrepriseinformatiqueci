'use client';

import React from 'react';
import { ChevronRight, CheckCircle2, ShoppingCart, Tag, Star, Package, ArrowRight, MessageCircle } from 'lucide-react';
import { BOUTIQUE_PRODUCTS, BOUTIQUE_CATEGORIES, getProductsForCategory, getProductBySlug, getCategoryBySlug, getBoutiqueSeoData } from './boutiqueData.js';

import { getShopContent } from './boutiqueContent.js';

export { getBoutiqueSeoData };

const WHATSAPP = "https://wa.me/2250501667171";

function ShopText({ categorySlug }) {
  const content = getShopContent(categorySlug);
  if (!content) return null;

  return (
    <section className="border-t border-slate-200 py-12 sm:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <h2 className="text-2xl font-extrabold text-slate-900 mb-4">{content.heading}</h2>
        <p className="text-slate-600 leading-relaxed mb-8">{content.intro}</p>

        <h3 className="text-lg font-extrabold text-slate-900 mb-3">Tarifs</h3>
        <ul className="divide-y divide-slate-200 border-y border-slate-200 mb-10">
          {content.prices.map(item => (
            <li key={item.name} className="flex justify-between gap-4 py-2 text-sm">
              <span className="text-slate-700">{item.name}</span>
              <span className="font-bold text-slate-900 text-right shrink-0">{item.price}</span>
            </li>
          ))}
        </ul>

        <h3 className="text-lg font-extrabold text-slate-900 mb-3">Questions fréquentes</h3>
        {content.faq.map(item => (
          <div key={item.q} className="mb-5">
            <h4 className="font-bold text-slate-900 mb-1">{item.q}</h4>
            <p className="text-slate-600 text-sm leading-relaxed">{item.a}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function BoutiqueHub({ navigate }) {
  return (
    <>
      <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-red-900 text-white py-16 sm:py-20 -mt-36 sm:-mt-40 lg:-mt-44 pt-52 sm:pt-56 lg:pt-60 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(220,38,38,0.15),transparent_60%)]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
          <div className="max-w-3xl">
            <span className="inline-block bg-red-600/20 text-red-300 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-4 border border-red-500/30">Boutique en ligne</span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-4 leading-tight">Licences & Logiciels Professionnels</h1>
            <p className="text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed">Achetez vos licences Microsoft, Autodesk, Fortinet et logiciels de caisse à Abidjan. Prix compétitifs, activation immédiate, support inclus.</p>
          </div>
        </div>
      </section>

      <div className="sticky top-[88px] sm:top-[96px] lg:top-[104px] z-30 bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex gap-2 py-3 overflow-x-auto scrollbar-hide">
            {BOUTIQUE_CATEGORIES.map(cat => (
              <button
                key={cat.slug}
                onClick={() => navigate(`/boutique-informatique/${cat.slug}`)}
                className="whitespace-nowrap px-4 py-2 rounded-full text-sm font-semibold bg-slate-100 text-slate-700 hover:bg-red-600 hover:text-white transition-all duration-200 shrink-0"
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        {BOUTIQUE_CATEGORIES.map(cat => {
          const products = getProductsForCategory(cat.slug);
          return (
            <section key={cat.slug} id={cat.slug} className="mb-16">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">{cat.name}</h2>
                  <p className="text-slate-500 text-sm mt-1">{cat.description}</p>
                </div>
                <button onClick={() => navigate(`/boutique-informatique/${cat.slug}`)} className="hidden sm:inline-flex items-center text-red-600 font-bold text-sm hover:text-red-700 transition-colors">
                  Voir tout <ArrowRight className="w-4 h-4 ml-1" />
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
                {products.slice(0, 4).map(product => (
                  <div
                    key={product.slug}
                    onClick={() => navigate(`/boutique-informatique/${cat.slug}/${product.slug}`)}
                    className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 hover:border-red-200 cursor-pointer group flex flex-col"
                  >
                    <div className="relative bg-slate-50 p-4 flex items-center justify-center aspect-square">
                      {product.badge && (
                        <span className={`absolute top-2 left-2 ${product.badgeColor} text-white text-[10px] sm:text-xs font-bold px-2 py-0.5 rounded-full z-10`}>{product.badge}</span>
                      )}
                      <img src={product.image} alt={product.name} className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                    </div>
                    <div className="p-3 sm:p-4 flex flex-col flex-1">
                      <h3 className="text-xs sm:text-sm font-bold text-slate-900 line-clamp-2 mb-2 group-hover:text-red-600 transition-colors">{product.name}</h3>
                      <div className="mt-auto">
                        <div className="flex items-baseline gap-1">
                          <span className="text-lg sm:text-xl font-extrabold text-red-600">{product.price}</span>
                          <span className="text-xs text-slate-500 font-medium">F CFA {product.period}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {products.length > 4 && (
                <div className="mt-4 text-center sm:hidden">
                  <button onClick={() => navigate(`/boutique-informatique/${cat.slug}`)} className="text-red-600 font-bold text-sm">
                    Voir les {products.length} produits <ArrowRight className="w-4 h-4 inline ml-1" />
                  </button>
                </div>
              )}
            </section>
          );
        })}
      </div>

      <ShopText />

      <section className="bg-red-50 border-t border-red-100 py-12 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4">Besoin d'un devis personnalisé ?</h2>
          <p className="text-slate-600 mb-6 max-w-xl mx-auto">Volume, licence entreprise, configuration spécifique — notre équipe vous accompagne pour trouver la solution idéale au meilleur prix.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href={`${WHATSAPP}?text=Bonjour, je souhaite un devis pour des licences logicielles.`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center font-bold rounded-full transition-all duration-300 px-6 py-3 text-sm min-h-[44px] bg-emerald-600 text-white hover:bg-emerald-700 shadow-lg">
              <MessageCircle className="w-5 h-5 mr-2" /> Demander un devis
            </a>
            <button onClick={() => navigate('/contact')} className="inline-flex items-center justify-center font-bold rounded-full transition-all duration-300 px-6 py-3 text-sm min-h-[44px] border-2 border-slate-200 text-slate-900 hover:border-slate-900 hover:bg-slate-50">
              Nous contacter
            </button>
          </div>
        </div>
      </section>
    </>
  );
}

function BoutiqueCategory({ categorySlug, navigate }) {
  const category = getCategoryBySlug(categorySlug);
  if (!category) return null;
  const products = getProductsForCategory(categorySlug);

  return (
    <>
      <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-red-900 text-white py-14 sm:py-16 -mt-36 sm:-mt-40 lg:-mt-44 pt-52 sm:pt-56 lg:pt-60 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(220,38,38,0.15),transparent_60%)]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
          <nav className="flex items-center text-sm text-slate-400 mb-4 font-medium">
            <button onClick={() => navigate('/boutique-informatique')} className="hover:text-white transition-colors">Boutique</button>
            <ChevronRight className="w-4 h-4 mx-2 shrink-0" />
            <span className="text-white font-semibold">{category.name}</span>
          </nav>
          <h1 className="text-3xl sm:text-4xl font-extrabold mb-3 leading-tight">{category.name}</h1>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl">{category.description}</p>
          <p className="text-slate-400 text-sm mt-3">{products.length} produit{products.length > 1 ? 's' : ''} disponible{products.length > 1 ? 's' : ''}</p>
        </div>
      </section>

      <div className="sticky top-[88px] sm:top-[96px] lg:top-[104px] z-30 bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex gap-2 py-3 overflow-x-auto scrollbar-hide">
            {BOUTIQUE_CATEGORIES.map(cat => (
              <button
                key={cat.slug}
                onClick={() => navigate(`/boutique-informatique/${cat.slug}`)}
                className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-semibold shrink-0 transition-all duration-200 ${cat.slug === categorySlug ? 'bg-red-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-red-600 hover:text-white'}`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {products.map(product => (
            <div
              key={product.slug}
              onClick={() => navigate(`/boutique-informatique/${categorySlug}/${product.slug}`)}
              className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 hover:border-red-200 cursor-pointer group flex flex-col"
            >
              <div className="relative bg-slate-50 p-4 flex items-center justify-center aspect-square">
                {product.badge && (
                  <span className={`absolute top-2 left-2 ${product.badgeColor} text-white text-[10px] sm:text-xs font-bold px-2 py-0.5 rounded-full z-10`}>{product.badge}</span>
                )}
                <img src={product.image} alt={product.name} className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-500" loading="lazy" />
              </div>
              <div className="p-3 sm:p-4 flex flex-col flex-1">
                <h3 className="text-xs sm:text-sm font-bold text-slate-900 line-clamp-2 mb-2 group-hover:text-red-600 transition-colors">{product.name}</h3>
                <p className="text-slate-500 text-xs line-clamp-2 mb-3 hidden sm:block">{product.description}</p>
                <div className="mt-auto">
                  <div className="flex items-baseline gap-1">
                    <span className="text-lg sm:text-xl font-extrabold text-red-600">{product.price}</span>
                    <span className="text-xs text-slate-500 font-medium">F CFA {product.period}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <ShopText categorySlug={categorySlug} />

      <section className="bg-red-50 border-t border-red-100 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mb-4">Besoin d'aide pour choisir ?</h2>
          <p className="text-slate-600 mb-6">Nos experts vous conseillent gratuitement sur la licence adaptée à votre besoin.</p>
          <a href={`${WHATSAPP}?text=Bonjour, j'ai besoin de conseils pour choisir une licence ${category.name}.`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center font-bold rounded-full transition-all duration-300 px-6 py-3 text-sm min-h-[44px] bg-emerald-600 text-white hover:bg-emerald-700 shadow-lg">
            <MessageCircle className="w-5 h-5 mr-2" /> Demander conseil
          </a>
        </div>
      </section>
    </>
  );
}

function BoutiqueProduct({ categorySlug, productSlug, navigate }) {
  const product = getProductBySlug(productSlug);
  const category = getCategoryBySlug(categorySlug);
  if (!product || !category) return null;

  const relatedProducts = getProductsForCategory(categorySlug).filter(p => p.slug !== productSlug).slice(0, 4);

  return (
    <>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <nav className="flex items-center text-sm text-slate-500 font-medium flex-wrap">
          <button onClick={() => navigate('/boutique-informatique')} className="hover:text-red-600 transition-colors">Boutique</button>
          <ChevronRight className="w-4 h-4 mx-1.5 shrink-0" />
          <button onClick={() => navigate(`/boutique-informatique/${categorySlug}`)} className="hover:text-red-600 transition-colors">{category.name}</button>
          <ChevronRight className="w-4 h-4 mx-1.5 shrink-0" />
          <span className="text-slate-900 font-semibold truncate max-w-[200px]">{product.name}</span>
        </nav>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-12 sm:pb-16">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          <div className="bg-slate-50 rounded-3xl p-6 sm:p-10 flex items-center justify-center border border-slate-200 aspect-square lg:aspect-auto lg:min-h-[500px]">
            {product.badge && (
              <span className={`absolute top-4 left-4 ${product.badgeColor} text-white text-xs font-bold px-3 py-1 rounded-full z-10`}>{product.badge}</span>
            )}
            <img src={product.image} alt={product.name} className="max-h-80 sm:max-h-96 max-w-full object-contain" />
          </div>

          <div className="flex flex-col">
            <div className="mb-2">
              <span className="text-red-600 font-bold text-sm uppercase tracking-wider">{category.name}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 mb-4 leading-tight">{product.name}</h1>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-6">{product.description}</p>

            <div className="bg-red-50 rounded-2xl p-5 sm:p-6 border border-red-100 mb-6">
              <div className="flex items-baseline gap-2 mb-1">
                <span className="text-3xl sm:text-4xl font-extrabold text-red-600">{product.price}</span>
                <span className="text-base text-slate-600 font-medium">F CFA {product.period}</span>
              </div>
              {product.period && product.period !== "HT" && (
                <p className="text-sm text-slate-500">{product.period === "/an" || product.period === "/3 ans" ? "Abonnement" : "Par utilisateur"}</p>
              )}
              {product.period === "HT" && <p className="text-sm text-slate-500">Hors taxes</p>}
            </div>

            <div className="space-y-3 mb-8">
              <a
                href={`${WHATSAPP}?text=Bonjour, je souhaite commander : ${encodeURIComponent(product.name)} (${product.price} F CFA)`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center font-bold rounded-full transition-all duration-300 px-6 py-4 text-base bg-red-600 text-white hover:bg-red-700 shadow-lg hover:shadow-red-600/40 transform hover:-translate-y-0.5"
              >
                <ShoppingCart className="w-5 h-5 mr-2" /> Commander maintenant
              </a>
              <a
                href={`${WHATSAPP}?text=Bonjour, j'ai une question sur : ${encodeURIComponent(product.name)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center font-bold rounded-full transition-all duration-300 px-6 py-4 text-base bg-emerald-600 text-white hover:bg-emerald-700 shadow-lg"
              >
                <MessageCircle className="w-5 h-5 mr-2" /> Poser une question
              </a>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6">
              <h3 className="text-base font-extrabold text-slate-900 mb-4 flex items-center"><Package className="w-5 h-5 mr-2 text-red-600" /> Caractéristiques</h3>
              <ul className="space-y-3">
                {product.features.map((feat, i) => (
                  <li key={i} className="flex items-start text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-red-600 mr-3 mt-0.5 shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex items-center gap-6 text-sm text-slate-500">
              <div className="flex items-center gap-2"><Tag className="w-4 h-4 text-red-600" /> Licence officielle</div>
              <div className="flex items-center gap-2"><Star className="w-4 h-4 text-red-600" /> Activation garantie</div>
            </div>
          </div>
        </div>
      </div>

      {relatedProducts.length > 0 && (
        <section className="bg-slate-50 border-t border-slate-200 py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mb-6">Produits similaires</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
              {relatedProducts.map(p => (
                <div
                  key={p.slug}
                  onClick={() => navigate(`/boutique-informatique/${categorySlug}/${p.slug}`)}
                  className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 hover:border-red-200 cursor-pointer group flex flex-col"
                >
                  <div className="relative bg-slate-50 p-4 flex items-center justify-center aspect-square">
                    {p.badge && (
                      <span className={`absolute top-2 left-2 ${p.badgeColor} text-white text-[10px] sm:text-xs font-bold px-2 py-0.5 rounded-full z-10`}>{p.badge}</span>
                    )}
                    <img src={p.image} alt={p.name} className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                  </div>
                  <div className="p-3 sm:p-4 flex flex-col flex-1">
                    <h3 className="text-xs sm:text-sm font-bold text-slate-900 line-clamp-2 mb-2 group-hover:text-red-600 transition-colors">{p.name}</h3>
                    <div className="mt-auto flex items-baseline gap-1">
                      <span className="text-lg font-extrabold text-red-600">{p.price}</span>
                      <span className="text-xs text-slate-500 font-medium">F CFA</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

export function renderBoutiquePage(pathName, navigate) {
  if (pathName === "/boutique-informatique") {
    return <BoutiqueHub navigate={navigate} />;
  }

  const parts = pathName.replace("/boutique-informatique/", "").split("/");
  const categorySlug = parts[0];
  const productSlug = parts[1];

  if (productSlug) {
    return <BoutiqueProduct categorySlug={categorySlug} productSlug={productSlug} navigate={navigate} />;
  }

  if (categorySlug) {
    return <BoutiqueCategory categorySlug={categorySlug} navigate={navigate} />;
  }

  return null;
}
