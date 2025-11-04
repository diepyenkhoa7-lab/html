// src/product.ts
export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: { rate: number; count: number };
}

export const products: Product[] = [
  {
    id: 1,
    title: "Áo thun BlackPink chính hãng",
    price: 299000,
    description: "Áo thun cotton cao cấp in logo BlackPink, thoáng mát và trẻ trung.",
    category: "Thời trang",
    image:
      "https://i.pinimg.com/736x/24/9f/0e/249f0ea44f1be98c8fde508e9573c7ad.jpg",
    rating: { rate: 4.8, count: 120 },
  },
  {
    id: 2,
    title: "Album Born Pink (Full Box)",
    price: 690000,
    description: "Album Born Pink gồm photobook, CD, photocard, sticker và poster độc quyền.",
    category: "Âm nhạc",
    image:
      "https://i.pinimg.com/736x/3b/e8/60/3be860c053dfb5a6114c55af63038b26.jpg",
    rating: { rate: 4.9, count: 320 },
  },
  {
    id: 3,
    title: "Lightstick BlackPink Ver.2",
    price: 890000,
    description:
      "Gậy cổ vũ chính hãng BlackPink Ver.2, phát sáng và có hiệu ứng âm thanh đặc trưng.",
    category: "Phụ kiện",
    image:
      "https://i.pinimg.com/1200x/b4/be/5a/b4be5a1bda730f362f8c5f0ea3349d5c.jpg",
    rating: { rate: 5, count: 250 },
  },
  {
    id: 4,
    title: "Mũ Bucket BlackPink",
    price: 220000,
    description: "Mũ bucket vải canvas mềm, in logo BLACKPINK cực dễ thương.",
    category: "Thời trang",
    image:
      "https://i.pinimg.com/736x/f6/0b/fd/f60bfd0135ef9410d0e4a9bc05e79c8e.jpg",
    rating: { rate: 4.7, count: 95 },
  },
  {
    id: 5,
    title: "Túi tote BlackPink Style",
    price: 180000,
    description: "Túi tote vải bố cao cấp, thiết kế tối giản phong cách BlackPink.",
    category: "Phụ kiện",
    image:
      "https://i.pinimg.com/736x/7d/62/a6/7d62a6bfce15c5e0feaf2508c36d3b64.jpg",
    rating: { rate: 4.6, count: 180 },
  },
  {
    id: 6,
    title: "Poster BLACKPINK World Tour",
    price: 99000,
    description:
      "Poster in khổ lớn BLACKPINK World Tour 2023, giấy ảnh bóng cao cấp.",
    category: "Trang trí",
    image:
      "https://i.pinimg.com/736x/55/3a/c8/553ac895074b4303c5ec849b31b566d6.jpg",
    rating: { rate: 4.9, count: 75 },
  },
];

