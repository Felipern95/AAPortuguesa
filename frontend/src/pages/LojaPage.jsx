import React, { useState } from 'react';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { useCart } from '../context/CartContext';
import { shopProducts } from '../data/mockData';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { ShoppingBag, Filter, Star } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '../components/ui/dialog';

const LojaPage = () => {
  const { addToCart } = useCart();
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');

  const categories = ['all', 'Uniformes', 'Treino', 'Acessórios', 'Retrô'];
  
  const filteredProducts = categoryFilter === 'all' 
    ? shopProducts 
    : shopProducts.filter(p => p.category === categoryFilter);

  const handleAddToCart = () => {
    if (selectedProduct && selectedSize) {
      addToCart(selectedProduct, selectedSize);
      setSelectedProduct(null);
      setSelectedSize('');
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section */}
      <div className="relative h-80 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1556821840-3a63f95609a7')`
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/80"></div>
        </div>
        <div className="relative z-10 container mx-auto px-4 h-full flex items-center justify-center text-center">
          <div>
            <div className="flex items-center justify-center mb-4">
              <ShoppingBag className="h-8 w-8 text-green-400 mr-3" />
              <span className="text-green-400 font-bold text-sm tracking-wider uppercase">Loja Oficial</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-white mb-6">
              Vista as <span className="bg-gradient-to-r from-green-400 to-red-400 bg-clip-text text-transparent">Cores</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Produtos oficiais da Portuguesa-RJ com qualidade e tradição
            </p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-gray-50 py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center space-x-4">
              <Filter className="h-5 w-5 text-gray-600" />
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <Button
                    key={cat}
                    onClick={() => setCategoryFilter(cat)}
                    variant={categoryFilter === cat ? "default" : "outline"}
                    className={categoryFilter === cat ? "bg-gradient-to-r from-green-600 to-red-600 text-white" : ""}
                  >
                    {cat === 'all' ? 'Todos' : cat}
                  </Button>
                ))}
              </div>
            </div>
            <div className="text-gray-600">
              <strong>{filteredProducts.length}</strong> produtos encontrados
            </div>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredProducts.map((product) => (
            <Card
              key={product.id}
              className="group overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 cursor-pointer"
              onClick={() => setSelectedProduct(product)}
            >
              {/* Product Image */}
              <div className="relative h-64 overflow-hidden bg-gray-100">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                {/* Featured Badge */}
                {product.featured && (
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-gradient-to-r from-green-600 to-red-600 text-white font-bold">
                      <Star className="h-3 w-3 mr-1 fill-white" />
                      Destaque
                    </Badge>
                  </div>
                )}

                {/* Stock Badge */}
                {product.stock < 20 && (
                  <div className="absolute top-4 right-4">
                    <Badge variant="destructive" className="font-bold">
                      Últimas unidades!
                    </Badge>
                  </div>
                )}
              </div>

              <CardContent className="p-6">
                <div className="mb-2">
                  <Badge variant="outline" className="text-xs">
                    {product.category}
                  </Badge>
                </div>
                
                <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-green-600 transition-colors duration-300">
                  {product.name}
                </h3>
                
                <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                  {product.description}
                </p>

                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-black text-green-600">
                      R$ {product.price.toFixed(2)}
                    </div>
                    <div className="text-xs text-gray-500">
                      Em estoque: {product.stock}
                    </div>
                  </div>
                  <Button 
                    size="sm"
                    className="bg-gradient-to-r from-green-600 to-red-600 hover:from-green-700 hover:to-red-700 text-white"
                  >
                    Comprar
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <Dialog open={!!selectedProduct} onOpenChange={() => setSelectedProduct(null)}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold">{selectedProduct.name}</DialogTitle>
            </DialogHeader>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  className="w-full h-96 object-cover rounded-lg"
                />
              </div>
              <div className="space-y-6">
                <div>
                  <Badge className="bg-gray-100 text-gray-900">{selectedProduct.category}</Badge>
                </div>
                
                <div>
                  <div className="text-4xl font-black text-green-600 mb-2">
                    R$ {selectedProduct.price.toFixed(2)}
                  </div>
                  <p className="text-gray-600">{selectedProduct.description}</p>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Tamanho *
                  </label>
                  <Select value={selectedSize} onValueChange={setSelectedSize}>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione o tamanho" />
                    </SelectTrigger>
                    <SelectContent>
                      {selectedProduct.sizes.map((size) => (
                        <SelectItem key={size} value={size}>
                          {size}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <div className={`w-3 h-3 rounded-full ${
                    selectedProduct.stock > 20 ? 'bg-green-500' : 'bg-orange-500'
                  }`}></div>
                  <span>{selectedProduct.stock} unidades disponíveis</span>
                </div>

                <Button
                  onClick={handleAddToCart}
                  disabled={!selectedSize}
                  className="w-full bg-gradient-to-r from-green-600 to-red-600 hover:from-green-700 hover:to-red-700 text-white font-bold py-6 text-lg"
                >
                  <ShoppingBag className="mr-2 h-5 w-5" />
                  Adicionar ao Carrinho
                </Button>

                <div className="border-t pt-4 space-y-2 text-sm text-gray-600">
                  <p>✓ Produto oficial Portuguesa-RJ</p>
                  <p>✓ Entrega para todo o Brasil</p>
                  <p>✓ Troca grátis em até 30 dias</p>
                  <p>✓ Parcelamento em até 6x sem juros</p>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      <Footer />
    </div>
  );
};

export default LojaPage;