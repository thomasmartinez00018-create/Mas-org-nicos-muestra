
import React, { useState, useMemo, useEffect } from 'react';
import { ShoppingBag, Leaf, Search, Menu, X, Star, Wand2, Sparkles, ChefHat, Truck, Store, MapPin, Phone, Info, ArrowRight, Instagram, Facebook, Mail } from 'lucide-react';
import { Product, CartItem, BolsonConfig, Category, DeliveryMethod, ShippingZone } from './types';
import { PRODUCTS, SHIPPING_ZONES } from './constants';
import { ProductCard } from './components/ProductCard';
import { BolsonBuilder } from './components/BolsonBuilder';
import { getRecipeSuggestion } from './services/geminiService';

const WHATSAPP_NUMBER = "5491164399974";
const LOGO_URL = "https://i.postimg.cc/5282QgsJ/LOGOMG-(1).png";

const App: React.FC = () => {
  const [view, setView] = useState<'home' | 'shop' | 'bolson'>('home');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<Category | 'todos'>('todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [recipeLoading, setRecipeLoading] = useState(false);
  const [recipe, setRecipe] = useState<string | null>(null);

  // Logistics state
  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod>('retiro');
  const [selectedZone, setSelectedZone] = useState<ShippingZone | null>(null);
  const [selectedPickup, setSelectedPickup] = useState<'pacheco' | 'benavidez'>('pacheco');

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(p => {
      const matchesCategory = activeCategory === 'todos' || p.category === activeCategory;
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.product.id !== id));
  };

  const subtotal = cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  const shippingCost = deliveryMethod === 'envio' && selectedZone ? selectedZone.cost : 0;
  const total = subtotal + shippingCost;

  const isOrderValid = useMemo(() => {
    if (cart.length === 0) return false;
    if (deliveryMethod === 'retiro') return true;
    return selectedZone !== null;
  }, [cart, deliveryMethod, selectedZone]);

  const handleWhatsAppCheckout = () => {
    const itemsText = cart.map(item => `- ${item.quantity}x ${item.product.name} ($${item.product.price * item.quantity})`).join('%0A');
    const methodText = deliveryMethod === 'envio' 
      ? `Envío a domicilio en Zona: ${selectedZone?.name || 'No especificada'}. Costo: $${shippingCost}`
      : `Retiro en Sucursal: ${selectedPickup === 'pacheco' ? 'Casa Central (Pacheco)' : 'Benavidez'}`;
    
    const message = `Hola! Quiero realizar un pedido en Más Orgánicos:%0A%0A${itemsText}%0A%0A*Subtotal:* $${subtotal}%0A*Método:* ${methodText}%0A*TOTAL:* $${total}%0A%0A¿Cómo coordinamos el pago y la entrega?`;
    
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank');
  };

  const handleBolsonComplete = (config: BolsonConfig, items: Product[]) => {
    const groupedItems = items.reduce((acc: Record<string, {name: string, count: number}>, item) => {
      if (!acc[item.id]) acc[item.id] = { name: item.name, count: 0 };
      acc[item.id].count++;
      return acc;
    }, {});

    const itemsSummary = Object.values(groupedItems)
      .map(item => `${item.count}x ${item.name}`)
      .join(', ');

    const bolsonProduct: Product = {
      id: `bolson-${Date.now()}`,
      name: config.name,
      price: config.price,
      unit: 'pack',
      category: 'almacen',
      image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&h=400&fit=crop',
      description: `Bolsón personalizado: ${itemsSummary}`
    };
    addToCart(bolsonProduct);
    setView('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const fetchRecipe = async () => {
    setRecipeLoading(true);
    const result = await getRecipeSuggestion(cart);
    setRecipe(result);
    setRecipeLoading(false);
  };

  const scrollToProducts = () => {
    const element = document.getElementById('catalog-section');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen text-negro-carbon bg-crema-organico selection:bg-verde-marca selection:text-crema-organico">
      {/* Top Banner */}
      <div className="bg-verde-marca text-crema-organico text-[11px] font-bold py-1.5 px-4 text-center tracking-widest uppercase z-[60] relative">
        Venta directa de productor a consumidor desde 2018
      </div>

      <nav className="glass sticky top-0 z-50 px-4 md:px-8 py-3 border-b border-verde-marca/10 flex items-center justify-between">
        <div className="flex items-center cursor-pointer group" onClick={() => { setView('home'); window.scrollTo(0, 0); }}>
          <img 
            src={LOGO_URL} 
            alt="Más Orgánicos" 
            className="h-10 md:h-12 w-auto object-contain group-hover:scale-105 transition-transform duration-300"
          />
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-negro-carbon/70 uppercase tracking-widest">
          <button onClick={() => { setView('home'); window.scrollTo(0, 0); }} className={`hover:text-verde-marca transition-colors ${view === 'home' ? 'text-verde-marca font-black underline decoration-2 underline-offset-8' : ''}`}>Inicio</button>
          <button onClick={() => { setView('shop'); window.scrollTo(0, 0); }} className={`hover:text-verde-marca transition-colors ${view === 'shop' ? 'text-verde-marca font-black underline decoration-2 underline-offset-8' : ''}`}>Catálogo</button>
          <button onClick={() => { setView('bolson'); window.scrollTo(0, 0); }} className={`hover:text-verde-marca transition-colors ${view === 'bolson' ? 'text-verde-marca font-black underline decoration-2 underline-offset-8' : ''}`}>Bolsón DIY</button>
        </div>

        <div className="flex items-center gap-3">
          <button onClick={() => setIsCartOpen(true)} className="relative p-3 bg-negro-carbon/5 rounded-2xl text-negro-carbon hover:bg-verde-marca/10 transition-all">
            <ShoppingBag size={20} />
            {cart.length > 0 && <span className="absolute -top-1 -right-1 bg-verde-vivo text-white text-[9px] w-5 h-5 flex items-center justify-center rounded-full border-2 border-crema-organico font-bold">{cart.length}</span>}
          </button>
        </div>
      </nav>

      {view === 'home' && (
        <main className="animate-in fade-in duration-700">
          {/* Hero Section */}
          <section className="relative min-h-[90vh] flex items-center px-4 md:px-12 bg-crema-organico">
            <div className="max-w-4xl z-10 py-20">
              <div className="flex items-center gap-2 mb-8">
                <span className="h-px w-12 bg-tierra-mate"></span>
                <span className="text-tierra-mate font-black text-xs tracking-[0.3em] uppercase">Orgánico & Artesanal</span>
              </div>
              <h1 className="text-7xl md:text-9xl font-black text-verde-marca mb-8 tracking-tighter leading-[0.85]">
                Fresco de la<br /><span className="text-verde-vivo">tierra a tu mesa.</span>
              </h1>
              <p className="text-xl text-negro-carbon/60 mb-14 max-w-xl leading-relaxed font-medium italic">
                Sin intermediarios, sin químicos. Desde 2018 conectando la cosecha honesta con tu alimentación diaria.
              </p>
              <div className="flex flex-wrap gap-5">
                <button onClick={scrollToProducts} className="px-12 py-6 bg-verde-marca text-crema-organico rounded-[2.5rem] font-black text-lg hover:bg-verde-marca/90 hover:scale-[1.02] transition-all shadow-2xl flex items-center gap-2 uppercase tracking-widest">
                  Ver Catálogo <ArrowRight size={20} />
                </button>
                <button onClick={() => { setView('bolson'); window.scrollTo(0, 0); }} className="px-12 py-6 bg-transparent text-verde-marca border-2 border-verde-marca rounded-[2.5rem] font-black text-lg hover:bg-verde-marca/5 transition-all uppercase tracking-widest">
                  Armar Bolsón
                </button>
              </div>
            </div>
            <div className="absolute right-0 top-0 h-full w-[45%] bg-[url('https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=1200')] bg-cover bg-center hidden lg:block -z-10 opacity-20 mask-gradient"></div>
          </section>

          {/* Integrated Catalog Section */}
          <section id="catalog-section" className="py-28 px-4 max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 mb-20">
              <div className="max-w-2xl">
                <div className="flex items-center gap-2 mb-4">
                  <Sparkles className="text-verde-vivo" size={20} />
                  <span className="text-verde-marca font-black text-xs uppercase tracking-[0.4em]">Lo mejor de la semana</span>
                </div>
                <h2 className="text-5xl md:text-7xl font-black text-verde-marca tracking-tighter leading-none mb-6">NUESTRA COSECHA</h2>
                <p className="text-negro-carbon/50 font-medium text-lg italic">Seleccioná los productos más frescos para tu mesa.</p>
              </div>
              
              <div className="flex flex-wrap gap-4 items-center">
                <div className="flex bg-white p-1.5 rounded-[2rem] shadow-sm border border-negro-carbon/5">
                  {(['todos', 'frutas', 'verduras', 'almacen', 'lacteos'] as const).map(cat => (
                    <button
                      key={cat}
                      onClick={() => setActiveCategory(cat as any)}
                      className={`px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${activeCategory === cat ? 'bg-verde-marca text-crema-organico shadow-lg' : 'text-negro-carbon/40 hover:text-verde-marca'}`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {filteredProducts.length > 0 ? (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
                  {filteredProducts.slice(0, 8).map(product => (
                    <ProductCard key={product.id} product={product} onAddToCart={addToCart} />
                  ))}
                </div>
                <div className="mt-16 text-center">
                  <button 
                    onClick={() => { setView('shop'); window.scrollTo(0, 0); }}
                    className="px-14 py-6 bg-white text-verde-marca border-2 border-verde-marca/20 rounded-[2.5rem] font-black text-xs tracking-[0.3em] hover:border-verde-marca hover:bg-verde-marca hover:text-white transition-all shadow-sm uppercase"
                  >
                    Ver todo el catálogo
                  </button>
                </div>
              </>
            ) : (
              <div className="py-20 text-center bg-white rounded-[3rem] border border-dashed border-negro-carbon/10">
                <p className="text-negro-carbon/30 font-black uppercase tracking-widest">No hay productos en esta categoría</p>
              </div>
            )}
          </section>

          {/* Highlights Grid - Now below the catalog */}
          <section className="py-24 bg-crema-organico px-4 border-t border-negro-carbon/5">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="p-10 bg-white rounded-[2.5rem] flex flex-col items-start text-left shadow-sm hover:shadow-xl transition-all group border border-negro-carbon/5">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-verde-marca shadow-sm mb-10 border border-verde-marca/10"><Truck size={28} /></div>
                <h3 className="font-black text-xl text-verde-marca mb-4 uppercase tracking-tighter leading-none">Envío Express</h3>
                <p className="text-negro-carbon/50 text-xs font-medium leading-relaxed">Entregas programadas por zona para garantizar frescura máxima en cada envío.</p>
              </div>
              <div className="p-10 bg-white rounded-[2.5rem] flex flex-col items-start text-left shadow-sm hover:shadow-xl transition-all group border border-negro-carbon/5">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-tierra-mate shadow-sm mb-10 border border-tierra-mate/10"><Store size={28} /></div>
                <h3 className="font-black text-xl text-verde-marca mb-4 uppercase tracking-tighter leading-none">Retiro Local</h3>
                <p className="text-negro-carbon/50 text-xs font-medium leading-relaxed">Sin monto mínimo. Retirá en nuestras sucursales de Pacheco y Benavidez.</p>
              </div>
              <div className="p-10 bg-white rounded-[2.5rem] flex flex-col items-start text-left shadow-sm hover:shadow-xl transition-all group border border-negro-carbon/5">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-verde-vivo shadow-sm mb-10 border border-verde-vivo/10"><Leaf size={28} /></div>
                <h3 className="font-black text-xl text-verde-marca mb-4 uppercase tracking-tighter leading-none">Pura Tierra</h3>
                <p className="text-negro-carbon/50 text-xs font-medium leading-relaxed">Alimentos cultivados con respeto al ciclo natural, sin pesticidas ni aditivos.</p>
              </div>
              <div className="p-10 bg-white rounded-[2.5rem] flex flex-col items-start text-left shadow-sm hover:shadow-xl transition-all group border border-negro-carbon/5">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-tierra-mate shadow-sm mb-10 border border-tierra-mate/10"><Star size={28} /></div>
                <h3 className="font-black text-xl text-verde-marca mb-4 uppercase tracking-tighter leading-none">Trayectoria</h3>
                <p className="text-negro-carbon/50 text-xs font-medium leading-relaxed">Desde 2018 siendo el puente entre el campo honesto y tu bienestar.</p>
              </div>
            </div>
          </section>

          {/* Interactive Branches with Maps */}
          <section className="py-28 bg-verde-marca px-4">
            <div className="max-w-7xl mx-auto">
              <div className="text-center mb-20">
                <h2 className="text-5xl md:text-7xl font-black text-crema-organico uppercase tracking-tighter mb-6 leading-none">DONDE ENCONTRANOS</h2>
                <p className="text-crema-organico/60 font-bold tracking-widest uppercase text-xs">Retiros sin costo de Lunes a Viernes</p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                <div className="bg-crema-organico rounded-[3rem] overflow-hidden flex flex-col md:flex-row h-full">
                  <div className="md:w-1/2 p-10 flex flex-col justify-between">
                    <div>
                      <div className="w-12 h-12 bg-verde-marca text-crema-organico rounded-2xl flex items-center justify-center mb-6"><MapPin size={24} /></div>
                      <h3 className="text-3xl font-black text-verde-marca uppercase tracking-tighter mb-4">Casa Central (Pacheco)</h3>
                      <p className="text-negro-carbon/60 font-medium mb-6">Cabildo 676, Gral. Pacheco. Nuestra sede principal.</p>
                    </div>
                    <a href="https://maps.app.goo.gl/9zV1r8XU8YF9yR7u9" target="_blank" className="mt-8 py-4 bg-verde-marca text-crema-organico rounded-2xl font-black uppercase text-xs tracking-[0.2em] text-center hover:bg-verde-marca/90 transition-all">Google Maps</a>
                  </div>
                  <div className="md:w-1/2 h-64 md:h-auto min-h-[300px]">
                    <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3289.4452178262793!2d-58.629124484774025!3d-34.46609918049533!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95bc996919ebc579%3A0xc303867b9356be04!2sCabildo%20676%2C%20B1617%20Gral.%20Pacheco%2C%20Provincia%20de%20Buenos%20Aires!5e0!3m2!1ses-419!2sar!4v1700000000000!5m2!1ses-419!2sar" className="w-full h-full border-none opacity-80" loading="lazy"></iframe>
                  </div>
                </div>
                <div className="bg-crema-organico rounded-[3rem] overflow-hidden flex flex-col md:flex-row h-full">
                  <div className="md:w-1/2 p-10 flex flex-col justify-between">
                    <div>
                      <div className="w-12 h-12 bg-tierra-mate text-crema-organico rounded-2xl flex items-center justify-center mb-6"><MapPin size={24} /></div>
                      <h3 className="text-3xl font-black text-verde-marca uppercase tracking-tighter mb-4">Sucursal Benavidez</h3>
                      <p className="text-negro-carbon/60 font-medium mb-6">Av. Perón 4187, Local 5.</p>
                    </div>
                    <a href="https://maps.app.goo.gl/9zV1r8XU8YF9yR7u9" target="_blank" className="mt-8 py-4 bg-tierra-mate text-crema-organico rounded-2xl font-black uppercase text-xs tracking-[0.2em] text-center hover:bg-tierra-mate/90 transition-all">Google Maps</a>
                  </div>
                  <div className="md:w-1/2 h-64 md:h-auto min-h-[300px]">
                    <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3291.603383569429!2d-58.67936308477549!3d-34.42230678050853!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95ba285e2c56b731%3A0x6439997464399974!2sAv.%20Gral.%20Juan%20Domingo%20Per%C3%B3n%204187%2C%20Benavidez%2C%20Provincia%20de%20Buenos%20Aires!5e0!3m2!1ses-419!2sar!4v1700000000000!5m2!1ses-419!2sar" className="w-full h-full border-none opacity-80" loading="lazy"></iframe>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>
      )}

      {view === 'shop' && (
        <main className="max-w-7xl mx-auto px-4 py-20 animate-in fade-in slide-in-from-bottom-5 duration-500">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
            <div>
              <h2 className="text-6xl font-black text-verde-marca mb-3 tracking-tighter uppercase leading-none">Catálogo</h2>
              <p className="text-tierra-mate font-black text-xs tracking-[0.3em] uppercase">Frescura honesta, sin intermediarios</p>
            </div>
            <div className="flex flex-wrap gap-4">
              <select 
                className="px-6 py-4 bg-white border border-negro-carbon/10 rounded-3xl outline-none text-negro-carbon font-bold shadow-sm cursor-pointer uppercase text-xs tracking-widest"
                value={activeCategory}
                onChange={(e) => setActiveCategory(e.target.value as any)}
              >
                <option value="todos">Todo</option>
                <option value="frutas">Frutas</option>
                <option value="verduras">Verduras</option>
                <option value="almacen">Almacén</option>
                <option value="lacteos">Lácteos</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} onAddToCart={addToCart} />
            ))}
          </div>
        </main>
      )}

      {view === 'bolson' && <div className="animate-in fade-in duration-500"><BolsonBuilder onComplete={handleBolsonComplete} /></div>}

      {/* Cart Drawer */}
      {isCartOpen && (
        <>
          <div className="fixed inset-0 bg-negro-carbon/60 backdrop-blur-sm z-[100]" onClick={() => setIsCartOpen(false)} />
          <div className="fixed right-0 top-0 h-full w-full max-w-md bg-crema-organico z-[110] shadow-2xl flex flex-col p-6 animate-slide-in">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-black text-verde-marca uppercase tracking-tighter">Mi Pedido</h2>
              <button onClick={() => setIsCartOpen(false)} className="p-2 hover:bg-negro-carbon/5 rounded-full transition-colors"><X /></button>
            </div>

            <div className="flex-grow overflow-y-auto pr-2 custom-scrollbar space-y-6">
              {cart.map(item => (
                <div key={item.product.id} className="flex gap-4 group">
                  <div className="w-16 h-16 rounded-2xl overflow-hidden flex-shrink-0 shadow-sm border border-negro-carbon/5">
                    <img src={item.product.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  </div>
                  <div className="flex-grow">
                    <h4 className="font-black text-negro-carbon leading-tight uppercase text-sm tracking-tighter">{item.product.name}</h4>
                    <p className="text-xs text-negro-carbon/40 font-bold uppercase tracking-widest">${item.product.price} / {item.product.unit}</p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-[10px] font-black bg-verde-marca/5 text-verde-marca px-2.5 py-1 rounded-lg uppercase tracking-widest">x{item.quantity}</span>
                      <button onClick={() => removeFromCart(item.product.id)} className="text-[10px] font-black text-tierra-mate hover:text-red-600 transition-colors uppercase tracking-[0.2em]">Eliminar</button>
                    </div>
                  </div>
                </div>
              ))}

              {cart.length > 0 && (
                <div className="pt-8 border-t border-negro-carbon/5">
                  <h3 className="font-black text-[10px] uppercase tracking-[0.3em] mb-4 text-verde-marca">Método de Entrega</h3>
                  <div className="grid grid-cols-2 gap-3 mb-6">
                    <button 
                      onClick={() => setDeliveryMethod('retiro')}
                      className={`p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-1 ${deliveryMethod === 'retiro' ? 'border-verde-marca bg-white shadow-md ring-2 ring-verde-marca/20' : 'border-negro-carbon/5 bg-transparent opacity-60'}`}
                    >
                      <Store size={20} className={deliveryMethod === 'retiro' ? 'text-verde-marca' : 'text-negro-carbon'} />
                      <span className="text-[10px] font-black uppercase tracking-widest">Retiro</span>
                      <span className="text-[8px] font-black text-verde-vivo uppercase tracking-tighter">SIN MÍNIMO</span>
                    </button>
                    <button 
                      onClick={() => setDeliveryMethod('envio')}
                      className={`p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-1 ${deliveryMethod === 'envio' ? 'border-verde-marca bg-white shadow-md ring-2 ring-verde-marca/20' : 'border-negro-carbon/5 bg-transparent opacity-60'}`}
                    >
                      <Truck size={20} className={deliveryMethod === 'envio' ? 'text-verde-marca' : 'text-negro-carbon'} />
                      <span className="text-[10px] font-black uppercase tracking-widest">Envío</span>
                      <span className="text-[8px] font-black text-verde-vivo uppercase tracking-tighter">SIN MÍNIMO</span>
                    </button>
                  </div>

                  {deliveryMethod === 'retiro' ? (
                    <div className="space-y-3 animate-in fade-in slide-in-from-top-2">
                      <p className="text-[10px] font-black text-tierra-mate uppercase tracking-[0.3em]">Sucursal de retiro</p>
                      <div className="grid grid-cols-1 gap-2">
                        <label className={`flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition-all ${selectedPickup === 'pacheco' ? 'bg-white border-verde-marca shadow-sm ring-1 ring-verde-marca/10' : 'border-negro-carbon/5'}`}>
                          <input type="radio" checked={selectedPickup === 'pacheco'} onChange={() => setSelectedPickup('pacheco')} className="accent-verde-marca w-4 h-4" />
                          <div className="text-xs">
                            <p className="font-black text-negro-carbon uppercase tracking-tighter">Pacheco (Casa Central)</p>
                            <p className="text-negro-carbon/40 font-bold tracking-widest">Cabildo 676</p>
                          </div>
                        </label>
                        <label className={`flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition-all ${selectedPickup === 'benavidez' ? 'bg-white border-verde-marca shadow-sm ring-1 ring-verde-marca/10' : 'border-negro-carbon/5'}`}>
                          <input type="radio" checked={selectedPickup === 'benavidez'} onChange={() => setSelectedPickup('benavidez')} className="accent-verde-marca w-4 h-4" />
                          <div className="text-xs">
                            <p className="font-black text-negro-carbon uppercase tracking-tighter">Sucursal Benavidez</p>
                            <p className="text-negro-carbon/40 font-bold tracking-widest">Av. Perón 4187</p>
                          </div>
                        </label>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4 animate-in fade-in slide-in-from-top-2">
                      <p className="text-[10px] font-black text-tierra-mate uppercase tracking-[0.3em]">Zona de envío</p>
                      <select 
                        className="w-full p-4 bg-white border border-negro-carbon/10 rounded-2xl text-xs font-black outline-none shadow-sm cursor-pointer uppercase tracking-widest"
                        value={selectedZone?.id || ''}
                        onChange={(e) => setSelectedZone(SHIPPING_ZONES.find(z => z.id === e.target.value) || null)}
                      >
                        <option value="" disabled>Seleccionar zona...</option>
                        {SHIPPING_ZONES.map(zone => (
                          <option key={zone.id} value={zone.id}>{zone.name} (+${zone.cost})</option>
                        ))}
                      </select>
                      {selectedZone && (
                        <div className="p-4 bg-verde-marca/5 text-verde-marca rounded-2xl text-[10px] font-black border border-verde-marca/10 flex items-center gap-3 animate-in fade-in zoom-in-95">
                          <Info size={16} /> ENTREGAS: {selectedZone.days.join(', ').toUpperCase()}
                        </div>
                      )}
                    </div>
                  )}
                  
                  {deliveryMethod === 'envio' && !selectedZone && (
                    <div className="mt-8 p-5 bg-blue-50 text-blue-700 rounded-[2rem] flex items-start gap-3 border border-blue-100">
                      <MapPin className="flex-shrink-0 mt-0.5" size={18} />
                      <div className="text-[10px] font-black leading-relaxed uppercase tracking-widest">
                        POR FAVOR SELECCIONÁ TU ZONA PARA CALCULAR LA LOGÍSTICA.
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="pt-10 border-t border-negro-carbon/5 space-y-5">
              <div className="flex items-center justify-between text-[11px] font-black text-negro-carbon/30 uppercase tracking-[0.2em]">
                <span>Cosecha</span>
                <span>${subtotal}</span>
              </div>
              {shippingCost > 0 && (
                <div className="flex items-center justify-between text-[11px] font-black text-negro-carbon/30 uppercase tracking-[0.2em]">
                  <span>Logística</span>
                  <span>${shippingCost}</span>
                </div>
              )}
              <div className="flex items-center justify-between text-3xl font-black text-negro-carbon uppercase tracking-tighter">
                <span>Total</span>
                <span className="text-verde-marca">${total}</span>
              </div>
              
              <button 
                disabled={!isOrderValid}
                onClick={handleWhatsAppCheckout}
                className={`w-full py-6 rounded-[2.5rem] font-black text-lg transition-all flex items-center justify-center gap-3 shadow-2xl uppercase tracking-[0.2em] ${!isOrderValid ? 'bg-slate-200 text-slate-400 cursor-not-allowed shadow-none' : 'bg-verde-marca text-crema-organico hover:bg-verde-marca/90 active:scale-95 shadow-verde-marca/20'}`}
              >
                <Phone size={22} strokeWidth={3} /> {deliveryMethod === 'retiro' ? 'Finalizar Retiro' : 'Finalizar Pedido'}
              </button>
              <p className="text-center text-[9px] font-black text-tierra-mate uppercase tracking-[0.4em] opacity-60">Pago y coordinación vía WhatsApp</p>
            </div>
          </div>
        </>
      )}

      {/* Footer */}
      <footer className="bg-negro-carbon text-crema-organico/40 py-28 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-20">
          <div className="col-span-1">
             <div className="flex items-center mb-10 cursor-pointer group" onClick={() => { setView('home'); window.scrollTo(0,0); }}>
                <img 
                  src={LOGO_URL} 
                  alt="Más Orgánicos" 
                  className="h-14 w-auto object-contain brightness-0 invert opacity-90 group-hover:opacity-100 transition-opacity"
                />
              </div>
              <p className="text-sm leading-relaxed mb-10 font-medium italic">Honestidad del campo a tu hogar desde 2018.</p>
              <div className="flex gap-5">
                <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" className="w-12 h-12 bg-verde-marca/20 rounded-2xl flex items-center justify-center text-verde-vivo border border-verde-vivo/20 hover:bg-verde-marca/40 transition-colors"><Phone size={20} /></a>
              </div>
          </div>
          <div>
            <h4 className="text-crema-organico font-black mb-10 uppercase text-xs tracking-[0.4em]">Sucursales</h4>
            <div className="space-y-10 text-sm">
              <div className="group">
                <p className="text-crema-organico font-black uppercase text-xs tracking-widest mb-2">Pacheco</p>
                <p className="font-medium text-crema-organico/60">Cabildo 676, Gral. Pacheco</p>
              </div>
              <div className="group">
                <p className="text-crema-organico font-black uppercase text-xs tracking-widest mb-2">Benavidez</p>
                <p className="font-medium text-crema-organico/60">Av. Perón 4187, Local 5</p>
              </div>
            </div>
          </div>
          <div>
            <h4 className="text-crema-organico font-black mb-10 uppercase text-xs tracking-[0.4em]">Tienda</h4>
            <ul className="space-y-6 text-[10px] font-black uppercase tracking-[0.3em]">
              <li><button onClick={() => { setView('shop'); window.scrollTo(0, 0); }} className="hover:text-verde-vivo transition-colors">Catálogo</button></li>
              <li><button onClick={() => { setView('bolson'); window.scrollTo(0, 0); }} className="hover:text-verde-vivo transition-colors">Bolsón DIY</button></li>
            </ul>
          </div>
          <div>
            <h4 className="text-crema-organico font-black mb-10 uppercase text-xs tracking-[0.4em]">Novedades</h4>
            <p className="text-sm mb-8 font-medium italic">Cosechas de la semana.</p>
            <form className="flex gap-3" onSubmit={(e) => { e.preventDefault(); alert('¡Gracias!'); }}>
              <input required type="email" placeholder="TU EMAIL" className="bg-crema-organico/5 border border-crema-organico/10 rounded-2xl px-5 py-4 text-crema-organico text-[10px] font-black tracking-widest w-full outline-none focus:border-verde-vivo transition-all" />
              <button className="bg-verde-marca text-crema-organico px-6 rounded-2xl font-black hover:bg-verde-vivo transition-all uppercase text-[10px] tracking-widest shadow-xl">OK</button>
            </form>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-28 pt-10 border-t border-crema-organico/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] font-black uppercase tracking-[0.4em]">
          <p>© 2024 Más Orgánicos.</p>
        </div>
      </footer>

      <style>{`
        @keyframes slide-in {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
        .animate-slide-in {
          animation: slide-in 0.5s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .mask-gradient {
          mask-image: linear-gradient(to left, black 60%, transparent 100%);
          -webkit-mask-image: linear-gradient(to left, black 60%, transparent 100%);
        }
      `}</style>
    </div>
  );
};

export default App;
