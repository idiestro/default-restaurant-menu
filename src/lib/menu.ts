export type Dish = {
  slug: string;
  name: string;
  description: string;
  emoji: string;
};

export type Category = {
  slug: string;
  name: string;
  tagline: string;
  emoji: string;
  dishes: Dish[];
};

export const menu: Category[] = [
  {
    slug: "entrantes",
    name: "Entrantes",
    tagline: "Pequeños bocados para abrir el apetito.",
    emoji: "🥗",
    dishes: [
      {
        slug: "plato1",
        name: "Ensalada de burrata",
        description: "Burrata cremosa, tomate de la huerta y albahaca fresca.",
        emoji: "🥗",
      },
      {
        slug: "plato2",
        name: "Croquetas de jamón",
        description: "Croquetas caseras de jamón ibérico con bechamel artesana.",
        emoji: "🥟",
      },
      {
        slug: "plato3",
        name: "Carpaccio de ternera",
        description: "Láminas finas de ternera con parmesano y aceite de oliva.",
        emoji: "🥩",
      },
    ],
  },
  {
    slug: "primeros",
    name: "Primeros platos",
    tagline: "El corazón de la mesa.",
    emoji: "🍝",
    dishes: [
      {
        slug: "plato1",
        name: "Risotto de setas",
        description: "Arroz arborio con setas de temporada y un toque de trufa.",
        emoji: "🍚",
      },
      {
        slug: "plato2",
        name: "Tagliatelle al ragú",
        description: "Pasta fresca con ragú de ternera cocinado a fuego lento.",
        emoji: "🍝",
      },
      {
        slug: "plato3",
        name: "Lubina al horno",
        description: "Lubina entera con verduras asadas y aceite de limón.",
        emoji: "🐟",
      },
    ],
  },
  {
    slug: "postres",
    name: "Postres",
    tagline: "El cierre perfecto.",
    emoji: "🍰",
    dishes: [
      {
        slug: "plato1",
        name: "Tarta de queso",
        description: "Tarta cremosa al horno con base de galleta y mermelada de frutos rojos.",
        emoji: "🍰",
      },
      {
        slug: "plato2",
        name: "Coulant de chocolate",
        description: "Bizcocho templado con corazón de chocolate fundido y helado de vainilla.",
        emoji: "🍫",
      },
      {
        slug: "plato3",
        name: "Tiramisú",
        description: "Receta tradicional italiana con mascarpone, café y cacao.",
        emoji: "☕",
      },
    ],
  },
];

export function getCategory(slug: string): Category | undefined {
  return menu.find((c) => c.slug === slug);
}
