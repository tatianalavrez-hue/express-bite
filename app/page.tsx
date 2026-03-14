'use client';

import { useState, useEffect } from 'react';
import { Product } from '@/domain/entities/Product';
import { Order } from '@/domain/entities/Order';
import ProductCard from '@/components/ProductCard';
import OrderList from '@/components/OrderList';
import { Coffee, ShoppingBasket, Home, ReceiptText, Heart, User, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function HomePage() {
  // State for products and orders
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isOrdering, setIsOrdering] = useState(false);

  // Parte 1: Consumo de datos (GET) y renderizado
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [productsRes, ordersRes] = await Promise.all([
          fetch('/api/products'),
          fetch('/api/orders')
        ]);

        if (!productsRes.ok || !ordersRes.ok) {
          throw new Error('Error al obtener datos de la API');
        }

        const [productsData, ordersData] = await Promise.all([
          productsRes.json(),
          ordersRes.json()
        ]);

        setProducts(productsData);
        setOrders(ordersData);
      } catch (error) {
        console.error('Error en fetchData:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  // Parte 2: Mutación de datos (POST) y actualización del estado
  const handleOrder = async (product: Product) => {
    setIsOrdering(true);
    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          productId: product.id,
          productName: product.name,
        }),
      });

      if (!response.ok) {
        throw new Error('Error al crear el pedido');
      }

      const newOrder: Order = await response.json();
      
      // Actualización instantánea del estado local
      setOrders(prev => [newOrder, ...prev]);
    } catch (error) {
      console.error('Error en handleOrder:', error);
      alert('No se pudo procesar el pedido. Intente nuevamente.');
    } finally {
      setIsOrdering(false);
    }
  };

  // Filtrar pedidos activos (no entregados)
  const activeOrders = orders.filter(order => order.status !== 'delivered');

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-white dark:bg-slate-900 gap-4">
        <Loader2 className="animate-spin size-12 text-emerald-500" />
        <p className="text-slate-500 font-medium animate-pulse">Cargando Express-Bite...</p>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto min-h-screen flex flex-col bg-white dark:bg-slate-900 shadow-xl relative">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-100 dark:border-slate-800 p-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-emerald-500/20 p-2 rounded-lg">
            <Coffee className="text-emerald-500 size-6" />
          </div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">Express-Bite</h1>
        </div>
        <div className="bg-slate-50 dark:bg-slate-800 px-3 py-1.5 rounded-full border border-slate-100 dark:border-slate-700">
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            Espera: <span className="text-emerald-500">{activeOrders.length} pedidos</span>
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-4 space-y-8 pb-32">
        {/* Products Section */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Nuestros Productos</h2>
            <span className="text-[10px] font-bold text-pink-600 bg-pink-50 px-2 py-1 rounded-full uppercase tracking-wider">
              Populares
            </span>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {products.map((product) => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onOrder={() => handleOrder(product)} 
              />
            ))}
          </div>
        </section>

        {/* Orders Section */}
        <section className="space-y-4">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">Mi Pedido</h2>
          <AnimatePresence mode="popLayout">
            <OrderList orders={activeOrders} />
          </AnimatePresence>
        </section>
      </main>

      {/* Navigation Bar */}
      <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white/90 dark:bg-slate-900/90 backdrop-blur-lg border-t border-slate-100 dark:border-slate-800 px-6 py-3 pb-8 flex justify-between items-center z-20">
        <button className="flex flex-col items-center gap-1 text-emerald-500">
          <Home className="size-6" />
          <span className="text-[10px] font-bold">Inicio</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-slate-400">
          <ReceiptText className="size-6" />
          <span className="text-[10px] font-bold">Pedidos</span>
        </button>
        
        <div className="relative -mt-12">
          <button 
            disabled={isOrdering}
            className={`bg-emerald-500 size-14 rounded-full flex items-center justify-center text-white shadow-lg shadow-emerald-500/40 border-4 border-white dark:border-slate-900 transition-all ${isOrdering ? 'opacity-50 scale-90' : 'hover:scale-110 active:scale-95'}`}
          >
            {isOrdering ? <Loader2 className="animate-spin size-7" /> : <ShoppingBasket className="size-7" />}
          </button>
        </div>

        <button className="flex flex-col items-center gap-1 text-slate-400">
          <Heart className="size-6" />
          <span className="text-[10px] font-bold">Favoritos</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-slate-400">
          <User className="size-6" />
          <span className="text-[10px] font-bold">Perfil</span>
        </button>
      </nav>
    </div>
  );
}
