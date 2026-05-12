import Link from "next/link";
import { menu } from "@/lib/menu";

export default function Home() {
  return (
    <div className="page">
      <main className="page__main">
        <header className="page-header">
          <p className="eyebrow">Carta</p>
          <h1 className="title title--accent">La Croque 3.7.8</h1>
          <p className="subtitle">
            Elige una categoría para descubrir los platos de la casa
          </p>
        </header>

        <section className="card-grid">
          {menu.map((category) => (
            <Link
              key={category.slug}
              href={`/${category.slug}`}
              className="card card--interactive"
            >
              <div className="card__media card__media--landscape">
                <span aria-hidden>{category.emoji}</span>
              </div>
              <div className="card__body">
                <h2 className="card__title card__title--lg">{category.name}</h2>
                <p className="card__text">{category.tagline}</p>
                <span className="card__cta">Ver platos →</span>
              </div>
            </Link>
          ))}
        </section>
      </main>
    </div>
  );
}
