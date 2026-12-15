export type Product = {
  id: number;
  title: string;
  price: number;
  category: "Electronics" | "Clothing" | "Home";
  image: string;
  rating: number;
  description: string;
};

export const products: Product[] = [
  {
    id: 1,
    title: "Running Shoes",
    price: 99,
    category: "Clothing",
    image: "https://images.unsplash.com/photo-1709258228137-19a8c193be39?q=80&w=811&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    rating: 4,
    description: "Lightweight running shoes designed for comfort and everyday performance.",
  },
  {
    id: 2,
    title: "Wireless Headphones",
    price: 199,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=500&q=85",
    rating: 5,
    description: "Immersive wireless headphones with rich audio and a comfortable fit.",
  },
  {
    id: 3,
    title: "Backpack",
    price: 129,
    category: "Clothing",
    image: "https://images.unsplash.com/photo-1622260614927-208cfe3f5cfd?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    rating: 4,
    description: "A durable everyday backpack with organized storage for essentials.",
  },
  {
    id: 4,
    title: "Smartwatch",
    price: 249,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=500&q=85",
    rating: 4,
    description: "A modern smartwatch for activity tracking, notifications, and daily use.",
  },
  {
    id: 5,
    title: "Sunglasses",
    price: 149,
    category: "Clothing",
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=500&q=85",
    rating: 4,
    description: "Stylish sunglasses with lightweight frames and UV protection.",
  },
  {
    id: 6,
    title: "Digital Camera",
    price: 499,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=500&q=85",
    rating: 5,
    description: "Capture crisp photos and video with this versatile digital camera.",
  },
  {
    id: 7,
    title: "T-shirt",
    price: 29,
    category: "Clothing",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=500&q=85",
    rating: 4,
    description: "A soft, breathable everyday T-shirt with a classic relaxed fit.",
  },
  {
    id: 8,
    title: "Smartphone",
    price: 699,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=500&q=85",
    rating: 4,
    description: "A high-performance smartphone with a vivid display and advanced camera.",
  },
  {
    id: 9,
    title: "Desk Lamp",
    price: 89,
    category: "Home",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=500&q=85",
    rating: 4,
    description: "A clean and adjustable desk lamp for focused work and reading.",
  },
];

