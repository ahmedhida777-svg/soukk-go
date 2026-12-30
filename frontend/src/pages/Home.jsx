import { Link } from "react-router-dom";
import { useStore } from "../context/StoreContext.jsx";
import { categories, zones } from "../data/demo.js";
import ProductCard from "../components/ProductCard.jsx";

// Accueil style maquettes : hero vert, catégories en cercles,
// promotions, produits populaires, zones de livraison.
export default function Home() {
  const { products } = useStore();
  const promos = products.filter((p) => p.oldPrice);
  const popular = [...products].sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0)).slice(0, 8);

  return (
    <main className="max-w-6xl mx-auto px-4 py-5 md:py-8 space-y-10">
      <section
        className="relative overflow-hidden rounded-[2rem] p-6 md:p-10 text-cream bg-cover bg-center"
        style={{ backgroundImage: "url('/images/hero.jpg')" }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#0d2e20]/90 via-[#174B35]/60 to-[#174B35]/25" />
        <div className="relative z-10 max-w-lg">
          <span className="bg-leaf text-forest text-xs font-extrabold px-3 py-1 rounded-full">
            100% Frais · Marrakech
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold mt-4 leading-tight">
            Farm Fresh<br />Your Daily Market, Delivered.
          </h1>
          <p className="mt-3 text-cream/85">
            Fruits, légumes et épicerie frais du souk, livrés chez vous —
            paiement en espèces à la livraison.
          </p>
          <Link to="/catalogue"
            className="inline-block mt-6 bg-leaf text-forest font-extrabold px-6 py-3 rounded-full hover:scale-[1.03] transition">
            Shop Now →
          </Link>
        </div>
      </section>

      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-extrabold">Nos 8 rayons</h2>
          <Link to="/catalogue" className="text-sm font-bold text-forest">Tout voir →</Link>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
          {categories.map((c) => (
            <Link key={c.id} to={`/catalogue?rayon=${c.slug}`}
              className="flex flex-col items-center gap-2 shrink-0 group">
              <span className={`w-16 h-16 md:w-20 md:h-20 rounded-full ${c.color} border border-stone-100 flex items-center justify-center text-3xl md:text-4xl group-hover:scale-105 transition`}>
                {c.icon}
              </span>
              <span className="text-xs md:text-sm font-bold text-center max-w-[5rem]">{c.name}</span>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-extrabold mb-4">🔥 Promotions du jour</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {promos.slice(0, 8).map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-extrabold">Popular Products</h2>
          <Link to="/catalogue" className="text-sm font-bold text-forest">See All →</Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {popular.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      <section className="bg-white rounded-[2rem] border border-stone-100 p-6 md:p-8">
        <h2 className="text-xl font-extrabold">🚚 Livraison à Marrakech</h2>
        <p className="text-stone-600 mt-1">
          Créneaux Express, Matin, Après-midi et Soirée · Paiement en espèces à la livraison ·
          Code promo <b className="text-forest">SOUKK10</b> = -10%
        </p>
        <div className="flex flex-wrap gap-2 mt-4">
          {zones.map((z) => (
            <span key={z.name} className="bg-cream border border-leaf/60 rounded-full px-3 py-1.5 text-sm font-medium">
              📍 {z.name} · {z.fee} DH
            </span>
          ))}
        </div>
      </section>
    </main>
  );
}
