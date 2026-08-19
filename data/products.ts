export interface Product {
  id: string;
  kiosk: string;
  name: string;
  category: string;
  price: number;
  image: string;
}

export const products: Product[] = [
  // J.
  {
    id: "1",
    kiosk: "jdot-luckyone",
    name: "Classic White Kurta",
    category: "Men",
    price: 3499.99,
    image: "/products/jdot-white-kurta.jpg",
  },
  {
    id: "2",
    kiosk: "jdot-luckyone",
    name: "Black Embroidered Kurta",
    category: "Men",
    price: 4299.99,
    image: "/products/jdot-black-kurta.jpg",
  },
  {
    id: "3",
    kiosk: "jdot-luckyone",
    name: "Navy Kameez Shalwar",
    category: "Men",
    price: 4999.99,
    image: "/products/jdot-navy-shalwar.jpg",
  },
  {
    id: "4",
    kiosk: "jdot-luckyone",
    name: "Embroidered Waistcoat",
    category: "Men",
    price: 4499.99,
    image: "/products/jdot-waistcoat.jpg",
  },

  // Khaadi
  {
    id: "5",
    kiosk: "khaadi-luckyone",
    name: "Printed Lawn Kurta",
    category: "Women",
    price: 2999.99,
    image: "/products/khaadi-lawn-kurta.jpg",
  },
  {
    id: "6",
    kiosk: "khaadi-luckyone",
    name: "Embroidered Pret Kurta",
    category: "Women",
    price: 4499.99,
    image: "/products/khaadi-pret-kurta.jpg",
  },
  {
    id: "7",
    kiosk: "khaadi-luckyone",
    name: "Printed 2 Piece Suit",
    category: "Women",
    price: 5299.99,
    image: "/products/khaadi-2-piece.jpg",
  },
  {
    id: "8",
    kiosk: "khaadi-luckyone",
    name: "Embroidered 3 Piece Suit",
    category: "Women",
    price: 6999.99,
    image: "/products/khaadi-3-piece.jpg",
  },

  // Sapphire
  {
    id: "9",
    kiosk: "sapphire-luckyone",
    name: "Floral Lawn Kurta",
    category: "Women",
    price: 3299.99,
    image: "/products/sapphire-floral-kurta.jpg",
  },
  {
    id: "10",
    kiosk: "sapphire-luckyone",
    name: "Embroidered Lawn Suit",
    category: "Women",
    price: 6499.99,
    image: "/products/sapphire-lawn-suit.jpg",
  },
  {
    id: "11",
    kiosk: "sapphire-luckyone",
    name: "Printed Co-ord Set",
    category: "Women",
    price: 5499.99,
    image: "/products/sapphire-coord.jpg",
  },
  {
    id: "12",
    kiosk: "sapphire-luckyone",
    name: "Premium Pret Dress",
    category: "Women",
    price: 7999.99,
    image: "/products/sapphire-dress.jpg",
  },

  // Gul Ahmed
  {
    id: "13",
    kiosk: "gul-ahmed-luckyone",
    name: "Printed Lawn Shirt",
    category: "Women",
    price: 2799.99,
    image: "/products/gulahmed-lawn-shirt.jpg",
  },
  {
    id: "14",
    kiosk: "gul-ahmed-luckyone",
    name: "Embroidered 2 Piece",
    category: "Women",
    price: 4799.99,
    image: "/products/gulahmed-2-piece.jpg",
  },
  {
    id: "15",
    kiosk: "gul-ahmed-luckyone",
    name: "Premium 3 Piece Suit",
    category: "Women",
    price: 6799.99,
    image: "/products/gulahmed-3-piece.jpg",
  },
  {
    id: "16",
    kiosk: "gul-ahmed-luckyone",
    name: "Casual Cotton Kurta",
    category: "Men",
    price: 3699.99,
    image: "/products/gulahmed-men-kurta.jpg",
  },

  // Alkaram Studio
  {
    id: "17",
    kiosk: "alkaram-luckyone",
    name: "Printed Lawn Kurta",
    category: "Women",
    price: 2899.99,
    image: "/products/alkaram-lawn-kurta.jpg",
  },
  {
    id: "18",
    kiosk: "alkaram-luckyone",
    name: "Embroidered 2 Piece Suit",
    category: "Women",
    price: 4999.99,
    image: "/products/alkaram-2-piece.jpg",
  },
  {
    id: "19",
    kiosk: "alkaram-luckyone",
    name: "Luxury 3 Piece Suit",
    category: "Women",
    price: 7499.99,
    image: "/products/alkaram-3-piece.jpg",
  },
  {
    id: "20",
    kiosk: "alkaram-luckyone",
    name: "Printed Summer Dress",
    category: "Women",
    price: 4599.99,
    image: "/products/alkaram-dress.jpg",
  },

  // Limelight
  {
    id: "21",
    kiosk: "limelight-luckyone",
    name: "Printed Kurti",
    category: "Women",
    price: 2299.99,
    image: "/products/limelight-kurti.jpg",
  },
  {
    id: "22",
    kiosk: "limelight-luckyone",
    name: "Embroidered Kurta",
    category: "Women",
    price: 3299.99,
    image: "/products/limelight-embroidered-kurta.jpg",
  },
  {
    id: "23",
    kiosk: "limelight-luckyone",
    name: "Casual Co-ord Set",
    category: "Women",
    price: 4499.99,
    image: "/products/limelight-coord.jpg",
  },
  {
    id: "24",
    kiosk: "limelight-luckyone",
    name: "Printed 3 Piece Suit",
    category: "Women",
    price: 5799.99,
    image: "/products/limelight-3-piece.jpg",
  },

  // Bonanza Satrangi
  {
    id: "25",
    kiosk: "bonanza-satrangi-luckyone",
    name: "Men's Basic Kurta",
    category: "Men",
    price: 3499.99,
    image: "/products/bonanza-basic-kurta.jpg",
  },
  {
    id: "26",
    kiosk: "bonanza-satrangi-luckyone",
    name: "Men's Kameez Shalwar",
    category: "Men",
    price: 4799.99,
    image: "/products/bonanza-shalwar.jpg",
  },
  {
    id: "27",
    kiosk: "bonanza-satrangi-luckyone",
    name: "Printed Women's Kurta",
    category: "Women",
    price: 2999.99,
    image: "/products/bonanza-women-kurta.jpg",
  },
  {
    id: "28",
    kiosk: "bonanza-satrangi-luckyone",
    name: "Women's 3 Piece Suit",
    category: "Women",
    price: 6499.99,
    image: "/products/bonanza-3-piece.jpg",
  },

  // Outfitters
  {
    id: "29",
    kiosk: "outfitters-luckyone",
    name: "Oversized Graphic T-Shirt",
    category: "Men",
    price: 2499.99,
    image: "/products/outfitters-graphic-tee.jpg",
  },
  {
    id: "30",
    kiosk: "outfitters-luckyone",
    name: "Relaxed Fit Shirt",
    category: "Men",
    price: 3499.99,
    image: "/products/outfitters-shirt.jpg",
  },
  {
    id: "31",
    kiosk: "outfitters-luckyone",
    name: "Women's Cropped Jacket",
    category: "Women",
    price: 5999.99,
    image: "/products/outfitters-jacket.jpg",
  },
  {
    id: "32",
    kiosk: "outfitters-luckyone",
    name: "Straight Fit Jeans",
    category: "Unisex",
    price: 4499.99,
    image: "/products/outfitters-jeans.jpg",
  },

  // Ethnic
  {
    id: "33",
    kiosk: "ethnic-luckyone",
    name: "Printed Pret Kurta",
    category: "Women",
    price: 3499.99,
    image: "/products/ethnic-pret-kurta.jpg",
  },
  {
    id: "34",
    kiosk: "ethnic-luckyone",
    name: "Embroidered Kurta",
    category: "Women",
    price: 4599.99,
    image: "/products/ethnic-embroidered-kurta.jpg",
  },
  {
    id: "35",
    kiosk: "ethnic-luckyone",
    name: "Festive 2 Piece Suit",
    category: "Women",
    price: 5999.99,
    image: "/products/ethnic-2-piece.jpg",
  },
  {
    id: "36",
    kiosk: "ethnic-luckyone",
    name: "Luxury 3 Piece Suit",
    category: "Women",
    price: 8499.99,
    image: "/products/ethnic-3-piece.jpg",
  },

  // Edenrobe
  {
    id: "37",
    kiosk: "edenrobe-luckyone",
    name: "Classic Cotton Kurta",
    category: "Men",
    price: 3699.99,
    image: "/products/edenrobe-cotton-kurta.jpg",
  },
  {
    id: "38",
    kiosk: "edenrobe-luckyone",
    name: "Embroidered Kurta",
    category: "Men",
    price: 4499.99,
    image: "/products/edenrobe-embroidered-kurta.jpg",
  },
  {
    id: "39",
    kiosk: "edenrobe-luckyone",
    name: "Formal Kameez Shalwar",
    category: "Men",
    price: 5499.99,
    image: "/products/edenrobe-kameez-shalwar.jpg",
  },
  {
    id: "40",
    kiosk: "edenrobe-luckyone",
    name: "Premium Waistcoat",
    category: "Men",
    price: 4999.99,
    image: "/products/edenrobe-waistcoat.jpg",
  },
];

export type SortOption =
  | "featured"
  | "price-asc"
  | "price-desc"
  | "name-asc"
  | "name-desc";

export function filterAndSortProducts(
  items: Product[],
  query: string,
  sort: SortOption, 
  kiosk: string,
): Product[] {
  const normalized = query.trim().toLowerCase();
  let filtered = items;

  if (normalized) {
    filtered = items.filter(
      (p) =>
        p.name.toLowerCase().includes(normalized) ||
        p.category.toLowerCase().includes(normalized)
    );
  }

  let sorted = [...filtered];

  sorted = sorted.filter(item => item.kiosk === kiosk);

  switch (sort) {
    case "price-asc":
      sorted.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      sorted.sort((a, b) => b.price - a.price);
      break;
    case "name-asc":
      sorted.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case "name-desc":
      sorted.sort((a, b) => b.name.localeCompare(a.name));
      break;
    case "featured":
    default:
      break;
  }

  return sorted;
}
