import Layout from "@/components/Layout";
import { ChatInterface } from "@/components/ChatInterface";
import { ProductCard } from "@/components/ProductCard";
import { MOCK_PRODUCTS } from "@/lib/mockData";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import { Link } from "wouter";

export default function HomePage() {
  const featuredProducts = MOCK_PRODUCTS.slice(0, 3);

  return (
    <Layout>
      <div className="space-y-12">
        {/* Welcome Section */}
        <section className="relative overflow-hidden rounded-3xl bg-slate-900 text-white p-8 md:p-12">
           <div className="absolute inset-0 bg-gradient-to-r from-primary to-purple-800 opacity-90" />
           <div className="relative z-10 max-w-2xl">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-3 py-1 text-xs font-medium mb-4 text-emerald-300">
                <span className="flex h-2 w-2 rounded-full bg-emerald-400"></span>
                System Online
              </div>
              <h1 className="font-heading text-4xl md:text-5xl font-bold mb-4 leading-tight">
                Your Personal AI Shopping Concierge
              </h1>
              <p className="text-lg text-slate-100/90 mb-8 leading-relaxed max-w-xl">
                Experience the power of RAG-enabled shopping. Ask natural questions, get real-time stock updates, and find exactly what you need in seconds.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button className="bg-white text-primary hover:bg-slate-100 border-0 h-11 px-6 text-base font-semibold">
                  Start Chatting
                </Button>
                <Link href="/products">
                  <Button variant="outline" className="text-white border-white/20 hover:bg-white/10 h-11 px-6">
                    Browse Inventory
                  </Button>
                </Link>
              </div>
           </div>
           
           {/* Abstract Decorative Elements */}
           <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/4 w-96 h-96 bg-purple-500 rounded-full blur-[120px] opacity-40"></div>
           <div className="absolute bottom-0 right-20 w-64 h-64 bg-primary rounded-full blur-[100px] opacity-40"></div>
        </section>

        {/* AI Chat Section */}
        <section className="scroll-mt-20">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-heading font-bold text-slate-900">Concierge Chat</h2>
              <p className="text-slate-500">Ask about products, availability, or recommendations.</p>
            </div>
            <Sparkles className="h-6 w-6 text-primary hidden md:block" />
          </div>
          <ChatInterface />
        </section>

        {/* Featured Products */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-heading font-bold text-slate-900">Trending Now</h2>
            <Link href="/products">
              <Button variant="ghost" className="text-primary hover:text-primary/80">
                View All <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      </div>
    </Layout>
  );
}
