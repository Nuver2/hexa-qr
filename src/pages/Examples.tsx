import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  ArrowLeft, 
  Download, 
  Copy, 
  Heart, 
  Star, 
  Palette, 
  Sparkles,
  QrCode,
  Globe,
  Wifi,
  User,
  Mail,
  MessageCircle,
  Phone,
  MapPin,
  Calendar,
  Instagram,
  Send,
  MessageCircle as WhatsApp,
  Bitcoin,
  Youtube,
  Music,
  Linkedin,
  Twitter,
  Facebook,
  Video,
  CreditCard,
  Smartphone,
  Camera,
  Gift,
  FileText,
  RotateCcw
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import { useEntranceAnimation, useStaggeredAnimation } from "@/hooks/use-entrance-animation";

interface QRExample {
  id: string;
  name: string;
  description: string;
  category: string;
  tags: string[];
  isFavorite: boolean;
  preview: string;
  style: {
    dotsColor: string;
    backgroundColor: string;
    cornersSquareColor: string;
    cornersDotColor: string;
    dotsType: string;
    cornersSquareType: string;
    cornersDotType: string;
    borderRadius: number;
    borderWidth: number;
    borderColor: string;
    shadowEnabled: boolean;
    shadowColor: string;
    shadowBlur: number;
    shadowOffsetX: number;
    shadowOffsetY: number;
  };
  data: {
    text: string;
    type: string;
  };
}

const qrExamples: QRExample[] = [
  // Minimalist Examples
  {
    id: "minimalist-clean",
    name: "Minimalist Clean",
    description: "Ultra-clean design with maximum simplicity and readability",
    category: "Minimalist",
    tags: ["minimalist", "simple", "clean", "monochrome"],
    isFavorite: false,
    preview: "https://hexaqr.com",
    style: {
      dotsColor: "#1a1a1a",
      backgroundColor: "#ffffff",
      cornersSquareColor: "#1a1a1a",
      cornersDotColor: "#1a1a1a",
      dotsType: "square",
      cornersSquareType: "square",
      cornersDotType: "square",
      borderRadius: 0,
      borderWidth: 0,
      borderColor: "transparent",
      shadowEnabled: false,
      shadowColor: "transparent",
      shadowBlur: 0,
      shadowOffsetX: 0,
      shadowOffsetY: 0
    },
    data: {
      text: "https://hexaqr.com",
      type: "url"
    }
  },
  {
    id: "minimalist-soft",
    name: "Minimalist Soft",
    description: "Gentle curves with subtle shadows for a modern touch",
    category: "Minimalist",
    tags: ["minimalist", "soft", "rounded", "subtle"],
    isFavorite: false,
    preview: "https://hexaqr.com",
    style: {
      dotsColor: "#374151",
      backgroundColor: "#ffffff",
      cornersSquareColor: "#6b7280",
      cornersDotColor: "#374151",
      dotsType: "classy-rounded",
      cornersSquareType: "extra-rounded",
      cornersDotType: "square",
      borderRadius: 12,
      borderWidth: 0,
      borderColor: "transparent",
      shadowEnabled: true,
      shadowColor: "#374151",
      shadowBlur: 8,
      shadowOffsetX: 0,
      shadowOffsetY: 2
    },
    data: {
      text: "https://hexaqr.com",
      type: "url"
    }
  },

  // Gradient Examples
  {
    id: "gradient-sunset",
    name: "Sunset Glow",
    description: "Warm sunset colors with golden hour vibes",
    category: "Gradient",
    tags: ["gradient", "sunset", "warm", "orange", "yellow"],
    isFavorite: true,
    preview: "https://hexaqr.com",
    style: {
      dotsColor: "#f97316",
      backgroundColor: "#ffffff",
      cornersSquareColor: "#eab308",
      cornersDotColor: "#f97316",
      dotsType: "classy-rounded",
      cornersSquareType: "extra-rounded",
      cornersDotType: "square",
      borderRadius: 16,
      borderWidth: 0,
      borderColor: "transparent",
      shadowEnabled: true,
      shadowColor: "#f97316",
      shadowBlur: 20,
      shadowOffsetX: 0,
      shadowOffsetY: 4
    },
    data: {
      text: "https://hexaqr.com",
      type: "url"
    }
  },
  {
    id: "gradient-ocean",
    name: "Ocean Depths",
    description: "Deep ocean blues with aqua highlights",
    category: "Gradient",
    tags: ["gradient", "ocean", "blue", "aqua", "deep"],
    isFavorite: false,
    preview: "https://hexaqr.com",
    style: {
      dotsColor: "#2563eb",
      backgroundColor: "#ffffff",
      cornersSquareColor: "#0891b2",
      cornersDotColor: "#2563eb",
      dotsType: "classy-rounded",
      cornersSquareType: "dot",
      cornersDotType: "square",
      borderRadius: 20,
      borderWidth: 0,
      borderColor: "transparent",
      shadowEnabled: true,
      shadowColor: "#2563eb",
      shadowBlur: 25,
      shadowOffsetX: 0,
      shadowOffsetY: 6
    },
    data: {
      text: "https://hexaqr.com",
      type: "url"
    }
  },

  // Creative Examples
  {
    id: "creative-neon",
    name: "Neon Cyberpunk",
    description: "Cyberpunk-inspired with glowing neon effects",
    category: "Creative",
    tags: ["creative", "neon", "cyberpunk", "futuristic", "glow"],
    isFavorite: true,
    preview: "https://hexaqr.com",
    style: {
      dotsColor: "#c084fc",
      backgroundColor: "#0a0a0a",
      cornersSquareColor: "#22d3ee",
      cornersDotColor: "#c084fc",
      dotsType: "classy-rounded",
      cornersSquareType: "dot",
      cornersDotType: "square",
      borderRadius: 12,
      borderWidth: 2,
      borderColor: "#c084fc",
      shadowEnabled: true,
      shadowColor: "#c084fc",
      shadowBlur: 25,
      shadowOffsetX: 0,
      shadowOffsetY: 0
    },
    data: {
      text: "https://hexaqr.com",
      type: "url"
    }
  },
  {
    id: "creative-pastel",
    name: "Pastel Dreams",
    description: "Soft pastel colors with dreamy atmosphere",
    category: "Creative",
    tags: ["creative", "pastel", "soft", "dreamy", "pink"],
    isFavorite: false,
    preview: "https://hexaqr.com",
    style: {
      dotsColor: "#ec4899",
      backgroundColor: "#ffffff",
      cornersSquareColor: "#38bdf8",
      cornersDotColor: "#ec4899",
      dotsType: "classy-rounded",
      cornersSquareType: "extra-rounded",
      cornersDotType: "square",
      borderRadius: 20,
      borderWidth: 0,
      borderColor: "transparent",
      shadowEnabled: true,
      shadowColor: "#ec4899",
      shadowBlur: 12,
      shadowOffsetX: 0,
      shadowOffsetY: 3
    },
    data: {
      text: "https://hexaqr.com",
      type: "url"
    }
  },

  // Business Examples
  {
    id: "corporate-classic",
    name: "Corporate Classic",
    description: "Professional navy and gray design for corporate use",
    category: "Business",
    tags: ["professional", "corporate", "business", "clean"],
    isFavorite: false,
    preview: "https://hexaqr.com",
    style: {
      dotsColor: "#1e3a8a",
      backgroundColor: "#ffffff",
      cornersSquareColor: "#374151",
      cornersDotColor: "#6b7280",
      dotsType: "square",
      cornersSquareType: "square",
      cornersDotType: "square",
      borderRadius: 8,
      borderWidth: 2,
      borderColor: "#e5e7eb",
      shadowEnabled: true,
      shadowColor: "#000000",
      shadowBlur: 10,
      shadowOffsetX: 0,
      shadowOffsetY: 2
    },
    data: {
      text: "https://hexaqr.com",
      type: "url"
    }
  },
  {
    id: "business-luxury",
    name: "Business Luxury",
    description: "Premium gold and black for executive use",
    category: "Business",
    tags: ["business", "luxury", "premium", "gold", "executive"],
    isFavorite: true,
    preview: "https://hexaqr.com",
    style: {
      dotsColor: "#eab308",
      backgroundColor: "#ffffff",
      cornersSquareColor: "#1a1a1a",
      cornersDotColor: "#eab308",
      dotsType: "classy-rounded",
      cornersSquareType: "extra-rounded",
      cornersDotType: "square",
      borderRadius: 12,
      borderWidth: 2,
      borderColor: "#eab308",
      shadowEnabled: true,
      shadowColor: "#eab308",
      shadowBlur: 18,
      shadowOffsetX: 0,
      shadowOffsetY: 4
    },
    data: {
      text: "https://hexaqr.com",
      type: "url"
    }
  },

  // Technology Examples
  {
    id: "tech-neon",
    name: "Tech Neon",
    description: "Futuristic design with vibrant gradients",
    category: "Technology",
    tags: ["technology", "neon", "futuristic", "purple", "gradient"],
    isFavorite: false,
    preview: "https://hexaqr.com",
    style: {
      dotsColor: "#a855f7",
      backgroundColor: "#ffffff",
      cornersSquareColor: "#3b82f6",
      cornersDotColor: "#a855f7",
      dotsType: "classy-rounded",
      cornersSquareType: "dot",
      cornersDotType: "square",
      borderRadius: 10,
      borderWidth: 0,
      borderColor: "transparent",
      shadowEnabled: true,
      shadowColor: "#a855f7",
      shadowBlur: 25,
      shadowOffsetX: 0,
      shadowOffsetY: 5
    },
    data: {
      text: "https://hexaqr.com",
      type: "url"
    }
  },
  {
    id: "tech-circuit",
    name: "Circuit Board",
    description: "Electronic circuit-inspired design",
    category: "Technology",
    tags: ["technology", "circuit", "electronic", "green", "tech"],
    isFavorite: false,
    preview: "https://hexaqr.com",
    style: {
      dotsColor: "#10b981",
      backgroundColor: "#1a1a1a",
      cornersSquareColor: "#10b981",
      cornersDotColor: "#10b981",
      dotsType: "square",
      cornersSquareType: "square",
      cornersDotType: "square",
      borderRadius: 4,
      borderWidth: 1,
      borderColor: "#10b981",
      shadowEnabled: true,
      shadowColor: "#10b981",
      shadowBlur: 15,
      shadowOffsetX: 0,
      shadowOffsetY: 2
    },
    data: {
      text: "https://hexaqr.com",
      type: "url"
    }
  },

  // Seasonal Examples
  {
    id: "seasonal-spring",
    name: "Spring Bloom",
    description: "Fresh spring colors with nature vibes",
    category: "Seasonal",
    tags: ["seasonal", "spring", "nature", "fresh", "green"],
    isFavorite: false,
    preview: "https://hexaqr.com",
    style: {
      dotsColor: "#10b981",
      backgroundColor: "#ffffff",
      cornersSquareColor: "#eab308",
      cornersDotColor: "#10b981",
      dotsType: "classy-rounded",
      cornersSquareType: "extra-rounded",
      cornersDotType: "square",
      borderRadius: 16,
      borderWidth: 0,
      borderColor: "transparent",
      shadowEnabled: true,
      shadowColor: "#10b981",
      shadowBlur: 12,
      shadowOffsetX: 0,
      shadowOffsetY: 3
    },
    data: {
      text: "https://hexaqr.com",
      type: "url"
    }
  },
  {
    id: "seasonal-winter",
    name: "Winter Frost",
    description: "Cool winter blues with icy effects",
    category: "Seasonal",
    tags: ["seasonal", "winter", "cold", "blue", "frost"],
    isFavorite: false,
    preview: "https://hexaqr.com",
    style: {
      dotsColor: "#0891b2",
      backgroundColor: "#ffffff",
      cornersSquareColor: "#2563eb",
      cornersDotColor: "#0891b2",
      dotsType: "classy-rounded",
      cornersSquareType: "extra-rounded",
      cornersDotType: "square",
      borderRadius: 20,
      borderWidth: 0,
      borderColor: "transparent",
      shadowEnabled: true,
      shadowColor: "#0891b2",
      shadowBlur: 20,
      shadowOffsetX: 0,
      shadowOffsetY: 4
    },
    data: {
      text: "https://hexaqr.com",
      type: "url"
    }
  }
];

const categories = ["All", "Minimalist", "Gradient", "Creative", "Business", "Technology", "Seasonal"];

export default function Examples() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [favorites, setFavorites] = useState<string[]>([]);

  // Entrance animations
  const headerAnimation = useEntranceAnimation({ delay: 50 });
  const heroAnimation = useEntranceAnimation({ delay: 100 });
  const categoryAnimation = useEntranceAnimation({ delay: 150 });
  
  // Staggered animations for example cards
  const exampleCards = useStaggeredAnimation(filteredExamples.length, 50, 200);

  const filteredExamples = selectedCategory === "All" 
    ? qrExamples 
    : qrExamples.filter(example => example.category === selectedCategory);

  const toggleFavorite = (id: string) => {
    setFavorites(prev => 
      prev.includes(id) 
        ? prev.filter(favId => favId !== id)
        : [...prev, id]
    );
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied!",
      description: "QR code data copied to clipboard"
    });
  };

  const getIconForType = (type: string) => {
    switch (type) {
      case "url": return <Globe className="w-4 h-4" />;
      case "wifi": return <Wifi className="w-4 h-4" />;
      case "vcard": return <User className="w-4 h-4" />;
      case "email": return <Mail className="w-4 h-4" />;
      case "sms": return <MessageCircle className="w-4 h-4" />;
      case "tel": return <Phone className="w-4 h-4" />;
      case "geo": return <MapPin className="w-4 h-4" />;
      case "event": return <Calendar className="w-4 h-4" />;
      case "instagram": return <Instagram className="w-4 h-4" />;
      case "telegram": return <Send className="w-4 h-4" />;
      case "whatsapp": return <WhatsApp className="w-4 h-4" />;
      case "bitcoin": return <Bitcoin className="w-4 h-4" />;
      case "youtube": return <Youtube className="w-4 h-4" />;
      case "spotify": return <Music className="w-4 h-4" />;
      case "linkedin": return <Linkedin className="w-4 h-4" />;
      case "twitter": return <Twitter className="w-4 h-4" />;
      case "facebook": return <Facebook className="w-4 h-4" />;
      case "zoom": return <Video className="w-4 h-4" />;
      case "paypal": return <CreditCard className="w-4 h-4" />;
      case "appstore": return <Smartphone className="w-4 h-4" />;
      default: return <QrCode className="w-4 h-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div 
        className="border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60"
        style={headerAnimation.animationStyles}
      >
        <div className="container flex h-16 items-center">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate("/")}
            className="mr-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Generator
          </Button>
          <div className="flex items-center space-x-2">
            <Sparkles className="w-5 h-5 text-primary" />
            <h1 className="text-xl font-semibold">QR Code Examples</h1>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <div className="container py-12">
        <div 
          className="text-center space-y-4 mb-12"
          style={heroAnimation.animationStyles}
        >
          <h2 className="text-3xl md:text-4xl font-bold">
            <span className="text-gradient">Beautiful QR Code Examples</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore stunning QR code designs and get inspired for your next creation. 
            Each example showcases different styles, colors, and effects.
          </p>
        </div>

        {/* Category Filter */}
        <div 
          className="flex justify-center mb-8"
          style={categoryAnimation.animationStyles}
        >
          <Tabs value={selectedCategory} onValueChange={setSelectedCategory}>
            <TabsList className="grid w-full grid-cols-7">
              {categories.map((category) => (
                <TabsTrigger key={category} value={category}>
                  {category}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>

        {/* Examples Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredExamples.map((example, index) => (
            <Card 
              key={example.id} 
              className="group hover:shadow-glow hover:scale-[1.02] transition-all duration-300"
              style={{
                opacity: exampleCards[index] ? 1 : 0,
                transform: exampleCards[index] ? 'translateY(0) scale(1)' : 'translateY(20px) scale(0.95)',
                transition: `all 600ms cubic-bezier(0.4, 0, 0.2, 1) ${400 + (index * 100)}ms`,
              }}
            >
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-lg font-semibold group-hover:text-primary transition-colors">
                      {example.name}
                    </CardTitle>
                    <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                      {example.description}
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => toggleFavorite(example.id)}
                    className="p-2 h-8 w-8 hover:bg-muted/50"
                  >
                    <Heart 
                      className={`w-4 h-4 ${favorites.includes(example.id) ? 'fill-red-500 text-red-500' : 'text-muted-foreground'}`} 
                    />
                  </Button>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                {/* QR Code Preview */}
                <div className="bg-muted/30 rounded-xl p-6 flex items-center justify-center">
                  <div 
                    className="w-24 h-24 rounded-lg transition-all duration-300 group-hover:scale-105"
                    style={{
                      backgroundColor: example.style.backgroundColor,
                      borderRadius: `${example.style.borderRadius}px`,
                      border: example.style.borderWidth > 0 ? `${example.style.borderWidth}px solid ${example.style.borderColor}` : 'none',
                      boxShadow: example.style.shadowEnabled ? 
                        `${example.style.shadowOffsetX}px ${example.style.shadowOffsetY}px ${example.style.shadowBlur}px ${example.style.shadowColor}` : 'none'
                    }}
                  >
                    <div className="w-full h-full p-3 flex items-center justify-center">
                      <div className="grid grid-cols-5 gap-[2px] w-12 h-12">
                        {/* Corner squares */}
                        <div 
                          className="col-span-2 row-span-2"
                          style={{
                            backgroundColor: example.style.cornersSquareColor,
                            borderRadius: example.style.cornersSquareType === 'extra-rounded' ? '4px' : 
                                         example.style.cornersSquareType === 'dot' ? '50%' : '2px'
                          }}
                        />
                        <div className="w-full h-full" style={{ backgroundColor: example.style.dotsColor, borderRadius: example.style.dotsType === 'dots' ? '50%' : '2px' }} />
                        <div 
                          className="col-span-2 row-span-2"
                          style={{
                            backgroundColor: example.style.cornersSquareColor,
                            borderRadius: example.style.cornersSquareType === 'extra-rounded' ? '4px' : 
                                         example.style.cornersSquareType === 'dot' ? '50%' : '2px'
                          }}
                        />
                        
                        {/* Data dots pattern */}
                        {Array.from({ length: 15 }).map((_, i) => (
                          <div
                            key={i}
                            className="w-full h-full"
                            style={{
                              backgroundColor: Math.random() > 0.3 ? example.style.dotsColor : 'transparent',
                              borderRadius: example.style.dotsType === 'dots' ? '50%' : '2px'
                            }}
                          />
                        ))}
                        
                        {/* Bottom corner */}
                        <div 
                          className="col-span-2 row-span-2"
                          style={{
                            backgroundColor: example.style.cornersSquareColor,
                            borderRadius: example.style.cornersSquareType === 'extra-rounded' ? '4px' : 
                                         example.style.cornersSquareType === 'dot' ? '50%' : '2px'
                          }}
                        />
                        <div className="col-span-3" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {example.tags.slice(0, 3).map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                  {example.tags.length > 3 && (
                    <Badge variant="outline" className="text-xs">
                      +{example.tags.length - 3}
                    </Badge>
                  )}
                </div>

                {/* QR Type Info */}
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  {getIconForType(example.data.type)}
                  <span className="capitalize">{example.data.type}</span>
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="flex-1"
                    onClick={() => copyToClipboard(example.data.text)}
                  >
                    <Copy className="w-4 h-4 mr-2" />
                    Copy Data
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => navigate("/", { state: { loadExample: example } })}
                  >
                    <Palette className="w-4 h-4 mr-2" />
                    Use Style
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Empty State */}
        {filteredExamples.length === 0 && (
          <div 
            className="text-center py-12"
            style={{
              opacity: categoryAnimation.isVisible ? 1 : 0,
              transform: categoryAnimation.isVisible ? 'translateY(0) scale(1)' : 'translateY(20px) scale(0.95)',
              transition: `all 600ms cubic-bezier(0.4, 0, 0.2, 1) 500ms`,
            }}
          >
            <QrCode className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium mb-2">No examples found</h3>
            <p className="text-muted-foreground">Try selecting a different category</p>
          </div>
        )}
      </div>
    </div>
  );
}
