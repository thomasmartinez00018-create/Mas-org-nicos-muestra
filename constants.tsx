
import { Product, BolsonConfig, ShippingZone } from './types';

export const BOLSON_CONFIGS: BolsonConfig[] = [
  {
    id: 'chico',
    name: 'Bolsón Familiar Chico',
    price: 9500,
    itemLimit: 6,
    description: 'Ideal para personas solas o parejas. Elige 6 variedades frescas de la temporada.'
  },
  {
    id: 'mediano',
    name: 'Bolsón Familiar Mediano',
    price: 15500,
    itemLimit: 10,
    description: 'El equilibrio perfecto para una familia pequeña. Elige 10 variedades a tu gusto.'
  },
  {
    id: 'grande',
    name: 'Bolsón Familiar Grande',
    price: 21500,
    itemLimit: 16,
    description: 'Máximo ahorro y variedad para familias numerosas. Elige 16 variedades del catálogo.'
  }
];

export const SHIPPING_ZONES: ShippingZone[] = [
  { id: 'pacheco', name: 'Gral. Pacheco / Talar', cost: 2200, days: ['Lunes a Viernes'] },
  { id: 'tigre', name: 'Tigre / Troncos / San Fernando', cost: 3800, days: ['Martes'] },
  { id: 'nordelta', name: 'Nordelta / Villa Nueva', cost: 3800, days: ['Martes'] },
  { id: 'don_torcuato', name: 'Don Torcuato / San Miguel', cost: 3800, days: ['Miércoles'] },
  { id: 'san_isidro', name: 'San Isidro / Martínez / Olivos', cost: 5800, days: ['Miércoles'] },
  { id: 'benavidez', name: 'Benavidez / Maschwitz', cost: 4800, days: ['Jueves'] },
  { id: 'pilar', name: 'Garín / Pilar / Del Viso', cost: 5800, days: ['Jueves'] },
  { id: 'caba_norte', name: 'CABA Norte', cost: 5800, days: ['Jueves'] },
  { id: 'caba_sur', name: 'CABA Centro/Sur', cost: 11600, days: ['Jueves'] }
];

export const PRODUCTS: Product[] = [
  // --- VERDURAS (IDEALES PARA BOLSÓN) ---
  { 
    id: 'v1', 
    name: 'Tomate Perita Orgánico', 
    price: 3200, 
    unit: 'kg', 
    category: 'verduras', 
    inStock: true,
    image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=400&h=400&fit=crop', 
    description: 'Tomates carnosos madurados al sol, ideales para ensaladas o salsas.' 
  },
  { 
    id: 'v2', 
    name: 'Zanahoria de Campo', 
    price: 1950, 
    unit: 'kg', 
    category: 'verduras', 
    inStock: true,
    image: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=400&h=400&fit=crop', 
    description: 'Cosechadas diariamente. Crujientes y dulces.' 
  },
  { 
    id: 'v3', 
    name: 'Cebolla Morada Orgánica', 
    price: 2400, 
    unit: 'kg', 
    category: 'verduras', 
    inStock: true,
    image: 'https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?w=400&h=400&fit=crop', 
    description: 'Sabor suave y color vibrante para tus platos.' 
  },
  { 
    id: 'v4', 
    name: 'Lechuga Mantecosa', 
    price: 1600, 
    unit: 'atado', 
    category: 'verduras', 
    inStock: true,
    image: 'https://images.unsplash.com/photo-1622206151226-18ca2c9ab4a1?w=400&h=400&fit=crop', 
    description: 'Hojas tiernas y frescas de nuestra huerta hidropónica.' 
  },
  { 
    id: 'v5', 
    name: 'Remolacha Orgánica', 
    price: 2100, 
    unit: 'atado', 
    category: 'verduras', 
    inStock: true,
    image: 'https://images.unsplash.com/photo-1528113033602-f26b48badce3?w=400&h=400&fit=crop', 
    description: 'Con hojas incluidas, perfectas para salteados o jugos.' 
  },
  { 
    id: 'v6', 
    name: 'Zapallo Anco', 
    price: 1800, 
    unit: 'un', 
    category: 'verduras', 
    inStock: true,
    image: 'https://images.unsplash.com/photo-1506477331477-33d5d8b3dc85?w=400&h=400&fit=crop', 
    description: 'Textura cremosa, ideal para puré o al horno.' 
  },
  { 
    id: 'v7', 
    name: 'Morrón Rojo Premium', 
    price: 4500, 
    unit: 'kg', 
    category: 'verduras', 
    inStock: true,
    image: 'https://images.unsplash.com/photo-1563565312-823552799ef7?w=400&h=400&fit=crop', 
    description: 'Pimientos grandes y carnosos de sabor dulce.' 
  },
  { 
    id: 'v8', 
    name: 'Brócoli de Estación', 
    price: 2800, 
    unit: 'un', 
    category: 'verduras', 
    inStock: true,
    image: 'https://images.unsplash.com/photo-1452948491233-ad8a1ed01085?w=400&h=400&fit=crop', 
    description: 'Superalimento fresco y listo para cocinar al vapor.' 
  },
  { 
    id: 'v9', 
    name: 'Ajo Orgánico x 3 un.', 
    price: 2500, 
    unit: 'un', 
    category: 'verduras', 
    inStock: true,
    image: 'https://images.unsplash.com/photo-1540148426945-6cf22a6b2383?w=400&h=400&fit=crop', 
    description: 'Ajos de aroma intenso para realzar tus comidas.' 
  },
  { 
    id: 'v10', 
    name: 'Pepino Japonés', 
    price: 2200, 
    unit: 'kg', 
    category: 'verduras', 
    inStock: true,
    image: 'https://images.unsplash.com/photo-1449300079323-02e209d9d3a6?w=400&h=400&fit=crop', 
    description: 'Crujientes y frescos, ideales para ensaladas.' 
  },
  { 
    id: 'v11', 
    name: 'Berenjena Orgánica', 
    price: 2600, 
    unit: 'kg', 
    category: 'verduras', 
    inStock: true,
    image: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=400&h=400&fit=crop', 
    description: 'Ideales para milanesas o escabeches artesanales.' 
  },

  // --- FRUTAS (IDEALES PARA BOLSÓN) ---
  { 
    id: 'f1', 
    name: 'Banana Cavendish Orgánica', 
    price: 3100, 
    unit: 'kg', 
    category: 'frutas', 
    inStock: true,
    image: 'https://images.unsplash.com/photo-1603833665858-e61d17a86224?w=400&h=400&fit=crop', 
    description: 'Maduradas naturalmente, sin químicos.' 
  },
  { 
    id: 'f2', 
    name: 'Naranja de Jugo', 
    price: 2200, 
    unit: 'kg', 
    category: 'frutas', 
    inStock: true,
    image: 'https://images.unsplash.com/photo-1557800636-894a64c1696f?w=400&h=400&fit=crop', 
    description: 'Cítricos dulces y con mucho jugo para tus desayunos.' 
  },
  { 
    id: 'f3', 
    name: 'Palta Hass Seleccionada', 
    price: 5500, 
    unit: 'un', 
    category: 'frutas', 
    inStock: true,
    image: 'https://images.unsplash.com/photo-1523049673857-eb18f1d7b560?w=400&h=400&fit=crop', 
    description: 'Textura mantecosa, en su punto justo de madurez.' 
  },
  { 
    id: 'f4', 
    name: 'Arándanos Frescos 125gr', 
    price: 3800, 
    unit: 'un', 
    category: 'frutas', 
    inStock: true,
    image: 'https://images.unsplash.com/photo-1498557850523-fd3d118b962e?w=400&h=400&fit=crop', 
    description: 'Antioxidantes naturales directos del productor.' 
  },
  { 
    id: 'f5', 
    name: 'Pera Williams de Estación', 
    price: 2700, 
    unit: 'kg', 
    category: 'frutas', 
    inStock: true,
    image: 'https://images.unsplash.com/photo-1615484477778-ca3b77940c25?w=400&h=400&fit=crop', 
    description: 'Dulces y jugosas pera Williams orgánicas.' 
  },
  { 
    id: 'f6', 
    name: 'Limón de Campo', 
    price: 1800, 
    unit: 'kg', 
    category: 'frutas', 
    inStock: true,
    image: 'https://images.unsplash.com/photo-1585052245554-bc5655df60c5?w=400&h=400&fit=crop', 
    description: 'Limones con cáscara fina y abundante jugo.' 
  },

  // --- ENSALADAS Y ROTISERÍA ---
  { 
    id: 'n1', 
    name: 'Ensalada Zanahoria, Cherry y Repollo', 
    price: 4200, 
    unit: 'un', 
    category: 'verduras', 
    inStock: true,
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=400&fit=crop', 
    description: 'Mezcla fresca de 300 gr lista para consumir.' 
  },
  { 
    id: 'n2', 
    name: 'Empanada de Carne Pastoril x 3 un.', 
    price: 9500, 
    unit: 'un', 
    category: 'almacen', 
    inStock: true,
    image: 'https://images.unsplash.com/photo-1628102422000-884813970222?w=400&h=400&fit=crop', 
    description: 'Carne de pastura con sabor auténtico y tradicional.' 
  },
  { 
    id: 'n3', 
    name: 'Tarta Integral de Vegetales', 
    price: 7600, 
    unit: 'un', 
    category: 'almacen', 
    inStock: true,
    image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=400&h=400&fit=crop', 
    description: 'Vegetales de estación, 380 gr aprox. Masa integral artesanal.' 
  },
  { 
    id: 'n4', 
    name: 'Matambre de Carne Pastoril', 
    price: 50000, 
    unit: 'kg', 
    category: 'almacen', 
    inStock: true,
    image: 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=400&h=400&fit=crop', 
    description: 'Selección premium de carne pastoril tiernizada.' 
  },
  { 
    id: 'n5', 
    name: 'Arrollado Vegano de Lentejas', 
    price: 24000, 
    unit: 'kg', 
    category: 'almacen', 
    inStock: true,
    image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=400&fit=crop', 
    description: 'Proteína vegetal de alta calidad y sabor intenso.' 
  },
  { 
    id: 'n6', 
    name: 'Arrollado de Papa Primavera', 
    price: 28000, 
    unit: 'kg', 
    category: 'almacen', 
    inStock: true,
    image: 'https://images.unsplash.com/photo-1518977676601-b53f02bad67b?w=400&h=400&fit=crop', 
    description: 'Clásico arrollado de papa con vegetales frescos.' 
  },
  { 
    id: 'n7', 
    name: 'Lengua a la Vinagreta Pastoril', 
    price: 40000, 
    unit: 'kg', 
    category: 'almacen', 
    inStock: true,
    image: 'https://images.unsplash.com/photo-1603048588665-791ca8aea617?w=400&h=400&fit=crop', 
    description: 'Elaborada con carne pastoril y vinagreta artesanal.' 
  },

  // --- PANADERÍA Y DULCES ---
  { 
    id: 'd1', 
    name: 'Budín con Frutos Secos', 
    price: 8900, 
    unit: 'un', 
    category: 'almacen', 
    inStock: true,
    image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=400&fit=crop', 
    description: '400 gr de pura energía y sabor natural.' 
  },
  { 
    id: 'd2', 
    name: 'Budín con Chips de Chocolate', 
    price: 8600, 
    unit: 'un', 
    category: 'almacen', 
    inStock: true,
    image: 'https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=400&h=400&fit=crop', 
    description: 'Húmedo y cargado de chocolate real.' 
  },
  { 
    id: 'd3', 
    name: 'Figacitas x 4 un.', 
    price: 5690, 
    unit: 'un', 
    category: 'almacen', 
    inStock: true,
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=400&fit=crop', 
    description: 'Pan artesanal de miga tierna.' 
  },

  // --- SIN STOCK ---
  { 
    id: 's1', 
    name: 'Manteca Pasteurizada 500 gr', 
    price: 17000, 
    unit: 'un', 
    category: 'lacteos', 
    inStock: false,
    image: 'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=400&h=400&fit=crop', 
    description: 'Calidad Lobos. Textura y sabor inigualables.' 
  },
  { 
    id: 's2', 
    name: 'Frambuesas Congeladas 125 gr', 
    price: 6500, 
    unit: 'un', 
    category: 'frutas', 
    inStock: false,
    image: 'https://images.unsplash.com/photo-1518635017498-87af514b77db?w=400&h=400&fit=crop', 
    description: 'Cubeta de frambuesas seleccionadas.' 
  },
  { 
    id: 's3', 
    name: 'Arrollado de Pollo Pastoril', 
    price: 36000, 
    unit: 'kg', 
    category: 'almacen', 
    inStock: false,
    image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=400&h=400&fit=crop', 
    description: 'Pollo de campo criado en libertad.' 
  },
  { 
    id: 's4', 
    name: 'Budín Fiestas con Pasas', 
    price: 8400, 
    unit: 'un', 
    category: 'almacen', 
    inStock: false,
    image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=400&fit=crop', 
    description: '400 gr. Sabor festivo tradicional.' 
  },
  { 
    id: 's5', 
    name: 'Pan Dulce Frutos Secos 1/2 kg', 
    price: 19000, 
    unit: 'un', 
    category: 'almacen', 
    inStock: false,
    image: 'https://images.unsplash.com/photo-1581050048458-37699475f56b?w=400&h=400&fit=crop', 
    description: 'Abundantes frutos secos seleccionados.' 
  },
  { 
    id: 's6', 
    name: 'Masa Base Vegana 1450 gr', 
    price: 5112, 
    unit: 'un', 
    category: 'almacen', 
    inStock: false,
    image: 'https://images.unsplash.com/photo-1581299894007-aaa50297cf16?w=400&h=400&fit=crop', 
    description: 'Masa artesanal multiuso 100% vegetal.' 
  },

  // --- CLÁSICOS ---
  { id: '1', name: 'Manzana Gala Orgánica', price: 2800, unit: 'kg', category: 'frutas', inStock: true, image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400&h=400&fit=crop', description: 'Dulces, crujientes y 100% orgánicas.', isSeasonal: true },
  { id: '4', name: 'Espinaca Orgánica', price: 1800, unit: 'atado', category: 'verduras', inStock: true, image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=400&h=400&fit=crop', description: 'Hojas verdes llenas de hierro.' },
  { id: '9', name: 'Huevos de Campo', price: 4500, unit: 'docena', category: 'almacen', inStock: true, image: 'https://images.unsplash.com/photo-1506976785307-8732e854ad03?w=400&h=400&fit=crop', description: 'De gallinas libres y felices.' }
];
