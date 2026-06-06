export interface MenuItem {
  name: string;
  description: string;
  price: string;
  category: "breads" | "pastries" | "seasonal" | "drinks";
}

export const menuItems: MenuItem[] = [
  // Breads
  {
    name: "Sourdough Boule",
    description:
      "Our signature 24-hour fermented sourdough with a crackling crust and open crumb",
    price: "$8",
    category: "breads",
  },
  {
    name: "Rustic Baguette",
    description:
      "Classic French baguette with an airy, open crumb and golden crust",
    price: "$5",
    category: "breads",
  },
  {
    name: "Olive & Rosemary Focaccia",
    description: "Herb-infused Italian flatbread with Kalamata olives",
    price: "$7",
    category: "breads",
  },
  {
    name: "Whole Wheat Country Loaf",
    description:
      "Hearty stone-ground wheat with honey and sunflower seeds",
    price: "$6",
    category: "breads",
  },
  {
    name: "Rye & Caraway",
    description:
      "Dense, aromatic rye with toasted caraway and a touch of molasses",
    price: "$7",
    category: "breads",
  },

  // Pastries
  {
    name: "Butter Croissant",
    description:
      "Flaky, golden layers of hand-laminated French butter dough",
    price: "$4.50",
    category: "pastries",
  },
  {
    name: "Pain au Chocolat",
    description:
      "Dark Valrhona chocolate wrapped in buttery croissant dough",
    price: "$5",
    category: "pastries",
  },
  {
    name: "Almond Frangipane Tart",
    description:
      "Toasted almond cream in a crisp shortcrust shell, dusted with powdered sugar",
    price: "$6",
    category: "pastries",
  },
  {
    name: "Cardamom Morning Bun",
    description:
      "Sugar-crusted spiral with cardamom and orange zest",
    price: "$5.50",
    category: "pastries",
  },
  {
    name: "Lemon & Thyme Scone",
    description:
      "Tender crumble with Meyer lemon glaze and fresh thyme",
    price: "$4",
    category: "pastries",
  },

  // Seasonal
  {
    name: "Lavender Honey Cake",
    description:
      "Two-layer cake with lavender buttercream and wildflower honey drizzle",
    price: "$8",
    category: "seasonal",
  },
  {
    name: "Fig & Walnut Galette",
    description:
      "Freeform tart with roasted figs, candied walnuts, and mascarpone",
    price: "$7",
    category: "seasonal",
  },
  {
    name: "Rhubarb Danish",
    description:
      "Vanilla custard danish crowned with tangy rhubarb compote",
    price: "$5.50",
    category: "seasonal",
  },
  {
    name: "Blood Orange Roll",
    description:
      "Citrus-glazed brioche roll with blood orange marmalade filling",
    price: "$6",
    category: "seasonal",
  },

  // Drinks
  {
    name: "House Drip Coffee",
    description:
      "Single-origin beans roasted locally, brewed fresh every hour",
    price: "$3.50",
    category: "drinks",
  },
  {
    name: "Oat Milk Latte",
    description:
      "Double espresso with steamed oat milk and a hint of vanilla",
    price: "$5",
    category: "drinks",
  },
  {
    name: "Matcha Latte",
    description:
      "Ceremonial-grade matcha whisked with your choice of milk",
    price: "$5.50",
    category: "drinks",
  },
  {
    name: "Chai Spiced Tea",
    description:
      "House-blended chai with cinnamon, cardamom, and fresh ginger",
    price: "$4",
    category: "drinks",
  },
  {
    name: "Fresh Squeezed OJ",
    description:
      "Freshly pressed Valencia oranges, served chilled",
    price: "$5",
    category: "drinks",
  },
];

export const categories = [
  { id: "all", label: "All" },
  { id: "breads", label: "Breads" },
  { id: "pastries", label: "Pastries" },
  { id: "seasonal", label: "Seasonal" },
  { id: "drinks", label: "Drinks" },
] as const;
