export type Product = {
  id: string;
  name: string;
  price: number;
  category: "mola" | "Bolso" | "cuadros" | "accesorios" | "femenino" | "caballero";
  description: string;
  image: string;
  rating: number;
};

const img = (seed: string) => `https://picsum.photos/seed/${seed}/600/600`;

export const products: Product[] = [
  { id: "1", name: "Bolso rosas", price: 35.0, category: "Bolso", description: "Bolso con diseño de unas hermosas rosas.", image:"/imagenesP/bolso1.jpg", rating: 4.7 },
  { id: "2", name: "Bolso pareja de aves", price: 23.00, category: "Bolso", description: "Una pareja de aves en un lindo bolso.", image:"/imagenesP/bolso2.jpg", rating: 4.5 },
  { id: "3", name: "Bolso pareja de aves", price: 15.00, category: "Bolso", description: "Bolso negro con diseño de una paraja de aves.", image:"/imagenesP/bolso3.jpg", rating: 4.8 },
  { id: "4", name: "Mola ", price: 19.00, category: "mola", description: "mola con un diseño unico atractivo para vestimenta, bolsos y cuadros.", image:"/imagenesP/mola1.png", rating: 4.3 },
  { id: "5", name: "Mola en forma de tucán", price: 25.00, category: "mola", description: "OOh, una mola en forma de un lindo tucán, perfecto para decoraciones.", image:"/imagenesP/mola2.png", rating: 4.6 },
  { id: "6", name: "Mola Panameña", price: 35.00, category: "mola", description: "Wao, vamos al mundial y podemos llevarnos a panama al corazon con esta mola.", image:"/imagenesP/mola3.png", rating: 4.4 },
  { id: "7", name: "Cuadro de la ciudad de Panamá", price: 50.00, category: "cuadros", description: "La ciudad de Panamá es hermosa, porque no tener este cuadro en nuestro hogar.", image:"/imagenesP/cuadro1.png", rating: 4.2 },
  { id: "8", name: "Hermosa Pollera", price: 65.00, category: "cuadros", description: "Podemos contemplar lo hermoso que es la pollera panameña en este cuadro.", image:"/imagenesP/cuadro3.png", rating: 4.6 },
  { id: "9", name: "Cuadro aguila", price: 45.00, category: "cuadros", description: "Acaso no se ve genial este aguila con este estilo kunas.", image:"/imagenesP/cuadro2.png", rating: 4.5 },
  { id: "10", name: "Juego de cintas para chicas", price: 5.00, category: "accesorios", description: "se te veria bien sin duda, juegos de 5 cintas para el cabello.", image:"/imagenesP/accesorio1.png", rating: 4.7 },
  { id: "11", name: "Moño para el cabello", price: 3.00, category: "accesorios", description: "Un lindo moño para el cabello.", image:"/imagenesP/accesorio2.png", rating: 4.5 },
  { id: "12", name: "Pulcera chaquira", price: 4.00, category: "accesorios", description: "Pulsera con partones unicos .", image:"/imagenesP/accesorio3.png", rating: 4.6 },
  { id: "13", name: "Vestido casual", price: 24.00, category: "femenino", description: "Vestido rosa para dama, tallas:XS, S, M L.", image:"/imagenesP/ropaF1.png", rating: 4.4 },
  { id: "14", name: "vestido ", price: 27.0, category: "femenino", description: "Vestido con lindos trasos, tallas disponibles XS, S, L ,M ,XL.", image:"/imagenesP/ropaF2.png", rating: 4.8 },
  { id: "15", name: "chaqueta negra", price: 30.00, category: "caballero", description: "Chaqueta elegante con detalles kuna artesanales.", image:"/imagenesP/ropaM1.png", rating: 4.3 },
  { id: "16", name: "camisa blanca", price: 15.00, category: "caballero", description: "Camisa clásica con bordados inspirados en la cultura kuna.", image:"/imagenesP/ropaM2.png", rating: 4.7 },
];

export const categories = ["Todas", "mola", "Bolso", "cuadros", "accesorios", "femenino", "caballero"] as const;
