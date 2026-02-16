
import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Mock Types
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  category: string;
  sentiment_score: number; // 0-1, 1 is best
  image_url: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar_url?: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
  sentiment?: "positive" | "neutral" | "negative";
  relatedProducts?: Product[];
}

// Mock Inventory
export const MOCK_PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Lumina Smart Watch Pro",
    description: "Advanced health monitoring with ECG, 7-day battery life, and sapphire glass display.",
    price: 399.99,
    stock: 15,
    category: "Electronics",
    sentiment_score: 0.95,
    image_url: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "2",
    name: "NoiseCancel X1 Headphones",
    description: "Industry-leading noise cancellation, 30-hour playback, and plush memory foam earcups.",
    price: 249.99,
    stock: 0, // Out of stock to test validation
    category: "Audio",
    sentiment_score: 0.92,
    image_url: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "3",
    name: "ErgoChair Supreme",
    description: "Full mesh ergonomic office chair with adjustable lumbar support and headrest.",
    price: 599.00,
    stock: 5,
    category: "Furniture",
    sentiment_score: 0.88,
    image_url: "https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "4",
    name: "UltraBook Air 15",
    description: "Lightweight 15-inch laptop with M3 chip, 16GB RAM, and liquid retina display.",
    price: 1299.00,
    stock: 8,
    category: "Computers",
    sentiment_score: 0.98,
    image_url: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "5",
    name: "Smart Home Hub",
    description: "Central control for all your smart devices. Voice activated with built-in speaker.",
    price: 89.99,
    stock: 42,
    category: "Smart Home",
    sentiment_score: 0.85,
    image_url: "https://images.unsplash.com/photo-1558089687-f282ffcbc126?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "6",
    name: "Minimalist Desk Lamp",
    description: "Adjustable color temperature, wireless charging base, and sleek aluminum design.",
    price: 45.00,
    stock: 12,
    category: "Lighting",
    sentiment_score: 0.90,
    image_url: "https://images.unsplash.com/photo-1534073828943-f801091a7109?auto=format&fit=crop&q=80&w=800",
  },
];

// Mock RAG Logic
export const simulateRAGResponse = async (query: string): Promise<ChatMessage> => {
  // Simulate network latency
  await new Promise((resolve) => setTimeout(resolve, 1500));

  const lowerQuery = query.toLowerCase();
  let responseContent = "";
  let sentiment: "positive" | "neutral" | "negative" = "neutral";
  let relatedProducts: Product[] = [];

  // Simple keyword matching to simulate vector search
  if (lowerQuery.includes("watch") || lowerQuery.includes("time")) {
    const p = MOCK_PRODUCTS.find(p => p.id === "1");
    if (p) relatedProducts.push(p);
  }
  if (lowerQuery.includes("headphone") || lowerQuery.includes("music") || lowerQuery.includes("sound")) {
    const p = MOCK_PRODUCTS.find(p => p.id === "2");
    if (p) relatedProducts.push(p);
  }
  if (lowerQuery.includes("chair") || lowerQuery.includes("sit") || lowerQuery.includes("back")) {
    const p = MOCK_PRODUCTS.find(p => p.id === "3");
    if (p) relatedProducts.push(p);
  }
  if (lowerQuery.includes("laptop") || lowerQuery.includes("computer")) {
    const p = MOCK_PRODUCTS.find(p => p.id === "4");
    if (p) relatedProducts.push(p);
  }

  // Construct response based on context
  if (relatedProducts.length > 0) {
    const product = relatedProducts[0];
    if (product.stock > 0) {
      responseContent = `I found the **${product.name}** for you. It's currently in stock ($${product.price})! \n\n${product.description}`;
      sentiment = "positive";
    } else {
      responseContent = `I found the **${product.name}**, but unfortunately, it is currently **out of stock**. \n\nWould you like me to notify you when it's back?`;
      sentiment = "negative"; // AI expresses regret
    }
  } else if (lowerQuery.includes("hello") || lowerQuery.includes("hi")) {
    responseContent = "Hello! I'm Lumina, your AI shopping concierge. How can I help you find the perfect item today?";
    sentiment = "positive";
  } else {
    responseContent = "I'm not sure I found exactly what you're looking for in our inventory. Could you be more specific about the features you need?";
    sentiment = "neutral";
  }

  return {
    id: Math.random().toString(36).substring(7),
    role: "assistant",
    content: responseContent,
    timestamp: new Date(),
    sentiment,
    relatedProducts
  };
};
