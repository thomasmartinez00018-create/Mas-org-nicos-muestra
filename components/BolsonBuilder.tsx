
import React, { useState } from 'react';
import { BOLSON_CONFIGS, PRODUCTS } from '../constants';
import { BolsonConfig, Product } from '../types';
import { Check, Info, Trash2, ShoppingBasket, ArrowRight, ArrowLeft, Plus, Minus } from 'lucide-react';

interface BolsonBuilderProps {
  onComplete: (config: BolsonConfig, items: Product[]) => void;
}

interface SelectedItem {
  product: Product;
  quantity: number;
}

export const BolsonBuilder: React.FC<BolsonBuilderProps> = ({ onComplete }) => {
  const [step, setStep] = useState<1 | 2>(1);
  const [selectedConfig, setSelectedConfig] = useState<BolsonConfig | null>(null);
  const [selectedItems, setSelectedItems] = useState<SelectedItem[]>([]);

  // Solo mostramos productos en stock y categorías lógicas para un bolsón fresco/preparado
  const availableForBolson = PRODUCTS.filter(p => 
    p.inStock !== false && (p.category === 'frutas' || p.category === 'verduras' || p.name.includes('Ensalada'))
  );

  const handleSelectConfig = (config: BolsonConfig) => {
    setSelectedConfig(config);
    setStep(2);
  };

  const totalQuantity = selectedItems.reduce((acc, item) => acc + item.quantity, 0);
  const isAtMax = selectedConfig ? totalQuantity >= selectedConfig.itemLimit : false;

  const incrementProduct = (product: Product) => {
    if (!selectedConfig) return;
    if (totalQuantity >= selectedConfig.itemLimit) return;

    setSelectedItems(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const decrementProduct = (product: Product) => {
    setSelectedItems(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        if (existing.quantity > 1) {
          return prev.map(item => 
            item.product.id === product.id ? { ...item, quantity: item.quantity - 1 } : item
          );
        }
        return prev.filter(item => item.product.id !== product.id);
      }
      return prev;
    });
  };

  const handleFinish = () => {
    if (!selectedConfig) return;
    const flattenedItems: Product[] = [];
    selectedItems.forEach(item => {
      for (let i = 0; i < item.quantity; i++) {
        flattenedItems.push(item.product);
      }
    });
    onComplete(selectedConfig, flattenedItems);
  };

  const reset = () => {
    setStep(1);
    setSelectedConfig(null);
    setSelectedItems([]);
  };

  if (step === 1) {
    return (
      <div className="py-20 px-4 max-w-6xl mx-auto animate-in fade-in duration-500">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-tierra-mate/10 text-tierra-mate rounded-full text-[10px] font-black tracking-[0.25em] uppercase mb-6">
            Experiencia Personalizada
          </div>
          <h2 className="text-6xl md:text-7xl font-black text-verde-marca mb-6 uppercase tracking-tighter leading-none">Armá tu Bolsón</h2>
          <p className="text-negro-carbon/50 max-w-xl mx-auto font-medium italic text-lg">Elegí el tamaño ideal para tu semana y seleccioná tus favoritos de la huerta.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {BOLSON_CONFIGS.map(config => (
            <div 
              key={config.id}
              className="group bg-white p-12 rounded-[3.5rem] border border-negro-carbon/5 hover:border-verde-marca hover:shadow-2xl transition-all duration-500 cursor-pointer flex flex-col items-center text-center shadow-sm relative overflow-hidden"
              onClick={() => handleSelectConfig(config)}
            >
              <div className="absolute -top-10 -right-10 p-6 opacity-0 group-hover:opacity-[0.03] transition-opacity duration-700 pointer-events-none">
                <ShoppingBasket size={240} className="text-verde-marca" />
              </div>
              <div className="w-24 h-24 bg-crema-organico rounded-[2.5rem] flex items-center justify-center text-verde-marca mb-10 border border-verde-marca/5 group-hover:bg-verde-marca group-hover:text-crema-organico transition-all duration-500 shadow-inner">
                <ShoppingBasket size={42} />
              </div>
              <h3 className="text-3xl font-black mb-4 text-verde-marca uppercase tracking-tighter">{config.name}</h3>
              <p className="text-negro-carbon/50 text-sm mb-10 font-medium leading-relaxed">{config.description}</p>
              <div className="mt-auto flex flex-col items-center w-full">
                <div className="text-5xl font-black text-verde-marca mb-10 tracking-tighter">${config.price}</div>
                <button className="w-full py-5 bg-negro-carbon text-crema-organico rounded-[1.5rem] font-black uppercase text-[11px] tracking-[0.25em] group-hover:bg-verde-marca transition-all flex items-center justify-center gap-3">
                  Seleccionar <ArrowRight size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const progress = (totalQuantity / (selectedConfig?.itemLimit || 1)) * 100;

  return (
    <div className="min-h-screen bg-crema-organico pb-48 animate-in slide-in-from-right-10 duration-500">
      <div className="sticky top-[73px] glass z-30 border-b border-verde-marca/10 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex flex-col gap-2">
              <button onClick={reset} className="flex items-center gap-2 text-[10px] font-black text-tierra-mate hover:text-verde-marca uppercase tracking-[0.2em] transition-colors w-fit">
                <ArrowLeft size={14} /> Cambiar tamaño del bolsón
              </button>
              <h3 className="text-3xl font-black text-verde-marca uppercase tracking-tighter leading-none">{selectedConfig?.name}</h3>
            </div>
            
            <div className="flex flex-col items-end gap-3 min-w-[240px]">
              <div className="flex justify-between w-full">
                <span className="text-[11px] font-black text-verde-marca uppercase tracking-[0.25em]">
                  {totalQuantity} / {selectedConfig?.itemLimit} variedades
                </span>
                <span className="text-[11px] font-black text-verde-marca/40 uppercase tracking-[0.25em]">
                  {Math.round(progress)}%
                </span>
              </div>
              <div className="w-full h-2.5 bg-negro-carbon/5 rounded-full overflow-hidden p-0.5 border border-negro-carbon/5">
                <div 
                  className="h-full bg-verde-vivo rounded-full transition-all duration-700 ease-out shadow-[0_0_15px_rgba(76,175,80,0.5)]" 
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
          {availableForBolson.map(product => {
            const selection = selectedItems.find(p => p.product.id === product.id);
            const quantity = selection?.quantity || 0;

            return (
              <div 
                key={product.id}
                className={`
                  relative bg-white p-5 rounded-[2.5rem] border-2 transition-all duration-500 flex flex-col group
                  ${quantity > 0 ? 'border-verde-marca bg-white shadow-2xl scale-[1.03] z-10' : 'border-transparent shadow-sm'}
                  ${isAtMax && quantity === 0 ? 'opacity-30 grayscale-[0.5] cursor-not-allowed scale-95' : 'hover:border-verde-marca/20'}
                `}
              >
                <div className="aspect-square rounded-[2rem] overflow-hidden mb-5 shadow-inner relative">
                  <img src={product.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  {quantity > 0 && (
                    <div className="absolute inset-0 bg-verde-marca/10 backdrop-blur-[1px] flex items-center justify-center animate-in zoom-in duration-300">
                      <div className="bg-verde-marca text-crema-organico w-12 h-12 rounded-2xl flex items-center justify-center font-black text-xl shadow-xl border border-crema-organico/20">
                        {quantity}
                      </div>
                    </div>
                  )}
                </div>
                
                <div className="flex-grow flex flex-col">
                  <p className="text-[9px] font-black text-tierra-mate uppercase tracking-[0.2em] mb-1.5">{product.category}</p>
                  <h4 className="text-sm font-black text-verde-marca leading-tight uppercase tracking-tighter mb-1 h-8 line-clamp-2">{product.name}</h4>
                  <p className="text-[10px] text-negro-carbon/30 font-bold uppercase tracking-widest mb-4">{product.unit}</p>
                </div>
                
                <div className="flex items-center justify-between gap-2 mt-auto pt-4 border-t border-negro-carbon/5">
                  <button 
                    onClick={(e) => { e.stopPropagation(); decrementProduct(product); }}
                    disabled={quantity === 0}
                    className={`p-2.5 rounded-xl transition-all ${quantity > 0 ? 'bg-crema-organico text-verde-marca hover:bg-red-50 hover:text-red-600 border border-verde-marca/10' : 'bg-slate-50 text-slate-300 cursor-not-allowed'}`}
                  >
                    <Minus size={16} strokeWidth={3} />
                  </button>
                  <button 
                    onClick={(e) => { e.stopPropagation(); incrementProduct(product); }}
                    disabled={isAtMax}
                    className={`p-2.5 rounded-xl transition-all ${isAtMax ? 'bg-slate-50 text-slate-300 cursor-not-allowed' : 'bg-verde-marca/5 text-verde-marca hover:bg-verde-marca hover:text-white border border-verde-marca/10'}`}
                  >
                    <Plus size={16} strokeWidth={3} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 p-8 bg-crema-organico/80 backdrop-blur-2xl border-t border-verde-marca/10 z-[45]">
        <div className="max-w-lg mx-auto flex flex-col items-center gap-4">
          {!isAtMax && (
            <p className="text-[11px] font-black text-verde-marca uppercase tracking-[0.3em] animate-pulse">
              Faltan {selectedConfig!.itemLimit - totalQuantity} variedades
            </p>
          )}
          <button 
            disabled={totalQuantity < (selectedConfig?.itemLimit || 0)}
            onClick={handleFinish}
            className={`
              w-full py-6 rounded-[2.5rem] font-black uppercase text-[11px] tracking-[0.3em] transition-all shadow-2xl flex items-center justify-center gap-4
              ${totalQuantity < (selectedConfig?.itemLimit || 0) 
                ? 'bg-negro-carbon/10 text-negro-carbon/30 cursor-not-allowed' 
                : 'bg-verde-marca text-crema-organico hover:bg-verde-marca/90 hover:scale-[1.02] active:scale-95 shadow-verde-marca/20'}
            `}
          >
            {totalQuantity < (selectedConfig?.itemLimit || 0) 
              ? 'Completar selección' 
              : <><ShoppingBasket size={18} /> Agregar Bolsón al Carrito</>}
          </button>
        </div>
      </div>
    </div>
  );
};
