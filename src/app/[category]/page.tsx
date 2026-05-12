import Link from "next/link";
import { notFound } from "next/navigation";
import { getCategory, menu } from "@/lib/menu";

export function generateStaticParams() {
  return menu.map((category) => ({ category: category.slug }));
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category: slug } = await params;
  const category = getCategory(slug);

  if (!category) {
    notFound();
  }

  return (
    <div className="page">
      <main className="page__main">
        <Link href="/" className="back-link">
          ← Volver a la carta
        </Link>

        <header className="page-header page-header--with-back">
          <p className="eyebrow eyebrow--accent">{category.tagline}</p>
          <h1 className="title title--light">{category.name}</h1>
        </header>

        <section className="card-grid">
          {category.dishes.map((dish) => (
            <article key={dish.slug} className="card">
              <div className="card__media card__media--square">
                <span aria-hidden>{dish.emoji}</span>
              </div>
              <div className="card__body card__body--compact">
                <h2 className="card__title card__title--md">{dish.name}</h2>
                <p className="card__text card__text--relaxed">
                  {dish.description}
                </p>
              </div>
            </article>
          ))}
        </section>
      </main>
    </div>
  );
}
