import { useState, useMemo, useEffect, FormEvent } from "react";
import { SpeedInsights } from '@vercel/speed-insights/react';
import { RevealOnScroll } from "./components/RevealOnScroll";
import { RingSizerModal } from "./components/RingSizerModal";
import { PrintableRingSizer } from "./components/PrintableRingSizer";
import {
  Menu,
  X,
  Search,
  User,
  ShoppingBag,
  Plus,
  Minus,
  Trash2,
  Info,
  Check,
  ArrowRight,
  Filter,
  Sparkles,
  HelpCircle,
  Truck,
  RotateCcw,
  ShieldCheck,
  Gift,
  Mail,
  CheckCircle,
  MessageCircle,
} from "lucide-react";

// Robust high-resolution jewelry items
interface Product {
  id: string;
  title: string;
  sku: string;
  category: string;
  subCategory: string;
  price: number;
  compareAtPrice?: number;
  description: string;
  primaryImage: string;
  secondaryImage: string;
  badge?: string;
  defaultMetal: string;
  metals: string[];
  sizes: string[];
}

const JEWELRY_CATALOG: Product[] = [
  {
    id: "r1",
    title: "The Celestia Brilliant Solitaire Ring",
    sku: "AURA-R-01-YG",
    category: "Rings",
    subCategory: "Bridal Collection",
    price: 3490,
    compareAtPrice: 4290,
    description: "An exquisite 2.5-carat round brilliant solitaire ring set in multi-prong refined settings, capturing pristine luxury and endless light.",
    primaryImage: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80",
    secondaryImage: "https://images.unsplash.com/photo-1603561591411-0e713b11c4c8?auto=format&fit=crop&w=800&q=80",
    badge: "Exclusive",
    defaultMetal: "18K Yellow Gold",
    metals: ["18K Yellow Gold", "18K White Gold", "Platinum"],
    sizes: ["US 5", "US 6", "US 7", "US 8"],
  },
  {
    id: "r2",
    title: "L'Amour Emerald-Cut Eternity Band",
    sku: "AURA-R-02-PT",
    category: "Rings",
    subCategory: "Fine Jewelry",
    price: 2895,
    compareAtPrice: 3500,
    description: "Breathtaking emerald-cut diamonds seamlessly woven in an endless loop of fire, displaying exceptional clarity and elegance.",
    primaryImage: "https://images.unsplash.com/photo-1598560917409-5b4860b7ba4a?auto=format&fit=crop&w=800&q=80",
    secondaryImage: "https://images.unsplash.com/photo-1603561591411-0e713b11c4c8?auto=format&fit=crop&w=800&q=80",
    badge: "New In",
    defaultMetal: "Platinum",
    metals: ["Platinum", "18K Yellow Gold", "18K Rose Gold"],
    sizes: ["US 6", "US 7", "US 8"],
  },
  {
    id: "n1",
    title: "The Royale Pearl Cascade Necklet",
    sku: "AURA-N-01-YG",
    category: "Necklaces",
    subCategory: "Fine Jewelry",
    price: 1890,
    compareAtPrice: 2490,
    description: "Hand-curated freshwater pearls paired with a delicate gold chain link detail, creating a premium and soft heritage look.",
    primaryImage: "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=800&q=80",
    secondaryImage: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80",
    defaultMetal: "18K Yellow Gold",
    metals: ["18K Yellow Gold", "14K Gold"],
    sizes: ["16-Inch", "18-Inch", "20-Inch"],
  },
  {
    id: "b1",
    title: "Prism Diamond Link Tennis Bracelet",
    sku: "AURA-B-01-WG",
    category: "Bracelets",
    subCategory: "Fine Jewelry",
    price: 4590,
    compareAtPrice: 5490,
    description: "Each diamond is meticulously bezel-set in hand-cast gold links, offering a continuous stream of pure light around your wrist.",
    primaryImage: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=800&q=80",
    secondaryImage: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=800&q=80",
    badge: "Top Seller",
    defaultMetal: "18K White Gold",
    metals: ["18K White Gold", "Platinum", "18K Yellow Gold"],
    sizes: ["6.5-Inch", "7.0-Inch", "7.5-Inch"],
  },
  {
    id: "e1",
    title: "Aura Solitaire Pearl Drop Earrings",
    sku: "AURA-E-01-YG",
    category: "Earrings",
    subCategory: "Fine Jewelry",
    price: 1290,
    description: "Suspended on a high-polish elegant yellow gold bar, these hand-selected pearls catch the eye with every graceful movement.",
    primaryImage: "https://images.unsplash.com/photo-1635767798638-3e25273a8236?auto=format&fit=crop&w=800&q=80",
    secondaryImage: "https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=800&q=80",
    defaultMetal: "18K Yellow Gold",
    metals: ["18K Yellow Gold", "18K Rose Gold"],
    sizes: ["One Size"],
  },
  {
    id: "r3",
    title: "Gentry Matte Beveled Men's Band",
    sku: "AURA-R-03-RG",
    category: "Rings",
    subCategory: "Men's Collection",
    price: 1490,
    compareAtPrice: 1990,
    description: "A signature men's band engineered with high-precision matte satin-finish beveled edges, framed by mirror-like gloss linings.",
    primaryImage: "https://images.unsplash.com/photo-1622398925373-3f91b1e275f5?auto=format&fit=crop&w=800&q=80",
    secondaryImage: "https://images.unsplash.com/photo-1598560917505-59a3ad559071?auto=format&fit=crop&w=800&q=80",
    defaultMetal: "Platinum",
    metals: ["Platinum", "18K Rose Gold", "18K Yellow Gold"],
    sizes: ["US 9", "US 10", "US 11", "US 12"],
  },
  {
    id: "n2",
    title: "The Empress Sapphire Halo Necklet",
    sku: "AURA-N-02-WG",
    category: "Necklaces",
    subCategory: "Bridal Collection",
    price: 5200,
    compareAtPrice: 6500,
    description: "An striking oval Ceylon blue sapphire surrounded by a halo of masterfully set brilliant round diamonds on a solid gold chain.",
    primaryImage: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80",
    secondaryImage: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80",
    badge: "Rare",
    defaultMetal: "18K White Gold",
    metals: ["18K White Gold", "Platinum"],
    sizes: ["18-Inch"],
  },
  {
    id: "e2",
    title: "Imperial Diamond Halo Stud Earrings",
    sku: "AURA-E-02-WG",
    category: "Earrings",
    subCategory: "Bridal Collection",
    price: 3600,
    compareAtPrice: 4500,
    description: "High-grade clarity diamond solitaire studs surrounded by delicate micro-pave crown accents, offering brilliance from every angle.",
    primaryImage: "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=800&q=80",
    secondaryImage: "https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=800&q=80",
    defaultMetal: "18K White Gold",
    metals: ["18K White Gold", "Platinum", "14K Gold"],
    sizes: ["One Size"],
  }
];

interface CartItem {
  id: string; // Composite unique key: productId-metal-size
  product: Product;
  selectedMetal: string;
  selectedSize: string;
  quantity: number;
}

export default function App() {
  // Navigation categories
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedSubCategory, setSelectedSubCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Cart Management
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [toast, setToast] = useState<string | null>(null);

  // Search & Mobile menus popup state
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

  // Measurement Guide Drawer
  const [isSizingOpen, setIsSizingOpen] = useState<boolean>(false);
  const [sizingProduct, setSizingProduct] = useState<Product | null>(null);

  // Ring Sizer Master Modal State
  const [isRingSizerOpen, setIsRingSizerOpen] = useState<boolean>(false);

  // Swatch options state per card ID
  const [cardMetalOptions, setCardMetalOptions] = useState<Record<string, string>>({});
  const [cardSizeOptions, setCardSizeOptions] = useState<Record<string, string>>({});
  const [activeQuickAddId, setActiveQuickAddId] = useState<string | null>(null);

  // Newsletter Success State
  const [newsletterEmail, setNewsletterEmail] = useState<string>("");
  const [newsletterSubscribed, setNewsletterSubscribed] = useState<boolean>(false);

  // Pre-initialize default options for every product on mount
  useEffect(() => {
    const defaultMetals: Record<string, string> = {};
    const defaultSizes: Record<string, string> = {};
    JEWELRY_CATALOG.forEach((prod) => {
      defaultMetals[prod.id] = prod.defaultMetal;
      defaultSizes[prod.id] = prod.sizes[0];
    });
    setCardMetalOptions(defaultMetals);
    setCardSizeOptions(defaultSizes);
  }, []);

  // Filter Catalog dynamically
  const filteredProducts = useMemo(() => {
    return JEWELRY_CATALOG.filter((p) => {
      const matchesCategory =
        selectedCategory === "all" || p.category.toLowerCase() === selectedCategory.toLowerCase();
      const matchesSubCategory =
        selectedSubCategory === "all" || p.subCategory.toLowerCase() === selectedSubCategory.toLowerCase();
      const matchesSearch =
        searchQuery.trim() === "" ||
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.subCategory.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSubCategory && matchesSearch;
    });
  }, [selectedCategory, selectedSubCategory, searchQuery]);

  // Cart aggregation calculations
  const cartSubtotal = useMemo(() => {
    return cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  }, [cart]);

  const cartCount = useMemo(() => {
    return cart.reduce((acc, item) => acc + item.quantity, 0);
  }, [cart]);

  // Free Over-Night Courier Shipping Threshold at $4000
  const shippingThreshold = 4000;
  const progressPercent = Math.min((cartSubtotal / shippingThreshold) * 100, 100);

  // Trigger Toast alerts
  const showToast = (message: string) => {
    setToast(message);
    setTimeout(() => {
      setToast(null);
    }, 3500);
  };

  // Add Item to Cart
  const handleAddToCart = (product: Product, customSize?: string, customMetal?: string) => {
    const chosenSize = customSize || cardSizeOptions[product.id] || product.sizes[0];
    const chosenMetal = customMetal || cardMetalOptions[product.id] || product.defaultMetal;
    const uniqueKey = `${product.id}-${chosenMetal}-${chosenSize}`;

    setCart((prev) => {
      const existing = prev.find((item) => item.id === uniqueKey);
      if (existing) {
        return prev.map((item) =>
          item.id === uniqueKey ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        return [
          ...prev,
          {
            id: uniqueKey,
            product,
            selectedMetal: chosenMetal,
            selectedSize: chosenSize,
            quantity: 1,
          },
        ];
      }
    });

    setIsCartOpen(true);
    showToast(`Added ${product.title} (${chosenMetal} / ${chosenSize}) to your bag.`);
  };

  // Modify cart item quantity
  const handleUpdateQty = (itemId: string, amount: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.id === itemId) {
            const nextQty = item.quantity + amount;
            return { ...item, quantity: nextQty };
          }
          return item;
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveFromCart = (itemId: string) => {
    setCart((prev) => prev.filter((item) => item.id !== itemId));
    showToast("Product removed from bag.");
  };

  const handleNewsletterSignup = (e: FormEvent) => {
    e.preventDefault();
    if (newsletterEmail.trim() !== "") {
      setNewsletterSubscribed(true);
      setNewsletterEmail("");
      showToast("Thank you for joining our private jewelry showroom updates.");
    }
  };

  return (
    <>
      <div className="bg-[#FAF9F5] min-h-screen text-[#1C1A17] font-sans antialiased print:hidden">
      
      {/* 1. TOP UTILITY ANNOUNCEMENT BAR */}
      <div className="bg-[#1C1A17] text-[#FAF9F5] text-center py-2.5 px-4 text-xs font-serif tracking-[0.16em] uppercase transition-all duration-300">
        <span className="text-xxs sm:text-xs">
          ✦ Couture Worldwide Delivery — Enjoy Complimentary Overnight Courier on Orders over $4,000 ✦
        </span>
      </div>

      {/* 2. STICKY DUAL-ROW LOGO HEADER & NAVIGATION */}
      <header className="sticky top-0 z-40 bg-[#FAF9F5]/90 backdrop-blur-md border-b border-[#E5E3DB] transition-all">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-3.5 sm:py-5 flex items-center justify-between">
          
          {/* Burger icon for mobile */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="p-2 -ml-2 hover:text-[#B69654] transition-colors"
              aria-label="Open Menu"
            >
              <Menu className="w-6 h-6" />
            </button>
            <button
              onClick={() => setIsSearchOpen(true)}
              className="p-2 hover:text-[#B69654] transition-colors"
              aria-label="Open Search"
            >
              <Search className="w-5 h-5" />
            </button>
          </div>

          {/* Left Menu (Desktop Only) */}
          <nav className="hidden md:flex items-center space-x-6 lg:space-x-8 text-xs font-serif tracking-[0.18em] uppercase font-semibold">
            <button
              onClick={() => {
                setSelectedCategory("all");
                setSelectedSubCategory("all");
              }}
              className={`pb-1 border-b ${
                selectedCategory === "all" ? "border-[#1C1A17] text-[#1C1A17]" : "border-transparent text-[#7F7C73] hover:text-[#1C1A17]"
              } transition-all`}
            >
              Showroom
            </button>
            <button
              onClick={() => {
                setSelectedCategory("Rings");
                setSelectedSubCategory("all");
              }}
              className={`pb-1 border-b ${
                selectedCategory === "Rings" ? "border-[#1C1A17] text-[#1C1A17]" : "border-transparent text-[#7F7C73] hover:text-[#1C1A17]"
              } transition-all`}
            >
              Rings
            </button>
            <button
              onClick={() => {
                setSelectedCategory("Necklaces");
                setSelectedSubCategory("all");
              }}
              className={`pb-1 border-b ${
                selectedCategory === "Necklaces" ? "border-[#1C1A17] text-[#1C1A17]" : "border-transparent text-[#7F7C73] hover:text-[#1C1A17]"
              } transition-all`}
            >
              Necklaces
            </button>
            <button
              onClick={() => {
                setSelectedCategory("Earrings");
                setSelectedSubCategory("all");
              }}
              className={`pb-1 border-b ${
                selectedCategory === "Earrings" ? "border-[#1C1A17] text-[#1C1A17]" : "border-transparent text-[#7F7C73] hover:text-[#1C1A17]"
              } transition-all`}
            >
              Earrings
            </button>
            <button
              onClick={() => {
                setSelectedCategory("Bracelets");
                setSelectedSubCategory("all");
              }}
              className={`pb-1 border-b ${
                selectedCategory === "Bracelets" ? "border-[#1C1A17] text-[#1C1A17]" : "border-transparent text-[#7F7C73] hover:text-[#1C1A17]"
              } transition-all`}
            >
              Bracelets
            </button>
            <button
              onClick={() => {
                setIsRingSizerOpen(true);
              }}
              className="pb-1 border-b border-transparent text-[#B69654] hover:text-[#1C1A17] hover:border-[#1C1A17] transition-all flex items-center gap-1 cursor-pointer font-bold"
              title="Interactive Ring Size Calculator & Printable Template"
            >
              <Sparkles className="w-3 h-3 text-[#B69654]" />
              <span>Ring Sizer</span>
            </button>
          </nav>

          {/* Centered Brand Title */}
          <div className="text-center">
            <a href="/" className="inline-block" onClick={(e) => { e.preventDefault(); setSelectedCategory("all"); setSelectedSubCategory("all"); setSearchQuery(""); }}>
              <span className="block text-lg sm:text-2xl font-serif tracking-[0.25em] uppercase font-bold text-[#1C1A17]">
                AURA LUXE
              </span>
              <span className="block text-[8px] sm:text-[9px] tracking-[0.45em] uppercase text-[#B69654] font-sans font-medium -mt-1 md:-mt-1.5">
                HAUTE JOAILLERIE • NEW YORK
              </span>
            </a>
          </div>

          {/* Right Actions */}
          <div className="flex items-center space-x-3 sm:space-x-6 text-[#1C1A17]">
            <button
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="hidden md:flex items-center space-x-2 text-xs uppercase tracking-widest hover:text-[#B69654] transition-colors"
              aria-label="Open Search Input"
            >
              <Search className="w-4.5 h-4.5 text-stone-700" />
              <span className="font-serif">Search</span>
            </button>

            <button
              className="hidden sm:inline-block p-1.5 hover:text-[#B69654] transition-colors"
              aria-label="Private Vault Login"
              onClick={() => showToast("GIA private portfolio lounge requires authentication.")}
            >
              <User className="w-5 h-5 text-stone-800" />
            </button>

            {/* Bag Icon with Counter */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-1.5 hover:text-[#B69654] transition-transform active:scale-95 duration-200"
              aria-label="Shopping vault bag"
            >
              <ShoppingBag className="w-5 h-5 text-stone-900" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#B69654] text-[#FAF9F5] text-[9px] w-4.5 h-4.5 flex items-center justify-center rounded-full font-serif border border-[#FAF9F5] shadow-xs">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* 3. MULTI-SLIDESHOW SPLENDID HERO CAROUSEL */}
      <section className="relative overflow-hidden bg-stone-900">
        <div className="h-[60vh] md:h-[80vh] w-full relative flex items-center justify-center transition-all duration-1000">
          
          <img
            src="https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1920&q=80"
            alt="Crown Diamond Engagement Jewelry Showroom"
            className="absolute inset-0 object-cover w-full h-full opacity-45"
          />

          {/* Custom Elegant Border Layout Frame around Content */}
          <div className="absolute inset-0 border-[16px] border-[#FAF9F5] pointer-events-none z-10 hidden md:block" />

          <div className="absolute inset-0 bg-[#1C1A17]/20 pointer-events-none" />

          {/* Centered Hero Card */}
          <div className="relative z-20 text-center text-white max-w-2xl px-6 flex flex-col items-center space-y-6">
            <span className="text-[10px] tracking-[0.4em] text-[#E5D2A6] uppercase font-bold block animate-pulse">
              ✧ EXQUISITE HIGH ARTISTRY ✧
            </span>
            <h1 className="text-3xl md:text-5xl font-serif uppercase tracking-widest text-[#FAF9F5] leading-tight">
              Flawless Certified Solitaires
            </h1>
            <p className="text-stone-300 font-sans text-xs md:text-sm max-w-lg tracking-wide leading-relaxed">
              Timeless heirlooms structured beautifully in heavy Platinum and pure 18K Yellow Gold, displaying premium multi-facet brilliance and masterful handcraft.
            </p>
            <div className="flex gap-4">
              <button
                onClick={() => {
                  setSelectedCategory("all");
                  setSelectedSubCategory("all");
                  const element = document.getElementById("catalog-scroller");
                  element?.scrollIntoView({ behavior: "smooth" });
                }}
                className="bg-[#FAF9F5] text-[#1C1A17] hover:bg-[#B69654] hover:text-[#FAF9F5] px-8 py-3.5 text-xs font-serif uppercase tracking-[0.2em] font-medium transition-all duration-300 shadow-xl cursor-pointer"
              >
                Inquire Showroom
              </button>
              <button
                onClick={() => {
                  setSelectedCategory("Rings");
                  setSelectedSubCategory("Bridal Collection");
                  const element = document.getElementById("catalog-scroller");
                  element?.scrollIntoView({ behavior: "smooth" });
                }}
                className="border border-[#FAF9F5] text-[#FAF9F5] hover:bg-[#FAF9F5] hover:text-[#1C1A17] px-8 py-3.5 text-xs font-serif uppercase tracking-[0.2em] font-medium transition-all duration-300 cursor-pointer"
              >
                Bridal Collection
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SHOWROOM FILTER PANEL */}
      <section id="catalog-scroller" className="bg-[#FAF9F5] py-8 border-b border-[#EBE6DD]">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="text-left">
            <span className="text-[9px] tracking-[0.3em] uppercase text-[#B69654] font-bold block mb-1">Curated Portfolio</span>
            <h2 className="text-lg md:text-xl font-serif uppercase tracking-widest text-[#1C1A17]">Shop luxury treasures</h2>
          </div>
          
          <div className="flex flex-wrap gap-2 text-xs font-serif uppercase tracking-wider">
            <button
              onClick={() => { setSelectedCategory("all"); setSelectedSubCategory("all"); }}
              className={`px-4 py-2 border transition-all ${
                selectedCategory === "all" && selectedSubCategory === "all"
                  ? "bg-[#1C1A17] text-[#FAF9F5] border-[#1C1A17]"
                  : "bg-transparent text-stone-600 border-[#DFD8C8] hover:text-[#1C1A17]"
              }`}
            >
              All Designs
            </button>
            
            <button
              onClick={() => { setSelectedCategory("all"); setSelectedSubCategory("Bridal Collection"); }}
              className={`px-4 py-2 border transition-all ${
                selectedSubCategory === "Bridal Collection"
                  ? "bg-[#1C1A17] text-[#FAF9F5] border-[#1C1A17]"
                  : "bg-transparent text-stone-600 border-[#DFD8C8] hover:text-[#1C1A17]"
              }`}
            >
              Bridal &amp; Eternity
            </button>

            <button
              onClick={() => { setSelectedCategory("all"); setSelectedSubCategory("Fine Jewelry"); }}
              className={`px-4 py-2 border transition-all ${
                selectedSubCategory === "Fine Jewelry"
                  ? "bg-[#1C1A17] text-[#FAF9F5] border-[#1C1A17]"
                  : "bg-transparent text-stone-600 border-[#DFD8C8] hover:text-[#1C1A17]"
              }`}
            >
              Essential Luxury
            </button>

            <button
              onClick={() => { setSelectedCategory("all"); setSelectedSubCategory("Men's Collection"); }}
              className={`px-4 py-2 border transition-all ${
                selectedSubCategory === "Men's Collection"
                  ? "bg-[#1C1A17] text-[#FAF9F5] border-[#1C1A17]"
                  : "bg-transparent text-stone-600 border-[#DFD8C8] hover:text-[#1C1A17]"
              }`}
            >
              Men's Signature
            </button>
          </div>
        </div>
      </section>

      {/* 5. DYNAMIC MASTER PRODUCT GRID */}
      <main className="max-w-7xl mx-auto px-4 md:px-8 py-16">
        
        {filteredProducts.length === 0 ? (
          <div className="text-center py-16 border border-dashed border-[#E5E3DB] bg-white rounded-lg max-w-xl mx-auto p-8 shadow-xs">
            <HelpCircle className="w-10 h-10 text-[#7F7C73] mx-auto mb-4" />
            <h3 className="font-serif text-lg uppercase tracking-wider mb-2">Portfolio piece not found</h3>
            <p className="text-stone-500 text-xs mb-6 max-w-md mx-auto">
              We couldn't locate matching designs with the current parameters. Select another design room or reset search properties.
            </p>
            <button
              onClick={() => {
                setSelectedCategory("all");
                setSelectedSubCategory("all");
                setSearchQuery("");
              }}
              className="bg-[#1C1A17] text-[#FAF9F5] hover:bg-[#B69654] px-6 py-2.5 text-xs font-serif tracking-widest uppercase font-semibold transition-colors"
            >
              Reset Private Showroom
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-12">
            {filteredProducts.map((product, index) => {
              const currentMetal = cardMetalOptions[product.id] || product.defaultMetal;
              const currentSize = cardSizeOptions[product.id] || product.sizes[0];
              const isOptionsExpanded = activeQuickAddId === product.id;
              
              // Calculate a staggered delay timing for columns
              const staggerDelay = (index % 4) * 120;

              return (
                <RevealOnScroll
                  key={product.id}
                  delay={staggerDelay}
                  className="h-full flex"
                >
                  <article
                    className="group flex flex-col justify-between w-full relative bg-white border border-[#E5E3DB] p-2 hover:shadow-xl transition-all duration-300"
                    id={`product-${product.id}`}
                  >
                    <div className="relative overflow-hidden bg-stone-100 aspect-[3/4] cursor-pointer" onClick={() => { setSizingProduct(product); setIsSizingOpen(true); }}>
                      
                      {/* Badge */}
                      {product.badge && (
                        <span className="absolute top-3 left-3 z-10 bg-[#B69654] text-[#FAF9F5] text-[9px] font-serif uppercase tracking-widest px-2.5 py-1">
                          {product.badge}
                        </span>
                      )}

                      {/* Double-state image swap on hover */}
                      <div className="w-full h-full relative group">
                        <img
                          src={product.primaryImage}
                          alt={product.title}
                          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                          referrerPolicy="no-referrer"
                          loading="lazy"
                        />
                        <img
                          src={product.secondaryImage}
                          alt={`${product.title} Detail View`}
                          className="absolute inset-0 object-cover w-full h-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                          referrerPolicy="no-referrer"
                          loading="lazy"
                        />
                      </div>

                      {/* Fast add button on card */}
                      <div className="absolute bottom-3 right-3 z-20">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            if (isOptionsExpanded) {
                              setActiveQuickAddId(null);
                            } else {
                              setActiveQuickAddId(product.id);
                            }
                          }}
                          className="bg-[#1C1A17] text-[#FAF9F5] hover:bg-[#B69654] p-2.5 rounded-full shadow-md transition-colors"
                          aria-label="Expand choice selectors"
                        >
                          {isOptionsExpanded ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>

                    <div className="pt-4 flex flex-col justify-start">
                      <span className="text-[10px] tracking-[0.16em] uppercase text-[#B69654] font-bold block mb-1">
                        {product.subCategory}
                      </span>
                      <h3 className="font-serif text-xs md:text-sm text-[#1C1A17] leading-tight font-medium hover:text-[#B69654] transition-colors mb-2">
                        <button className="text-left font-serif" onClick={() => { setSizingProduct(product); setIsSizingOpen(true); }}>
                          {product.title}
                        </button>
                      </h3>

                      {/* Pricing */}
                      <div className="flex items-center space-x-2.5 mb-3">
                        <span className="font-serif text-sm font-bold text-[#1C1A17]">
                          ${product.price.toLocaleString()}
                        </span>
                        {product.compareAtPrice && (
                          <span className="font-serif text-xs text-[#7F7C73] line-through">
                            ${product.compareAtPrice.toLocaleString()}
                          </span>
                        )}
                      </div>

                      {/* Expandable options box */}
                      {isOptionsExpanded && (
                        <div className="p-3 bg-[#FAF9F5] border border-[#DFD8C8] mt-2 space-y-3 z-30 select-none animate-slide-up">
                          <div className="flex justify-between items-center text-[10px] tracking-wider uppercase text-stone-500 font-serif">
                            <span>Set Options</span>
                          </div>

                          {/* Metal selection */}
                          <div>
                            <p className="text-[9px] uppercase text-stone-400 mb-1">Metal Setting:</p>
                            <div className="flex gap-1.5 flex-wrap">
                              {product.metals.map((met) => (
                                <button
                                  key={met}
                                  onClick={() => setCardMetalOptions(prev => ({ ...prev, [product.id]: met }))}
                                  className={`text-[10px] px-2.5 py-1 border transition-all ${
                                    currentMetal === met ? "bg-[#1C1A17] text-white border-[#1C1A17]" : "bg-transparent text-stone-700 border-[#DFD8C8] hover:border-black"
                                  }`}
                                >
                                  {met.replace("18K ", "")}
                                </button>
                              ))}
                            </div>
                          </div>

                          {/* Size Selection */}
                          {product.sizes[0] !== "One Size" && (
                            <div>
                              <p className="text-[9px] uppercase text-stone-400 mb-1">Size Option:</p>
                              <div className="flex gap-1 flex-wrap">
                                {product.sizes.map((sz) => (
                                  <button
                                    key={sz}
                                    onClick={() => setCardSizeOptions(prev => ({ ...prev, [product.id]: sz }))}
                                    className={`text-[9px] min-w-[28px] h-7 border text-center transition-all ${
                                      currentSize === sz ? "bg-[#B69654] text-white border-[#B69654]" : "text-stone-800 border-[#DFD8C8] hover:border-black"
                                    }`}
                                  >
                                    {sz.replace("US ", "")}
                                  </button>
                                ))}
                              </div>
                            </div>
                          )}

                          <button
                            onClick={() => handleAddToCart(product, currentSize, currentMetal)}
                            className="w-full bg-[#1C1A17] hover:bg-[#B69654] text-white py-2 text-[10px] tracking-widest uppercase font-serif font-bold transition-all flex items-center justify-center space-x-1.5"
                          >
                            <ShoppingBag className="w-3.5 h-3.5" />
                            <span>Place in Bag</span>
                          </button>
                        </div>
                      )}

                      {!isOptionsExpanded && (
                        <button
                          onClick={() => handleAddToCart(product, currentSize, currentMetal)}
                          className="w-full border border-[#1C1A17] text-[#1C1A17] hover:bg-[#1C1A17] hover:text-[#FAF9F5] py-2 text-[10px] tracking-widest uppercase font-serif font-semibold transition-all flex items-center justify-center space-x-2"
                        >
                          <ShoppingBag className="w-3 h-3" />
                          <span>Add To Bag</span>
                        </button>
                      )}
                    </div>
                  </article>
                </RevealOnScroll>
              );
            })}
          </div>
        )}
      </main>

      {/* 6. IMMERSIVE LOOKBOOK BANNER HERO */}
      <section className="bg-stone-900 overflow-hidden relative min-h-[48vh] flex items-center justify-center text-center px-4">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=1600&q=80"
            alt="Refined handwoven gold details"
            className="w-full h-full object-cover opacity-35"
          />
        </div>
        <div className="relative z-10 max-w-xl mx-auto space-y-6 text-[#FAF9F5]">
          <span className="text-[10px] tracking-[0.35em] text-[#E5D2A6] uppercase font-bold block">
            ✦ CHRONICLES OF EXCELLENCE ✦
          </span>
          <h2 className="text-2xl md:text-4xl font-serif uppercase tracking-[0.16em]">
            The Heritage of Handcraft
          </h2>
          <p className="text-stone-300 text-xs md:text-sm tracking-wide leading-relaxed">
            Every piece departing our showroom undergoes deep microscopic GIA certification to ensure absolute brilliance, symmetrical elegance, and superior gold hallmark weight.
          </p>
          <div>
            <button
              onClick={() => {
                setSelectedCategory("all");
                setSelectedSubCategory("Bridal Collection");
                const element = document.getElementById("catalog-scroller");
                element?.scrollIntoView({ behavior: "smooth" });
              }}
              className="bg-[#FAF9F5] text-[#1C1A17] hover:bg-[#B69654] hover:text-[#FAF9F5] px-8 py-3.5 text-xs font-serif uppercase tracking-[0.18em] transition-all duration-300 shadow-md cursor-pointer"
            >
              Explore Exceptional Pieces
            </button>
          </div>
        </div>
      </section>

      {/* 7. HIGH-END REASSURANCES ACCORDION & BAR */}
      <section className="bg-[#FAF9F5] border-t border-b border-[#EBE6DD] py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center flex flex-col items-center p-4">
              <Truck className="w-8 h-8 text-[#B69654] mb-4" />
              <h3 className="font-serif text-sm uppercase tracking-widest font-semibold mb-2 text-[#1C1A17]">Insured Shipping</h3>
              <p className="text-stone-500 text-xs leading-relaxed max-w-xs">
                Rest easy with fully insured complementary expedited FedEx shipping directly to your private residency.
              </p>
            </div>

            <div className="text-center flex flex-col items-center p-4">
              <RotateCcw className="w-8 h-8 text-[#B69654] mb-4" />
              <h3 className="font-serif text-sm uppercase tracking-widest font-semibold mb-2 text-[#1C1A17]">Private Exchange</h3>
              <p className="text-stone-500 text-xs leading-relaxed max-w-xs">
                To guarantee your absolute satisfaction, we extend a private 15-day complimentary hand-collect exchange policy.
              </p>
            </div>

            <div className="text-center flex flex-col items-center p-4">
              <ShieldCheck className="w-8 h-8 text-[#B69654] mb-4" />
              <h3 className="font-serif text-sm uppercase tracking-widest font-semibold mb-2 text-[#1C1A17]">GIA Certificates</h3>
              <p className="text-stone-500 text-xs leading-relaxed max-w-xs">
                Every solitaire and gemstone ring comes certified with GIA laboratory appraisal documents in our wax-sealed envelopes.
              </p>
            </div>

            <div className="text-center flex flex-col items-center p-4">
              <Gift className="w-8 h-8 text-[#B69654] mb-4" />
              <h3 className="font-serif text-sm uppercase tracking-widest font-semibold mb-2 text-[#1C1A17]">Gift Box &amp; Wax</h3>
              <p className="text-stone-500 text-xs leading-relaxed max-w-xs">
                Arrives beautifully packed in hand-stitched silk velvet bags inside robust high-gloss lacquered hardwood chest.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. DETAILED ROYAL GERMAN/PAKISTANI INSPIRED NOBLE FOOTER */}
      <footer className="bg-[#1C1A17] text-[#FAF9F5] pt-16 pb-8 border-t border-[#2C2924]">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 pb-16 border-b border-[#2C2924]">
            
            {/* Newsletter form column */}
            <div className="space-y-6">
              <h3 className="font-serif text-sm uppercase tracking-widest text-[#E5D2A6] font-semibold">Join The Vault</h3>
              <p className="text-stone-400 text-xs leading-relaxed">
                Receive invitation announcements to private drops, vintage collections, and exclusive customization workshops.
              </p>
              
              {newsletterSubscribed ? (
                <div className="p-4 bg-[#B69654]/10 border border-[#B69654] text-xs text-[#E5D2A6] space-y-2 flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-[#B69654] shrink-0" />
                  <span>Welcome on board, you are registered.</span>
                </div>
              ) : (
                <form onSubmit={handleNewsletterSignup} className="space-y-3">
                  <div className="relative">
                    <input
                      type="email"
                      required
                      placeholder="Your private e-mail"
                      value={newsletterEmail}
                      onChange={(e) => setNewsletterEmail(e.target.value)}
                      className="w-full bg-[#2C2924] border border-[#3D3A34] text-xs py-3 px-4 outline-none text-[#FAF9F5] focus:border-[#B69654] transition-colors tracking-wide font-sans placeholder-stone-500"
                    />
                    <Mail className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-500" />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-[#B69654] hover:bg-[#FAF9F5] hover:text-[#1C1A17] text-white py-3 text-xs uppercase tracking-[0.2em] font-serif transition-colors duration-300 font-bold"
                  >
                    Gain Entry
                  </button>
                </form>
              )}
            </div>

            {/* Links Columns */}
            <div className="space-y-4">
              <h3 className="font-serif text-sm uppercase tracking-widest text-[#E5D2A6] font-semibold">Our Showrooms</h3>
              <ul className="space-y-2.5 text-xs text-stone-400 font-sans">
                <li><a href="#newyork" onClick={(e) => e.preventDefault()} className="hover:text-white transition">Fifth Avenue Showroom</a></li>
                <li><a href="#london" onClick={(e) => e.preventDefault()} className="hover:text-white transition">Mayfair Private Vault</a></li>
                <li><a href="#karachi" onClick={(e) => e.preventDefault()} className="hover:text-white transition">Clifton Showroom, Karachi</a></li>
                <li><a href="#store-locator" onClick={(e) => e.preventDefault()} className="hover:text-white transition">Full Store Locator Map</a></li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="font-serif text-sm uppercase tracking-widest text-[#E5D2A6] font-semibold">The Atelier</h3>
              <ul className="space-y-2.5 text-xs text-stone-400 font-sans">
                <li><a href="#philosophy" onClick={(e) => e.preventDefault()} className="hover:text-white transition">Our Design Philosophy</a></li>
                <li><a href="#metals" onClick={(e) => e.preventDefault()} className="hover:text-white transition">Ethical Metal Metallurgy</a></li>
                <li><a href="#diamonds" onClick={(e) => e.preventDefault()} className="hover:text-white transition">Natural vs Lab Diamond Policy</a></li>
                <li><a href="#bespoke" onClick={(e) => { e.preventDefault(); setSelectedCategory("all"); setSelectedSubCategory("Fine Jewelry"); }} className="hover:text-white transition">Custom Engraving &amp; Setting</a></li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="font-serif text-sm uppercase tracking-widest text-[#E5D2A6] font-semibold">Customer Services</h3>
              <ul className="space-y-2.5 text-xs text-stone-400 font-sans">
                <li><a href="#inquire" onClick={(e) => e.preventDefault()} className="hover:text-white transition">Concierge Inquiries</a></li>
                <li><a href="#appraisal" onClick={(e) => e.preventDefault()} className="hover:text-white transition">Complimentary Appraisals</a></li>
                <li><a href="#disclaimer" onClick={(e) => e.preventDefault()} className="hover:text-white transition">Private Security Shield Policy</a></li>
                <li><a href="#contact" onClick={(e) => e.preventDefault()} className="hover:text-white transition">Call Boutique: 021-37130271</a></li>
              </ul>
            </div>
          </div>

          {/* Social icons & copyright */}
          <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-stone-500 text-xxs tracking-widest space-y-4 md:space-y-0">
            <div className="flex flex-col items-center md:items-start space-y-1">
              <span>© {new Date().getFullYear()} AURA LUXE FINE JEWELERS. ALL RIGHTS RESERVED.</span>
              <span className="text-[10px] text-stone-600">Premium design mirror copy of luxury Prestige elements adapted for high jewelry.</span>
            </div>
            
            <div className="flex space-x-6 text-xs text-stone-400 uppercase font-serif tracking-widest">
              <span>karachi • london • milan • new york</span>
            </div>
          </div>
        </div>
      </footer>

      {/* 9. REAL-TIME CART DRAWER (PRESTIGE ACCORDION STYLE) */}
      {isCartOpen && (
        <div id="cart-drawer-backdrop" className="fixed inset-0 z-50 bg-[#1C1A17]/60 backdrop-blur-xs flex justify-end animate-fade-in">
          <div className="w-full max-w-md bg-[#FAF9F5] h-full flex flex-col justify-between shadow-2xl relative border-l border-[#DFD8C8]">
            
            {/* Header */}
            <div className="p-6 border-b border-[#EBE6DD] flex items-center justify-between">
              <div>
                <h3 className="font-serif text-lg uppercase tracking-widest font-semibold text-[#1C1A17]">Your Luxury Bag</h3>
                <p className="text-stone-500 text-[10px] uppercase tracking-wider">{cartCount} precious item(s) selected</p>
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                className="p-2 -mr-2 bg-stone-100 hover:bg-stone-200 transition-colors text-stone-800"
                aria-label="Close Bag"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Free Shipping Progress bar */}
            <div className="px-6 py-4 bg-stone-50 border-b border-[#EBE6DD]">
              {cartSubtotal >= shippingThreshold ? (
                <p className="text-[11px] font-sans text-emerald-800 font-semibold tracking-wider flex items-center space-x-2">
                  <CheckCircle className="w-4.5 h-4.5 text-emerald-600 shrink-0" />
                  <span>✦ Congratulations! Your hand-delivery is eligible for complimentary FedEx Insured Overnight Shipping.</span>
                </p>
              ) : (
                <div className="space-y-2">
                  <p className="text-stone-600 text-[11px] tracking-wide leading-relaxed">
                    You are exactly <span className="font-bold text-[#1C1A17] font-serif">${(shippingThreshold - cartSubtotal).toLocaleString()} USD</span> away from <span className="font-semibold text-[#B69654]">Complimentary Overnight Delivery</span>.
                  </p>
                  <div className="w-full bg-[#DFD8C8] h-1.5 rounded-none overflow-hidden">
                    <div
                      className="bg-[#B69654] h-full transition-all duration-500"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* List of checkout items */}
            <div className="flex-1 overflow-y-auto p-6 divide-y divide-[#EBE6DD]" id="bag-scroller">
              {cart.length === 0 ? (
                <div className="py-20 text-center space-y-4">
                  <ShoppingBag className="w-10 h-10 text-stone-300 mx-auto" />
                  <p className="text-xs uppercase tracking-widest text-[#7F7C73] font-serif">Your bag is empty</p>
                  <button
                    onClick={() => {
                      setIsCartOpen(false);
                      const element = document.getElementById("catalog-scroller");
                      element?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="text-[#1C1A17] hover:text-[#B69654] text-xs uppercase underline font-bold tracking-wider"
                  >
                    View Fine Collections
                  </button>
                </div>
              ) : (
                cart.map((item) => (
                  <div key={item.id} className="py-4 flex gap-4 items-start select-none">
                    <img
                      src={item.product.primaryImage}
                      alt={item.product.title}
                      className="w-16 h-20 object-cover bg-stone-100 border border-[#EBE6DD] shrink-0"
                      referrerPolicy="no-referrer"
                    />
                    <div className="flex-1 space-y-1">
                      <p className="text-[10px] uppercase text-[#B69654] tracking-wider font-semibold">{item.product.subCategory}</p>
                      <h4 className="font-serif text-xs text-[#1C1A17] font-semibold leading-tight line-clamp-2">{item.product.title}</h4>
                      <p className="text-[10px] text-stone-500">
                        {item.selectedMetal} / {item.selectedSize}
                      </p>
                      
                      {/* Qty Modify controls */}
                      <div className="flex items-center space-x-3 pt-2">
                        <div className="flex items-center border border-[#DFD8C8] bg-white">
                          <button
                            onClick={() => handleUpdateQty(item.id, -1)}
                            className="px-2 py-1 hover:bg-[#FAF9F5] text-stone-600 transition-colors"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs px-2 font-serif font-bold text-stone-900">{item.quantity}</span>
                          <button
                            onClick={() => handleUpdateQty(item.id, 1)}
                            className="px-2 py-1 hover:bg-[#FAF9F5] text-stone-600 transition-colors"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <button
                          onClick={() => handleRemoveFromCart(item.id)}
                          className="text-stone-400 hover:text-red-600 p-1 transition-colors"
                          title="Trash block item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    {/* Item cost */}
                    <div className="text-right">
                      <p className="font-serif text-xs font-bold text-[#1C1A17]">${(item.product.price * item.quantity).toLocaleString()}</p>
                      {item.quantity > 1 && (
                        <p className="text-[9px] text-[#7F7C73]">${item.product.price.toLocaleString()} each</p>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Bottom calculation drawer checkout action */}
            {cart.length > 0 && (
              <div className="p-6 border-t border-[#EBE6DD] bg-stone-50 space-y-4">
                <div className="flex justify-between items-center text-xs tracking-wider uppercase text-stone-500 font-serif">
                  <span>Subtotal</span>
                  <span className="text-sm font-bold text-[#1C1A17]">${cartSubtotal.toLocaleString()} USD</span>
                </div>
                <div className="text-[10px] text-stone-500 leading-normal font-sans">
                  * Complementary local taxes, FedEx GIA insurance packing, and customs duty handling are calculated at secure payment step.
                </div>
                
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      showToast("Redirecting your bag to AURA secure merchant payment window...");
                      setCart([]);
                      setIsCartOpen(false);
                    }}
                    className="w-full bg-[#1C1A17] hover:bg-[#B69654] text-[#FAF9F5] py-3.5 text-xs font-serif uppercase tracking-[0.2em] font-bold transition-all flex items-center justify-center space-x-2"
                  >
                    <ShieldCheck className="w-4.5 h-4.5" />
                    <span>Proceed to Secure Inquire</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 10. PRODUCT MEASUREMENTS / SIZING CHART DRAWER */}
      {isSizingOpen && sizingProduct && (
        <div id="sizing-drawer-backdrop" className="fixed inset-0 z-50 bg-[#1C1A17]/60 backdrop-blur-xs flex justify-end animate-fade-in">
          <div className="w-full max-w-md bg-[#FAF9F5] h-full flex flex-col justify-between shadow-2xl relative border-l border-[#DFD8C8]">
            <div className="p-6 border-b border-[#EBE6DD] flex items-center justify-between">
              <div>
                <h3 className="font-serif text-lg uppercase tracking-widest font-semibold text-[#1C1A17]">Appraisal &amp; Sizing</h3>
                <p className="text-stone-500 text-[10px] uppercase tracking-wider">{sizingProduct.title}</p>
              </div>
              <button
                onClick={() => {
                  setIsSizingOpen(false);
                  setSizingProduct(null);
                }}
                className="p-2 -mr-2 bg-stone-100 hover:bg-stone-200 transition-colors text-stone-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              <div className="text-center">
                <img
                  src={sizingProduct.primaryImage}
                  alt={sizingProduct.title}
                  className="w-32 h-40 object-cover bg-stone-100 border border-[#EBE6DD] mx-auto shadow-sm"
                  referrerPolicy="no-referrer"
                />
                <h4 className="font-serif text-sm font-semibold mt-3 text-stone-900">{sizingProduct.title}</h4>
                <p className="text-[10px] text-stone-400 mt-1">PRODUCT ID: {sizingProduct.sku}</p>
              </div>

              {/* Custom specs details grid */}
              <div className="space-y-4">
                <h5 className="text-[11px] font-bold tracking-widest uppercase font-sans text-stone-500 border-b pb-1.5">Atelier Spec Sheet</h5>
                
                <div className="grid grid-cols-2 gap-4 text-xs font-sans">
                  <div>
                    <span className="block text-stone-400 text-xxs uppercase">Setting Metal</span>
                    <span className="font-semibold text-stone-800">{sizingProduct.defaultMetal}</span>
                  </div>
                  <div>
                    <span className="block text-stone-400 text-xxs uppercase">Appraisal Certification</span>
                    <span className="font-semibold text-[#B69654]">GIA Wax-Sealed</span>
                  </div>
                  <div>
                    <span className="block text-stone-400 text-xxs uppercase">Carat Diamond Weight</span>
                    <span className="font-semibold text-stone-800">2.5 Carats (Peak)</span>
                  </div>
                  <div>
                    <span className="block text-stone-400 text-xxs uppercase">Grade Clarity</span>
                    <span className="font-semibold text-stone-800">D-Flawless (VVS1)</span>
                  </div>
                </div>

                <p className="text-xs text-stone-500 leading-relaxed font-light pt-2">
                  {sizingProduct.description}
                </p>
              </div>

              {/* Dynamic comparative size table */}
              <div className="space-y-3">
                <h5 className="text-[11px] font-bold tracking-widest uppercase font-sans text-stone-500 border-b pb-1.5">Appraisal Sizing Charts</h5>
                
                {sizingProduct.category === "Rings" ? (
                  <table className="w-full text-center border-collapse border border-stone-200 text-xs font-sans">
                    <thead>
                      <tr className="bg-stone-100 text-stone-700">
                        <th className="border border-stone-200 py-1.5">Showroom Ring Size</th>
                        <th className="border border-stone-200 py-1.5">Diameter (mm)</th>
                        <th className="border border-[#EBE6DD]">Circumference (mm)</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="border border-[#EBE6DD] py-2 font-bold font-serif">US 5</td>
                        <td className="border border-[#EBE6DD] text-stone-600">15.7 mm</td>
                        <td className="border border-[#EBE6DD] text-stone-600">49.3 mm</td>
                      </tr>
                      <tr>
                        <td className="border border-[#EBE6DD] py-2 font-bold font-serif">US 6</td>
                        <td className="border border-[#EBE6DD] text-stone-600">16.5 mm</td>
                        <td className="border border-[#EBE6DD] text-stone-600">51.8 mm</td>
                      </tr>
                      <tr>
                        <td className="border border-[#EBE6DD] py-2 font-bold font-serif">US 7</td>
                        <td className="border border-[#EBE6DD] text-stone-600">17.3 mm</td>
                        <td className="border border-[#EBE6DD] text-stone-600">54.4 mm</td>
                      </tr>
                      <tr>
                        <td className="border border-[#EBE6DD] py-2 font-bold font-serif">US 8</td>
                        <td className="border border-[#EBE6DD] text-stone-600">18.1 mm</td>
                        <td className="border border-[#EBE6DD] text-stone-600">56.9 mm</td>
                      </tr>
                    </tbody>
                  </table>
                ) : (
                  <table className="w-full text-center border-collapse border border-stone-200 text-xs font-sans">
                    <thead>
                      <tr className="bg-stone-100 text-stone-700">
                        <th className="border border-stone-200 py-1.5">Necklace / Bracelet Length</th>
                        <th className="border border-stone-200 py-1.5">Format Metric</th>
                        <th className="border border-[#EBE6DD]">Appraisal Setting</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="border border-[#EBE6DD] py-2 font-bold font-serif">16 Inch</td>
                        <td className="border border-[#EBE6DD] text-stone-600">40 cm</td>
                        <td className="border border-[#EBE6DD] text-stone-600">Choker / Collar</td>
                      </tr>
                      <tr>
                        <td className="border border-[#EBE6DD] py-2 font-bold font-serif">18 Inch</td>
                        <td className="border border-[#EBE6DD] text-stone-600">45 cm</td>
                        <td className="border border-[#EBE6DD] text-stone-600">Princess Length</td>
                      </tr>
                      <tr>
                        <td className="border border-[#EBE6DD] py-2 font-bold font-serif">20 Inch</td>
                        <td className="border border-[#EBE6DD] text-stone-600">50 cm</td>
                        <td className="border border-[#EBE6DD] text-stone-600">Matinee Grace</td>
                      </tr>
                    </tbody>
                  </table>
                )}
              </div>
            </div>

            <div className="p-6 bg-stone-50 border-t border-[#EBE6DD]">
              {sizingProduct.category === "Rings" && (
                <button
                  onClick={() => {
                    setIsSizingOpen(false);
                    setIsRingSizerOpen(true);
                  }}
                  className="w-full bg-white border border-[#B69654] text-[#B69654] hover:bg-[#B69654] hover:text-white py-3 text-xs font-serif uppercase tracking-[0.2em] font-semibold transition-colors flex items-center justify-center space-x-2 mb-3 cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Use Interactive Ring Sizer</span>
                </button>
              )}
              <button
                onClick={() => {
                  handleAddToCart(sizingProduct);
                  setIsSizingOpen(false);
                }}
                className="w-full bg-[#1C1A17] hover:bg-[#B69654] text-white py-3.5 text-xs font-serif uppercase tracking-[0.2em] font-semibold transition-colors flex items-center justify-center space-x-2"
              >
                <span>Add Sizing Default to Bag</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Ring Sizer Master Interactive Modal */}
      <RingSizerModal isOpen={isRingSizerOpen} onClose={() => setIsRingSizerOpen(false)} />

      {/* 11. SIMPLE BOTTOM CHAT CONCIERGE BUTTON */}
      <div className="fixed bottom-6 left-6 z-40">
        <button
          onClick={() => showToast("Boutique Concierge is on standby. Call 021-37130271 for custom inquiries.")}
          className="bg-[#B69654] text-[#FAF9F5] p-3.5 rounded-full shadow-2xl hover:bg-[#1C1A17] hover:scale-105 transition-all flex items-center justify-center cursor-pointer group"
          title="Direct Concierge Consultation"
        >
          <MessageCircle className="w-6 h-6 animate-pulse" />
          <span className="max-w-0 overflow-hidden group-hover:max-w-xs group-hover:ml-2.5 transition-all text-xxs uppercase tracking-widest font-serif block">
            Concierge Chat
          </span>
        </button>
      </div>

      </div>
      {/* CSS-driven printable layout */}
      <PrintableRingSizer />
      <SpeedInsights />
    </>
  );
}
