"use client";

import { useEffect, useMemo, useState } from "react";

type Lang = "fr" | "en" | "wo";

type Product = {
  id: number;
  name: { fr: string; en: string; wo: string };
  price: number;
  image: string;
  badge?: { fr: string; en: string; wo: string };
};

const PRODUCTS: Product[] = [
  {
    id: 1,
    name: { fr: "Montre élégante", en: "Elegant watch", wo: "Montre bu rafet" },
    price: 149.99,
    image: "https://via.placeholder.com/800x600?text=Montre",
    badge: { fr: "Meilleure vente", en: "Best seller", wo: "Gëna jaay" },
  },
  {
    id: 2,
    name: { fr: "Sac premium", en: "Premium bag", wo: "Sac bu baax" },
    price: 89.99,
    image: "https://via.placeholder.com/800x600?text=Sac",
    badge: { fr: "Nouveau", en: "New", wo: "Bés bu bees" },
  },
  {
    id: 3,
    name: { fr: "Chaussures modernes", en: "Modern shoes", wo: "Daya bu bees" },
    price: 119.99,
    image: "https://via.placeholder.com/800x600?text=Chaussures",
  },
  {
    id: 4,
    name: {
      fr: "T-shirt confort",
      en: "Comfort T-shirt",
      wo: "T-shirt bu neex",
    },
    price: 29.99,
    image: "https://via.placeholder.com/800x600?text=T-shirt",
  },
  {
    id: 5,
    name: { fr: "Casque audio", en: "Headphones", wo: "Casque" },
    price: 69.99,
    image: "https://via.placeholder.com/800x600?text=Casque",
  },
  {
    id: 6,
    name: { fr: "Parfum", en: "Perfume", wo: "Parfum" },
    price: 54.99,
    image: "https://via.placeholder.com/800x600?text=Parfum",
  },
];

const I18N = {
  fr: {
    hello: "Bonjour 👋",
    myAccount: "Mon compte",
    cart: "Panier",
    items: "article(s)",
    searchPlaceholder: "Rechercher un produit…",
    searchBtn: "Rechercher",
    heroTitle: "𝓑𝓲𝓮𝓷𝓿𝓮𝓷𝓾𝓮 𝓼𝓾𝓻 𝓙𝓪 𝓫𝓪",
    heroDesc:
      "Le meilleur du marché, en ligne. Recherche rapide, produits variés, panier simple.",
    seeDeals: "Voir les offres",
    newArrivals: "Nouveautés",
    products: "Produits",
    results: "résultat(s)",
    addToCart: "Ajouter au panier",
    viewProduct: "Voir le produit",
    yourCart: "Votre panier",
    total: "Total",
    checkout: "Passer la commande",
    emptyCart: "Panier vide.",
    remove: "Retirer",
    tip:
      "Astuce : on peut ajouter “Livraison”, “Taxes”, et un vrai paiement Stripe après.",
    help: "Aide",
    contact: "Contact",
    delivery: "Livraison",
    returns: "Retours",
    follow: "Suivez-nous",
    rights: "Tous droits réservés.",
    categories: {
      all: "Tous",
      fashion: "Mode",
      electronics: "Électronique",
      home: "Maison",
      beauty: "Beauté",
      sport: "Sport",
    },
  },
  en: {
    hello: "Hello 👋",
    myAccount: "My account",
    cart: "Cart",
    items: "item(s)",
    searchPlaceholder: "Search for a product…",
    searchBtn: "Search",
    heroTitle: "𝓦𝓮𝓵𝓬𝓸𝓶𝓮 𝓽𝓸 𝓙𝓪 𝓫𝓪",
    heroDesc:
      "The best of the market, online. Fast search, varied products, simple cart.",
    seeDeals: "See deals",
    newArrivals: "New arrivals",
    products: "Products",
    results: "result(s)",
    addToCart: "Add to cart",
    viewProduct: "View product",
    yourCart: "Your cart",
    total: "Total",
    checkout: "Checkout",
    emptyCart: "Cart is empty.",
    remove: "Remove",
    tip: "Tip: we can add Shipping, Taxes, and real Stripe checkout later.",
    help: "Help",
    contact: "Contact",
    delivery: "Delivery",
    returns: "Returns",
    follow: "Follow us",
    rights: "All rights reserved.",
    categories: {
      all: "All",
      fashion: "Fashion",
      electronics: "Electronics",
      home: "Home",
      beauty: "Beauty",
      sport: "Sport",
    },
  },
  wo: {
    hello: "Asalaam 👋",
    myAccount: "Sama konto",
    cart: "Panye",
    items: "mbir",
    searchPlaceholder: "Wut ab jëfandikay…",
    searchBtn: "Wut",
    heroTitle: "𝓓𝓪𝓵𝓪𝓵 𝓪𝓴 𝓳𝓪̀𝓶𝓶 𝓬𝓲 𝓙𝓪 𝓫𝓪",
    heroDesc:
      "Li gëna baax ci jaaba bi, ci internet. Wut bu gaaw, jëfandikay yu bari, panye bu yomb.",
    seeDeals: "Xool promosiŋ",
    newArrivals: "Yu bees",
    products: "Jëfandikay",
    results: "gisees",
    addToCart: "Yokk ci panye bi",
    viewProduct: "Xool jëfandikay bi",
    yourCart: "Sa panye",
    total: "Mboolem",
    checkout: "Joxe ndigal",
    emptyCart: "Panye bi amul dara.",
    remove: "Dindi",
    tip: "Xelal: mën nanu yokk yónni (livraison), taxes, ak paiement Stripe ci kanam.",
    help: "Ndimbal",
    contact: "Jokkoo",
    delivery: "Yónni",
    returns: "Delloo",
    follow: "Toppal nu",
    rights: "Sañ-sañ yépp ñoo ko am.",
    categories: {
      all: "Yépp",
      fashion: "Mode",
      electronics: "Elektronik",
      home: "Kër",
      beauty: "Taar",
      sport: "Sport",
    },
  },
} as const;

const CATEGORY_KEYS = [
  "all",
  "fashion",
  "electronics",
  "home",
  "beauty",
  "sport",
] as const;

type CategoryKey = (typeof CATEGORY_KEYS)[number];

export default function Page() {
  const [lang, setLang] = useState<Lang>("fr");
  const [cart, setCart] = useState<Product[]>([]);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryKey>("all");

  useEffect(() => {
    const saved =
      (typeof window !== "undefined" &&
        (localStorage.getItem("lang") as Lang | null)) ||
      null;

    if (saved === "fr" || saved === "en" || saved === "wo") setLang(saved);
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined") localStorage.setItem("lang", lang);
  }, [lang]);

  const t = I18N[lang];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      const name = p.name[lang].toLowerCase();
      const matchesQuery = !q || name.includes(q);

      // Catégories “visuelles” pour l’instant
      const matchesCategory = category ? true : true;

      return matchesQuery && matchesCategory;
    });
  }, [query, category, lang]);

  const total = useMemo(
    () => cart.reduce((sum, item) => sum + item.price, 0),
    [cart]
  );

  function addToCart(product: Product) {
    setCart((prev) => [...prev, product]);
  }

  function removeFromCart(indexToRemove: number) {
    setCart((prev) => prev.filter((_, i) => i !== indexToRemove));
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Top bar */}
      <header
        className="sticky top-0 z-50 text-white shadow"
        style={{ backgroundColor: "#06b6d4" }}
      >
        <div className="mx-auto max-w-7xl px-4 py-[2px] flex items-center gap-4">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3">
            <img
              src="/logo-sans.png"
              alt="Ja ba"
              className="h-20 w-auto block"
            />
          </a>

          {/* Search */}
          <div className="flex-1">
            <div className="flex rounded-xl overflow-hidden bg-white">
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                className="w-full px-4 py-3 text-slate-900 outline-none"
              />
              <button className="px-5 bg-amber-400 text-slate-900 font-semibold hover:bg-amber-300">
                {t.searchBtn}
              </button>
            </div>
          </div>

          {/* Lang switch */}
          <div className="hidden md:flex items-center gap-2">
            <span className="text-sm text-white/90">Lang</span>
            <select
              value={lang}
              onChange={(e) => setLang(e.target.value as Lang)}
              className="rounded-xl px-3 py-2 text-slate-900 outline-none"
            >
              <option value="fr">FR</option>
              <option value="en">EN</option>
              <option value="wo">WO</option>
            </select>
          </div>

          {/* Cart */}
          <div className="flex items-center gap-3">
            <div className="text-sm text-white/90 hidden sm:block">
              {t.hello}
              <div className="font-semibold text-white">{t.myAccount}</div>
            </div>

            <div className="relative rounded-xl border border-white/20 px-4 py-2 hover:bg-white/10">
              <div className="text-sm text-white/90">{t.cart}</div>
              <div className="font-bold">
                {cart.length} {t.items}
              </div>
              <span className="absolute -top-2 -right-2 bg-amber-400 text-slate-900 text-xs font-bold px-2 py-1 rounded-full">
                {cart.length}
              </span>
            </div>
          </div>
        </div>

        {/* Categories bar (même couleur) */}
        <div style={{ backgroundColor: "#06b6d4" }}>
          <div className="mx-auto max-w-7xl px-4 py-2 flex gap-2 overflow-x-auto">
            {CATEGORY_KEYS.map((key) => {
              const label = t.categories[key];
              return (
                <button
                  key={key}
                  onClick={() => setCategory(key)}
                  className={[
                    "whitespace-nowrap rounded-full px-4 py-2 text-sm border",
                    category === key
                      ? "bg-white text-slate-900 border-white"
                      : "bg-transparent text-white border-white/40 hover:bg-white/10",
                  ].join(" ")}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-7xl px-4 pt-6">
        <div className="rounded-3xl bg-gradient-to-r from-slate-900 to-slate-700 text-white p-6 md:p-10 shadow">
          <h1 className="text-2xl md:text-4xl font-bold">{t.heroTitle}</h1>
          <p className="mt-2 text-slate-200 max-w-2xl">{t.heroDesc}</p>
          <div className="mt-5 flex gap-3">
            <button className="rounded-xl bg-amber-400 text-slate-900 font-semibold px-5 py-3 hover:bg-amber-300">
              {t.seeDeals}
            </button>
            <button className="rounded-xl border border-white/30 px-5 py-3 hover:bg-white/10">
              {t.newArrivals}
            </button>
          </div>
        </div>
      </section>

      {/* Products + Cart */}
      <main className="mx-auto max-w-7xl px-4 py-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Products grid */}
        <section className="lg:col-span-8">
          <div className="flex items-end justify-between mb-4">
            <h2 className="text-xl font-bold text-slate-900">{t.products}</h2>
            <div className="text-sm text-slate-600">
              {filtered.length} {t.results}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
            {filtered.map((p) => (
              <div
                key={p.id}
                className="bg-white rounded-2xl border shadow-sm overflow-hidden hover:shadow-md transition"
              >
                <div className="relative">
                  <img
                    src={p.image}
                    alt={p.name[lang]}
                    className="h-44 w-full object-cover"
                  />
                  {p.badge && (
                    <span className="absolute top-3 left-3 bg-amber-400 text-slate-900 text-xs font-bold px-3 py-1 rounded-full">
                      {p.badge[lang]}
                    </span>
                  )}
                </div>

                <div className="p-4">
                  <div className="font-semibold text-slate-900">
                    {p.name[lang]}
                  </div>
                  <div className="mt-1 text-lg font-bold text-slate-900">
                    {p.price.toFixed(2)} $
                  </div>

                  <button
                    onClick={() => addToCart(p)}
                    className="mt-4 w-full rounded-xl bg-slate-900 text-white font-semibold py-3 hover:bg-slate-800"
                  >
                    {t.addToCart}
                  </button>

                  <button
                    className="mt-2 w-full rounded-xl border py-3 text-slate-700 hover:bg-slate-50"
                    onClick={() => alert("Page produit : prochaine étape 😉")}
                  >
                    {t.viewProduct}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Cart panel */}
        <aside className="lg:col-span-4">
          <div className="bg-white rounded-2xl border shadow-sm p-5 sticky top-28">
            <h3 className="text-lg font-bold text-slate-900">{t.yourCart}</h3>

            <div className="mt-3 flex items-center justify-between text-slate-700">
              <span>{t.total}</span>
              <span className="font-bold">{total.toFixed(2)} $</span>
            </div>

            <button
              disabled={cart.length === 0}
              className={[
                "mt-4 w-full rounded-xl py-3 font-semibold",
                cart.length === 0
                  ? "bg-slate-200 text-slate-500 cursor-not-allowed"
                  : "bg-amber-400 text-slate-900 hover:bg-amber-300",
              ].join(" ")}
              onClick={() => alert("Paiement Stripe : prochaine étape ✅")}
            >
              {t.checkout}
            </button>

            <div className="mt-4 border-t pt-4">
              {cart.length === 0 ? (
                <p className="text-slate-600">{t.emptyCart}</p>
              ) : (
                <div className="space-y-3">
                  {cart.map((item, idx) => (
                    <div
                      key={`${item.id}-${idx}`}
                      className="flex items-start gap-3"
                    >
                      <img
                        src={item.image}
                        alt={item.name[lang]}
                        className="h-12 w-12 rounded-lg object-cover border"
                      />
                      <div className="flex-1">
                        <div className="text-sm font-semibold text-slate-900">
                          {item.name[lang]}
                        </div>
                        <div className="text-sm text-slate-600">
                          {item.price.toFixed(2)} $
                        </div>
                      </div>
                      <button
                        className="text-sm text-red-600 hover:underline"
                        onClick={() => removeFromCart(idx)}
                      >
                        {t.remove}
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <p className="mt-4 text-xs text-slate-500">{t.tip}</p>
          </div>
        </aside>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-200 mt-10">
        <div className="mx-auto max-w-7xl px-4 py-8 grid gap-4 md:grid-cols-3">
          <div>
            <div className="font-bold text-white">Ja ba</div>
            <p className="text-sm mt-2 text-slate-300">
              {lang === "fr"
                ? "Boutique en ligne — tout ce dont vous avez besoin, rapidement."
                : lang === "en"
                ? "Online store — everything you need, fast."
                : "Boutique ci internet — li nga soxla, ci gaaw."}
            </p>
          </div>
          <div className="text-sm">
            <div className="font-semibold text-white">{t.help}</div>
            <ul className="mt-2 space-y-1 text-slate-300">
              <li>{t.contact}</li>
              <li>{t.delivery}</li>
              <li>{t.returns}</li>
            </ul>
          </div>
          <div className="text-sm">
            <div className="font-semibold text-white">{t.follow}</div>
            <ul className="mt-2 space-y-1 text-slate-300">
              <li>Instagram</li>
              <li>Facebook</li>
              <li>WhatsApp</li>
            </ul>
          </div>
        </div>
        <div className="text-center text-xs text-slate-400 pb-6">
          © {new Date().getFullYear()} Ja ba — {t.rights}
        </div>
      </footer>
    </div>
  );
}
