import React, { useState } from 'react';
import { ShoppingBag, Search, Filter, Star, Share2, Plus, Info, Check, Sparkles, Flame, Eye } from 'lucide-react';
import { Product, ProductCategory } from '../types';

interface ProductStoreProps {
  products: Product[];
  onAddToCart: (product: Product, selectedFlavor?: string, selectedSize?: string) => void;
  onShareProduct: (product: Product) => void;
}

export const ProductStore: React.FC<ProductStoreProps> = ({
  products,
  onAddToCart,
  onShareProduct,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('todos');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<'populares' | 'menor-preco' | 'maior-preco'>('populares');
  const [selectedProductModal, setSelectedProductModal] = useState<Product | null>(null);
  const [chosenFlavor, setChosenFlavor] = useState<string>('');
  const [chosenSize, setChosenSize] = useState<string>('');

  const categoryTabs = [
    { id: 'todos', label: 'Todos os Produtos' },
    { id: 'whey', label: 'Whey Protein' },
    { id: 'creatine', label: 'Creatina' },
    { id: 'bars', label: 'Barrinhas' },
    { id: 'preworkout', label: 'Pré-Treinos' },
    { id: 'accessories', label: 'Acessórios & Roupas' },
  ];

  // Filtering
  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === 'todos'
        ? true
        : selectedCategory === 'accessories'
        ? product.category === 'accessories' || product.category === 'apparel'
        : product.category === selectedCategory;

    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  // Sorting
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'menor-preco') return a.price - b.price;
    if (sortBy === 'maior-preco') return b.price - a.price;
    return b.rating - a.rating;
  });

  const handleOpenDetailModal = (prod: Product) => {
    setSelectedProductModal(prod);
    setChosenFlavor(prod.options?.flavors?.[0] || '');
    setChosenSize(prod.options?.sizes?.[0] || prod.options?.weights?.[0] || '');
  };

  return (
    <section id="loja" className="py-20 bg-[#0c0c0c] text-[#f5f2ed] border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div>
            <span className="text-[#d4ff00] text-xs font-bold uppercase tracking-[0.3em] mb-2 block">
              Loja Titan Academy
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif italic text-white">
              Suplementação & Performance
            </h2>
            <p className="text-white/60 text-xs sm:text-sm mt-1 max-w-xl font-light">
              Whey Isolate, Creatina pura e acessórios com entrega em armário ou balcão.
            </p>
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-white/40" />
            <input
              type="text"
              placeholder="Buscar Whey, Creatina, Barra..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#141414] border border-white/10 rounded-sm pl-10 pr-4 py-2.5 text-xs text-white placeholder-white/30 focus:outline-none focus:border-[#d4ff00] transition-colors"
            />
          </div>
        </div>

        {/* Category Tabs & Sorting */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 mb-8 pb-6 border-b border-white/10">
          <div className="flex flex-wrap gap-2">
            {categoryTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedCategory(tab.id)}
                className={`px-4 py-2 text-xs uppercase tracking-widest font-bold transition-all cursor-pointer ${
                  selectedCategory === tab.id
                    ? 'bg-[#d4ff00] text-black'
                    : 'bg-[#141414] text-white/60 hover:text-white border border-white/10'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 self-end lg:self-auto text-xs uppercase tracking-wider">
            <span className="text-white/40">Ordenar:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-[#141414] text-white border border-white/10 px-3 py-1.5 text-xs focus:outline-none focus:border-[#d4ff00]"
            >
              <option value="populares">Mais Populares</option>
              <option value="menor-preco">Menor Preço</option>
              <option value="maior-preco">Maior Preço</option>
            </select>
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {sortedProducts.map((product) => {
            const hasDiscount = product.originalPrice && product.originalPrice > product.price;

            return (
              <div
                key={product.id}
                className="bg-[#141414] border border-white/5 hover:border-[#d4ff00]/50 transition-all duration-300 flex flex-col justify-between overflow-hidden group"
              >
                <div>
                  {/* Image Header Container */}
                  <div className="relative aspect-square bg-[#1a1a1a] p-4 flex items-center justify-center">
                    {product.badge && (
                      <span className="absolute top-3 left-3 bg-[#d4ff00] text-black font-bold px-2 py-0.5 text-[9px] uppercase tracking-wider z-10">
                        {product.badge}
                      </span>
                    )}

                    {hasDiscount && (
                      <span className="absolute top-3 right-3 bg-white text-black font-mono font-bold px-1.5 py-0.5 text-[9px] z-10">
                        -{Math.round(((product.originalPrice! - product.price) / product.originalPrice!) * 100)}%
                      </span>
                    )}

                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />

                    {/* Quick View Button Overlay */}
                    <button
                      onClick={() => handleOpenDetailModal(product)}
                      className="absolute inset-x-4 bottom-4 bg-black/90 text-white text-[10px] font-bold uppercase tracking-widest py-2 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-1.5 border border-white/20 cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5 text-[#d4ff00]" />
                      <span>Ver Tabela & Sabores</span>
                    </button>
                  </div>

                  {/* Body Content */}
                  <div className="p-5 space-y-2">
                    <div className="flex items-center justify-between text-[10px] uppercase tracking-wider text-white/40">
                      <span className="font-bold text-[#d4ff00]">
                        {product.category}
                      </span>
                      <div className="flex items-center gap-1 text-[#d4ff00]">
                        <Star className="w-3 h-3 fill-current" />
                        <span className="font-mono font-bold">{product.rating}</span>
                      </div>
                    </div>

                    <h3
                      onClick={() => handleOpenDetailModal(product)}
                      className="font-bold text-xs uppercase tracking-tight text-white line-clamp-2 hover:text-[#d4ff00] cursor-pointer transition-colors leading-snug"
                    >
                      {product.name}
                    </h3>

                    <p className="text-[11px] text-white/50 line-clamp-2 font-light leading-relaxed">
                      {product.description}
                    </p>
                  </div>
                </div>

                {/* Price & Add to Cart Footer */}
                <div className="p-5 pt-0 space-y-3">
                  <div className="flex items-baseline gap-2">
                    <span className="text-base font-mono text-[#d4ff00]">
                      R$ {product.price.toFixed(2).replace('.', ',')}
                    </span>
                    {hasDiscount && (
                      <span className="text-[11px] font-mono text-white/30 line-through">
                        R$ {product.originalPrice?.toFixed(2).replace('.', ',')}
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-5 gap-2">
                    <button
                      onClick={() => onAddToCart(product)}
                      className="col-span-4 bg-[#d4ff00] hover:bg-[#c2ed00] text-black font-bold py-2.5 px-3 text-[10px] uppercase tracking-widest flex items-center justify-center gap-1 transition-all cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Adicionar</span>
                    </button>

                    <button
                      onClick={() => onShareProduct(product)}
                      className="col-span-1 bg-[#1a1a1a] hover:bg-[#222] text-white/60 hover:text-[#d4ff00] border border-white/10 flex items-center justify-center transition-colors cursor-pointer"
                      title="Compartilhar produto"
                    >
                      <Share2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

        {sortedProducts.length === 0 && (
          <div className="text-center py-16 text-white/50 space-y-3">
            <p className="text-xs uppercase tracking-wider font-bold">Nenhum produto encontrado para a busca.</p>
            <button
              onClick={() => {
                setSelectedCategory('todos');
                setSearchQuery('');
              }}
              className="text-xs text-[#d4ff00] underline font-bold uppercase tracking-widest"
            >
              Limpar filtros e ver todos
            </button>
          </div>
        )}

      </div>

      {/* Product Detail Modal */}
      {selectedProductModal && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-[#111111] border border-white/10 max-w-2xl w-full p-6 sm:p-8 space-y-6 relative text-[#f5f2ed] my-8">
            <button
              onClick={() => setSelectedProductModal(null)}
              className="absolute top-4 right-4 text-white/60 hover:text-white p-2 bg-[#1a1a1a] border border-white/10 cursor-pointer"
            >
              ✕
            </button>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-[#181818] p-4 flex items-center justify-center border border-white/5">
                <img
                  src={selectedProductModal.image}
                  alt={selectedProductModal.name}
                  className="max-h-56 object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="space-y-4">
                <span className="text-[9px] font-bold uppercase tracking-widest text-black bg-[#d4ff00] px-2.5 py-1">
                  {selectedProductModal.category}
                </span>

                <h3 className="text-lg font-serif italic text-white">{selectedProductModal.name}</h3>

                <p className="text-xs text-white/70 font-light leading-relaxed">
                  {selectedProductModal.description}
                </p>

                <div className="text-2xl font-mono text-[#d4ff00]">
                  R$ {selectedProductModal.price.toFixed(2).replace('.', ',')}
                </div>

                {/* Flavor Options */}
                {selectedProductModal.options?.flavors && (
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase tracking-wider font-bold text-white/60 block">Sabor:</label>
                    <div className="flex flex-wrap gap-2">
                      {selectedProductModal.options.flavors.map((flv) => (
                        <button
                          key={flv}
                          onClick={() => setChosenFlavor(flv)}
                          className={`px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                            chosenFlavor === flv
                              ? 'bg-[#d4ff00] text-black font-bold'
                              : 'bg-[#181818] text-white/70 border border-white/10 hover:border-white/30'
                          }`}
                        >
                          {flv}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Size / Weight Options */}
                {(selectedProductModal.options?.sizes || selectedProductModal.options?.weights) && (
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase tracking-wider font-bold text-white/60 block">Tamanho / Peso:</label>
                    <div className="flex flex-wrap gap-2">
                      {(selectedProductModal.options.sizes || selectedProductModal.options.weights)?.map((sz) => (
                        <button
                          key={sz}
                          onClick={() => setChosenSize(sz)}
                          className={`px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                            chosenSize === sz
                              ? 'bg-[#d4ff00] text-black font-bold'
                              : 'bg-[#181818] text-white/70 border border-white/10 hover:border-white/30'
                          }`}
                        >
                          {sz}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Nutrition Facts Table if present */}
            {selectedProductModal.nutritionInfo && (
              <div className="bg-[#181818] p-4 border border-white/10 space-y-2">
                <h4 className="text-[10px] font-bold uppercase tracking-widest text-[#d4ff00] flex items-center gap-1">
                  <Info className="w-3.5 h-3.5" />
                  <span>Tabela Nutricional (Porção de {selectedProductModal.nutritionInfo.portion})</span>
                </h4>
                <div className="grid grid-cols-4 gap-2 text-center text-xs pt-2 border-t border-white/10 font-mono">
                  <div className="bg-[#0c0c0c] p-2 border border-white/5">
                    <span className="text-[9px] text-white/40 block uppercase">Proteínas</span>
                    <span className="font-bold text-white">{selectedProductModal.nutritionInfo.protein}</span>
                  </div>
                  <div className="bg-[#0c0c0c] p-2 border border-white/5">
                    <span className="text-[9px] text-white/40 block uppercase">Carbos</span>
                    <span className="font-bold text-white">{selectedProductModal.nutritionInfo.carbs}</span>
                  </div>
                  <div className="bg-[#0c0c0c] p-2 border border-white/5">
                    <span className="text-[9px] text-white/40 block uppercase">Gorduras</span>
                    <span className="font-bold text-white">{selectedProductModal.nutritionInfo.fats}</span>
                  </div>
                  <div className="bg-[#0c0c0c] p-2 border border-white/5">
                    <span className="text-[9px] text-white/40 block uppercase">Calorias</span>
                    <span className="font-bold text-[#d4ff00]">{selectedProductModal.nutritionInfo.calories}</span>
                  </div>
                </div>
              </div>
            )}

            {/* Modal Actions */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                onClick={() => {
                  onAddToCart(selectedProductModal, chosenFlavor, chosenSize);
                  setSelectedProductModal(null);
                }}
                className="flex-1 bg-[#d4ff00] hover:bg-[#c2ed00] text-black font-bold py-3.5 px-6 text-xs uppercase tracking-widest flex items-center justify-center gap-2 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Adicionar ao Carrinho</span>
              </button>

              <button
                onClick={() => onShareProduct(selectedProductModal)}
                className="bg-[#181818] hover:bg-[#222] text-white/80 border border-white/20 py-3.5 px-5 text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 cursor-pointer"
              >
                <Share2 className="w-4 h-4 text-[#d4ff00]" />
                <span>Compartilhar</span>
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
};
