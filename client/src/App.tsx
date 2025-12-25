import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { CartProvider } from "@/lib/cart-context";
import { Layout } from "@/components/layout";

import { Home } from "@/pages/home";
import { ProductDetail } from "@/pages/product-detail";
import { Cart } from "@/pages/cart";
import { Checkout } from "@/pages/checkout";
import { products } from "@/lib/products";
import { ProductCard } from "@/components/product-card";

import NotFound from "@/pages/not-found";

// Reusable collection page component
function Collection({ category }: { category?: "men" | "women" | "accessories" }) {
  const filtered = category ? products.filter(p => p.category === category) : products;
  
  return (
    <div className="pt-32 pb-20 px-6 container mx-auto">
      <h1 className="text-5xl md:text-7xl font-serif text-white mb-12 capitalize text-center">
        {category ? category : "All Collections"}
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/product/:id" component={ProductDetail} />
      <Route path="/cart" component={Cart} />
      <Route path="/checkout" component={Checkout} />
      
      <Route path="/men">
        <Collection category="men" />
      </Route>
      <Route path="/women">
        <Collection category="women" />
      </Route>
      <Route path="/accessories">
        <Collection category="accessories" />
      </Route>
      <Route path="/collections">
        <Collection />
      </Route>

      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <CartProvider>
        <TooltipProvider>
          <Layout>
            <Router />
          </Layout>
          <Toaster />
        </TooltipProvider>
      </CartProvider>
    </QueryClientProvider>
  );
}

export default App;
