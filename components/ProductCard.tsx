
import React from 'react';
import { Product } from '../types';
import { Plus, Leaf, PackageX } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  const isOutOfStock = product.inStock === false;

  return (
    <div className={`group relative bg-white rounded-[2rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-negro-carbon/5 flex flex-col ${isOutOfStock ? 'opacity-80' : ''}`}>
      <div className="relative aspect-[4/5] overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name} 
          className={`w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ${isOutOfStock ? 'grayscale' : ''}`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-negro-carbon/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {product.isSeasonal && !isOutOfStock && (
            <span className="bg-verde-vivo text-crema-organico text-[10px] font-black px-3 py-1.5 rounded-full uppercase tracking-[0.15em] flex items-center gap-1.5 shadow-lg backdrop-blur-sm">
              <Leaf size={12} strokeWidth={3} /> Temporada
            </span>
          )}
          {isOutOfStock && (
            <span className="bg-negro-carbon text-crema-organico text-[10px] font-black px-3 py-1.5 rounded-full uppercase tracking-[0.15em] flex items-center gap-1.5 shadow-lg">
              <PackageX size={12} strokeWidth={3} /> Sin Stock
            </span>
          )}
        </div>
      </div>
      
      <div className="p-6 flex flex-col flex-grow bg-white">
        <div className="mb-2">
          <p className="text-[10px] font-black text-tierra-mate uppercase tracking-[0.2em] mb-1">{product.category}</p>
          <h3 className={`font-black text-verde-marca text-xl mb-1 leading-tight uppercase tracking-tighter ${isOutOfStock ? 'text-negro-carbon/40' : ''}`}>
            {product.name}
          </h3>
        </div>
        <p className="text-negro-carbon/50 text-sm mb-6 flex-grow font-medium leading-snug">{product.description}</p>
        
        <div className="flex items-center justify-between mt-auto">
          <div className="flex flex-col">
            <span className={`text-2xl font-black tracking-tighter ${isOutOfStock ? 'text-negro-carbon/30' : 'text-verde-marca'}`}>
              ${product.price}
            </span>
            <span className="text-negro-carbon/30 text-[10px] font-bold uppercase tracking-widest">por {product.unit}</span>
          </div>
          <button 
            disabled={isOutOfStock}
            onClick={() => onAddToCart(product)}
            className={`p-4 rounded-2xl transition-all duration-300 shadow-sm ${
              isOutOfStock 
                ? 'bg-slate-100 text-slate-300 cursor-not-allowed' 
                : 'bg-crema-organico border border-verde-marca/10 text-verde-marca hover:bg-verde-marca hover:text-crema-organico hover:scale-105'
            }`}
          >
            <Plus size={24} strokeWidth={3} />
          </button>
        </div>
      </div>
    </div>
  );
};
