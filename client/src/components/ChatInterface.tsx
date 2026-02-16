import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Send, Bot, User as UserIcon, Loader2, Sparkles, Smile, Frown, Meh } from "lucide-react";
import { ChatMessage, simulateRAGResponse, Product } from "@/lib/mockData";
import { cn } from "@/lib/utils";
import { ProductCard } from "./ProductCard";

export function ChatInterface() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "intro",
      role: "assistant",
      content: "Hello! I'm Lumina, your AI shopping concierge. I can check stock in real-time and help you find exactly what you need. What are you looking for today?",
      timestamp: new Date(),
      sentiment: "positive"
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  const handleSendMessage = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!inputValue.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: "user",
      content: inputValue,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInputValue("");
    setIsLoading(true);

    try {
      const response = await simulateRAGResponse(userMsg.content);
      setMessages(prev => [...prev, response]);
    } catch (error) {
      console.error("Failed to get response", error);
    } finally {
      setIsLoading(false);
    }
  };

  const SentimentIcon = ({ sentiment }: { sentiment?: string }) => {
    if (!sentiment) return null;
    switch (sentiment) {
      case "positive": return <Smile className="h-4 w-4 text-emerald-500" />;
      case "negative": return <Frown className="h-4 w-4 text-rose-500" />;
      default: return <Meh className="h-4 w-4 text-slate-400" />;
    }
  };

  return (
    <div className="flex flex-col h-[600px] w-full max-w-4xl mx-auto bg-white rounded-2xl border border-slate-100 shadow-xl overflow-hidden">
      {/* Chat Header */}
      <div className="bg-slate-50/50 p-4 border-b border-slate-100 flex items-center justify-between backdrop-blur-sm">
        <div className="flex items-center gap-3">
          <div className="bg-primary/10 p-2 rounded-lg">
            <Bot className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h3 className="font-heading font-semibold text-slate-900">Lumina Concierge</h3>
            <p className="text-xs text-slate-500 flex items-center gap-1">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              Online • RAG Active
            </p>
          </div>
        </div>
        <div className="text-xs px-2 py-1 bg-primary/5 text-primary rounded-full font-medium border border-primary/10 flex items-center gap-1">
          <Sparkles className="h-3 w-3" /> AI Powered
        </div>
      </div>

      {/* Messages Area */}
      <ScrollArea className="flex-1 p-4 bg-slate-50/30">
        <div className="flex flex-col gap-6 pb-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={cn(
                "flex gap-3 max-w-[85%]",
                msg.role === "user" ? "ml-auto flex-row-reverse" : ""
              )}
            >
              <Avatar className={cn(
                "h-8 w-8 mt-1 border",
                msg.role === "assistant" ? "bg-primary/10 border-primary/20" : "bg-white border-slate-200"
              )}>
                {msg.role === "assistant" ? (
                  <div className="h-full w-full flex items-center justify-center text-primary font-bold text-xs">AI</div>
                ) : (
                  <AvatarFallback><UserIcon className="h-4 w-4 text-slate-500" /></AvatarFallback>
                )}
              </Avatar>

              <div className="flex flex-col gap-2">
                <div
                  className={cn(
                    "p-4 rounded-2xl text-sm leading-relaxed shadow-sm",
                    msg.role === "user"
                      ? "bg-primary text-primary-foreground rounded-tr-sm"
                      : "bg-white text-slate-800 border border-slate-100 rounded-tl-sm"
                  )}
                >
                  <div className="whitespace-pre-wrap">{msg.content}</div>
                </div>
                
                {/* Related Products Card inside Chat */}
                {msg.relatedProducts && msg.relatedProducts.length > 0 && (
                  <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-3 w-full animate-in zoom-in-95 duration-300">
                    {msg.relatedProducts.map(product => (
                      <div key={product.id} className="w-full max-w-[280px]">
                         <ProductCard product={product} />
                      </div>
                    ))}
                  </div>
                )}

                <div className={cn(
                  "text-[10px] text-slate-400 flex items-center gap-2 px-1",
                  msg.role === "user" ? "justify-end" : "justify-start"
                )}>
                  {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  {msg.role === "assistant" && msg.sentiment && (
                    <span className="flex items-center gap-1 bg-slate-100 px-1.5 py-0.5 rounded-full" title="Detected Sentiment">
                      <SentimentIcon sentiment={msg.sentiment} />
                      <span className="capitalize">{msg.sentiment}</span>
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex gap-3 max-w-[80%]">
              <Avatar className="h-8 w-8 mt-1 bg-primary/10 border border-primary/20">
                 <div className="h-full w-full flex items-center justify-center text-primary font-bold text-xs">AI</div>
              </Avatar>
              <div className="bg-white p-4 rounded-2xl rounded-tl-sm border border-slate-100 shadow-sm flex items-center gap-2">
                <Loader2 className="h-4 w-4 animate-spin text-primary" />
                <span className="text-sm text-slate-500">Checking inventory...</span>
              </div>
            </div>
          )}
          <div ref={scrollRef} />
        </div>
      </ScrollArea>

      {/* Input Area */}
      <div className="p-4 bg-white border-t border-slate-100">
        <form onSubmit={handleSendMessage} className="flex items-center gap-2">
          <Input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Ask about products, stock, or recommendations..."
            className="flex-1 bg-slate-50 border-slate-200 focus-visible:ring-primary/20 h-12 rounded-xl"
            disabled={isLoading}
          />
          <Button 
            type="submit" 
            disabled={!inputValue.trim() || isLoading}
            className="h-12 w-12 rounded-xl shadow-lg shadow-primary/20 transition-all hover:scale-105 active:scale-95"
          >
            <Send className="h-5 w-5" />
          </Button>
        </form>
      </div>
    </div>
  );
}
