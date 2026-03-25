import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { RadioGroup, RadioGroupItem } from '../components/ui/radio-group';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { CreditCard, QrCode, ShoppingBag, Check, Lock } from 'lucide-react';
import { useToast } from '../hooks/use-toast';
import { useCart } from '../context/CartContext';

const CheckoutPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { toast } = useToast();
  const { getCartTotal, cartItems, clearCart } = useCart();
  
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    cpf: '',
    cardNumber: '',
    cardName: '',
    expiryDate: '',
    cvv: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Mock Stripe integration
    toast({
      title: "Processando pagamento...",
      description: "Sua compra está sendo processada.",
    });

    // Simulate payment processing
    setTimeout(() => {
      toast({
        title: "Pagamento confirmado!",
        description: "Seu pedido foi realizado com sucesso via " + (paymentMethod === 'card' ? 'Cartão de Crédito' : 'PIX') + ".",
      });
      clearCart();
      navigate('/');
    }, 2000);
  };

  const total = location.state?.amount || getCartTotal();

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-8">
              <ShoppingBag className="h-12 w-12 text-green-600 mx-auto mb-4" />
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Finalizar Compra</h1>
              <p className="text-gray-600">Complete seus dados para finalizar o pagamento</p>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="grid md:grid-cols-3 gap-8">
                {/* Left Side - Form */}
                <div className="md:col-span-2 space-y-6">
                  {/* Personal Info */}
                  <Card className="border-0 shadow-lg">
                    <CardContent className="p-6">
                      <h2 className="text-xl font-bold text-gray-900 mb-6">Dados Pessoais</h2>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label>Nome Completo *</Label>
                          <Input
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            placeholder="Seu nome completo"
                          />
                        </div>
                        <div>
                          <Label>CPF *</Label>
                          <Input
                            name="cpf"
                            value={formData.cpf}
                            onChange={handleChange}
                            required
                            placeholder="000.000.000-00"
                          />
                        </div>
                        <div>
                          <Label>Email *</Label>
                          <Input
                            name="email"
                            type="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            placeholder="seu@email.com"
                          />
                        </div>
                        <div>
                          <Label>Telefone *</Label>
                          <Input
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            required
                            placeholder="(00) 00000-0000"
                          />
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Payment Method */}
                  <Card className="border-0 shadow-lg">
                    <CardContent className="p-6">
                      <h2 className="text-xl font-bold text-gray-900 mb-6">Método de Pagamento</h2>
                      
                      <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod} className="space-y-4">
                        <div className="flex items-center space-x-3 p-4 border-2 rounded-lg cursor-pointer hover:border-green-600 transition-colors" onClick={() => setPaymentMethod('card')}>
                          <RadioGroupItem value="card" id="card" />
                          <Label htmlFor="card" className="flex items-center cursor-pointer w-full">
                            <CreditCard className="h-6 w-6 text-green-600 mr-3" />
                            <div>
                              <p className="font-semibold text-gray-900">Cartão de Crédito</p>
                              <p className="text-sm text-gray-500">Parcele em até 6x sem juros</p>
                            </div>
                          </Label>
                        </div>

                        <div className="flex items-center space-x-3 p-4 border-2 rounded-lg cursor-pointer hover:border-green-600 transition-colors" onClick={() => setPaymentMethod('pix')}>
                          <RadioGroupItem value="pix" id="pix" />
                          <Label htmlFor="pix" className="flex items-center cursor-pointer w-full">
                            <QrCode className="h-6 w-6 text-green-600 mr-3" />
                            <div>
                              <p className="font-semibold text-gray-900">PIX</p>
                              <p className="text-sm text-gray-500">Aprovação imediata</p>
                            </div>
                          </Label>
                        </div>
                      </RadioGroup>

                      {/* Card Details */}
                      {paymentMethod === 'card' && (
                        <div className="mt-6 space-y-4">
                          <div>
                            <Label>Número do Cartão *</Label>
                            <Input
                              name="cardNumber"
                              value={formData.cardNumber}
                              onChange={handleChange}
                              required
                              placeholder="0000 0000 0000 0000"
                              maxLength="19"
                            />
                          </div>
                          <div>
                            <Label>Nome no Cartão *</Label>
                            <Input
                              name="cardName"
                              value={formData.cardName}
                              onChange={handleChange}
                              required
                              placeholder="Nome como está no cartão"
                            />
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <Label>Validade *</Label>
                              <Input
                                name="expiryDate"
                                value={formData.expiryDate}
                                onChange={handleChange}
                                required
                                placeholder="MM/AA"
                                maxLength="5"
                              />
                            </div>
                            <div>
                              <Label>CVV *</Label>
                              <Input
                                name="cvv"
                                value={formData.cvv}
                                onChange={handleChange}
                                required
                                placeholder="123"
                                maxLength="4"
                              />
                            </div>
                          </div>
                        </div>
                      )}

                      {/* PIX Info */}
                      {paymentMethod === 'pix' && (
                        <div className="mt-6 bg-green-50 p-4 rounded-lg">
                          <p className="text-sm text-gray-700 mb-2">
                            Após confirmar o pedido, você receberá um QR Code para realizar o pagamento via PIX.
                          </p>
                          <p className="text-sm text-gray-700">
                            O pagamento é processado instantaneamente.
                          </p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </div>

                {/* Right Side - Summary */}
                <div>
                  <Card className="border-0 shadow-lg sticky top-24">
                    <CardContent className="p-6">
                      <h2 className="text-xl font-bold text-gray-900 mb-6">Resumo do Pedido</h2>
                      
                      {cartItems.length > 0 && (
                        <div className="space-y-3 mb-6 max-h-48 overflow-y-auto">
                          {cartItems.map((item) => (
                            <div key={item.id + '-' + item.selectedSize} className="flex items-center justify-between text-sm">
                              <div>
                                <p className="font-semibold text-gray-900">{item.name}</p>
                                <p className="text-gray-500">Tam: {item.selectedSize} \u2022 Qtd: {item.quantity}</p>
                              </div>
                              <p className="font-semibold text-gray-900">
                                R$ {(item.price * item.quantity).toFixed(2)}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}

                      <div className="border-t pt-4 space-y-3">
                        <div className="flex justify-between text-gray-700">
                          <span>Subtotal</span>
                          <span>R$ {total.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-gray-700">
                          <span>Frete</span>
                          <span className="text-green-600 font-semibold">Grátis</span>
                        </div>
                        <div className="border-t pt-3 flex justify-between text-lg font-bold">
                          <span>Total</span>
                          <span className="text-green-600">R$ {total.toFixed(2)}</span>
                        </div>
                      </div>

                      <Button
                        type="submit"
                        className="w-full mt-6 bg-gradient-to-r from-green-600 to-red-600 hover:from-green-700 hover:to-red-700 text-white font-bold py-6 text-lg"
                      >
                        <Lock className="mr-2 h-5 w-5" />
                        Finalizar Compra
                      </Button>

                      <div className="mt-4 flex items-center justify-center space-x-2 text-sm text-gray-500">
                        <Check className="h-4 w-4 text-green-600" />
                        <span>Pagamento 100% seguro</span>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default CheckoutPage;