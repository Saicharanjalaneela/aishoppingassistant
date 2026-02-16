import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Product } from "@/lib/mockData";
import { ShoppingCart, Check, XCircle } from "lucide-react";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const inStock = product.stock > 0;

  return (
    <Card className="group overflow-hidden border-slate-100 bg-white hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 h-full flex flex-col">
      <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
        <img 
          src={product.image_url} 
          alt={product.name} 
          className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 right-3">
          {inStock ? (
            <Badge className="bg-emerald-500/90 hover:bg-emerald-600 backdrop-blur-sm border-0 font-medium px-2.5">
              In Stock ({product.stock})
            </Badge>
          ) : (
            <Badge variant="destructive" className="opacity-90 backdrop-blur-sm border-0 font-medium px-2.5">
              Out of Stock
            </Badge>
          )}
        </div>
      </div>
      
      <CardContent className="p-5 flex-1 flex flex-col gap-2">
        <div className="flex justify-between items-start gap-2">
          <Badge variant="outline" className="text-xs text-slate-500 border-slate-200">
            {product.category}
          </Badge>
          <span className="font-heading font-bold text-lg text-slate-900">
            ${product.price.toFixed(2)}
          </span>
        </div>
        
        <h3 className="font-heading font-semibold text-lg leading-tight text-slate-900 group-hover:text-primary transition-colors">
          {product.name}
        </h3>
        
        <p className="text-sm text-slate-500 line-clamp-2 leading-relaxed">
          {product.description}
        </p>
      </CardContent>

      <CardFooter className="p-5 pt-0 mt-auto">
        <Button 
          className="w-full font-medium" 
          variant={inStock ? "default" : "secondary"}
          disabled={!inStock}
        >
          {inStock ? (
            <>
              <ShoppingCart className="mr-2 h-4 w-4" /> Add to Cart
            </>
          ) : (
            <>
              <XCircle className="mr-2 h-4 w-4" /> Unavailable
            </>
          )}
        </Button>
      </CardFooter>
    </Card>
  );
}
