import { QRStyle } from './qr-generator';

export interface IndustryPreset {
  id: string;
  name: string;
  industry: string;
  description: string;
  style: QRStyle;
  tags: string[];
  featured?: boolean;
}

export const industryPresets: IndustryPreset[] = [
  // === MINIMALIST COLLECTION ===
  {
    id: 'minimalist-clean',
    name: 'Minimalist Clean',
    industry: 'Minimalist',
    description: 'Ultra-clean design with maximum simplicity',
    style: {
      dotsType: 'square',
      cornersSquareType: 'square',
      cornersDotType: 'square',
      dotsColor: 'hsl(220, 13%, 18%)',
      backgroundColor: 'hsl(0, 0%, 100%)',
      cornersSquareColor: 'hsl(220, 13%, 18%)',
      cornersDotColor: 'hsl(220, 13%, 18%)',
      backgroundGradient: undefined,
      borderRadius: 0,
      borderWidth: 0,
      borderColor: 'transparent',
      shadowEnabled: false,
      shadowColor: 'transparent',
      shadowBlur: 0,
      shadowOffsetX: 0,
      shadowOffsetY: 0
    },
    tags: ['minimalist', 'simple', 'clean', 'monochrome'],
    featured: true
  },
  {
    id: 'minimalist-soft',
    name: 'Minimalist Soft',
    industry: 'Minimalist',
    description: 'Gentle curves with subtle shadows',
    style: {
      dotsType: 'classy-rounded',
      cornersSquareType: 'extra-rounded',
      cornersDotType: 'square',
      dotsColor: 'hsl(var(--foreground))',
      backgroundColor: 'hsl(var(--background))',
      cornersSquareColor: 'hsl(var(--muted-foreground))',
      cornersDotColor: 'hsl(var(--foreground))',
      backgroundGradient: undefined,
      borderRadius: 12,
      borderWidth: 0,
      borderColor: 'transparent',
      shadowEnabled: true,
      shadowColor: 'hsl(var(--foreground))',
      shadowBlur: 8,
      shadowOffsetX: 0,
      shadowOffsetY: 2
    },
    tags: ['minimalist', 'soft', 'rounded', 'subtle'],
    featured: true
  },

  // === GRADIENT COLLECTION ===
  {
    id: 'gradient-sunset',
    name: 'Sunset Glow',
    industry: 'Gradient',
    description: 'Warm sunset colors with golden hour vibes',
    style: {
      dotsType: 'classy-rounded',
      cornersSquareType: 'extra-rounded',
      cornersDotType: 'square',
      dotsColor: 'hsl(14, 100%, 57%)',
      backgroundColor: 'hsl(0, 0%, 100%)',
      cornersSquareColor: 'hsl(45, 100%, 51%)',
      cornersDotColor: 'hsl(14, 100%, 57%)',
      backgroundGradient: {
        type: 'linear',
        rotation: 135,
        colorStops: [
          { color: 'hsl(45, 100%, 96%)', offset: 0 },
          { color: 'hsl(14, 100%, 94%)', offset: 50 },
          { color: 'hsl(351, 100%, 96%)', offset: 100 }
        ]
      },
      borderRadius: 16,
      borderWidth: 0,
      borderColor: 'transparent',
      shadowEnabled: true,
      shadowColor: 'hsl(14, 100%, 57%)',
      shadowBlur: 20,
      shadowOffsetX: 0,
      shadowOffsetY: 4
    },
    tags: ['gradient', 'sunset', 'warm', 'orange', 'yellow'],
    featured: true
  },
  {
    id: 'gradient-ocean',
    name: 'Ocean Depths',
    industry: 'Gradient',
    description: 'Deep ocean blues with aqua highlights',
    style: {
      dotsType: 'classy-rounded',
      cornersSquareType: 'dot',
      cornersDotType: 'square',
      dotsColor: 'hsl(212, 100%, 45%)',
      backgroundColor: 'hsl(0, 0%, 100%)',
      cornersSquareColor: 'hsl(194, 100%, 45%)',
      cornersDotColor: 'hsl(212, 100%, 45%)',
      backgroundGradient: {
        type: 'radial',
        rotation: 0,
        colorStops: [
          { color: 'hsl(194, 100%, 97%)', offset: 0 },
          { color: 'hsl(212, 100%, 95%)', offset: 50 },
          { color: 'hsl(234, 100%, 97%)', offset: 100 }
        ]
      },
      borderRadius: 20,
      borderWidth: 0,
      borderColor: 'transparent',
      shadowEnabled: true,
      shadowColor: 'hsl(212, 100%, 45%)',
      shadowBlur: 25,
      shadowOffsetX: 0,
      shadowOffsetY: 6
    },
    tags: ['gradient', 'ocean', 'blue', 'aqua', 'deep'],
    featured: true
  },
  {
    id: 'gradient-aurora',
    name: 'Aurora Borealis',
    industry: 'Gradient',
    description: 'Mystical aurora colors with magical glow',
    style: {
      dotsType: 'classy-rounded',
      cornersSquareType: 'extra-rounded',
      cornersDotType: 'square',
      dotsColor: 'hsl(271, 81%, 56%)',
      backgroundColor: 'hsl(0, 0%, 100%)',
      cornersSquareColor: 'hsl(158, 64%, 52%)',
      cornersDotColor: 'hsl(271, 81%, 56%)',
      backgroundGradient: {
        type: 'linear',
        rotation: 60,
        colorStops: [
          { color: 'hsl(271, 100%, 98%)', offset: 0 },
          { color: 'hsl(158, 100%, 96%)', offset: 50 },
          { color: 'hsl(194, 100%, 98%)', offset: 100 }
        ]
      },
      borderRadius: 18,
      borderWidth: 0,
      borderColor: 'transparent',
      shadowEnabled: true,
      shadowColor: 'hsl(271, 81%, 56%)',
      shadowBlur: 30,
      shadowOffsetX: 0,
      shadowOffsetY: 8
    },
    tags: ['gradient', 'aurora', 'mystical', 'purple', 'green'],
    featured: true
  },

  // === GEOMETRIC COLLECTION ===
  {
    id: 'geometric-hexagon',
    name: 'Hexagon Pattern',
    industry: 'Geometric',
    description: 'Modern hexagonal design with sharp edges',
    style: {
      dotsType: 'square',
      cornersSquareType: 'square',
      cornersDotType: 'square',
      dotsColor: 'hsl(var(--primary))',
      backgroundColor: 'hsl(var(--background))',
      cornersSquareColor: 'hsl(var(--accent))',
      cornersDotColor: 'hsl(var(--primary))',
      backgroundGradient: undefined,
      borderRadius: 0,
      borderWidth: 2,
      borderColor: 'hsl(var(--border))',
      shadowEnabled: false,
      shadowColor: 'transparent',
      shadowBlur: 0,
      shadowOffsetX: 0,
      shadowOffsetY: 0
    },
    tags: ['geometric', 'hexagon', 'sharp', 'modern', 'angular'],
    featured: true
  },
  {
    id: 'geometric-diamond',
    name: 'Diamond Grid',
    industry: 'Geometric',
    description: 'Elegant diamond pattern with precise angles',
    style: {
      dotsType: 'classy-rounded',
      cornersSquareType: 'square',
      cornersDotType: 'square',
      dotsColor: 'hsl(262, 83%, 58%)',
      backgroundColor: 'hsl(0, 0%, 100%)',
      cornersSquareColor: 'hsl(262, 83%, 58%)',
      cornersDotColor: 'hsl(262, 83%, 58%)',
      backgroundGradient: {
        type: 'linear',
        rotation: 45,
        colorStops: [
          { color: 'hsl(0, 0%, 100%)', offset: 0 },
          { color: 'hsl(262, 100%, 99%)', offset: 100 }
        ]
      },
      borderRadius: 8,
      borderWidth: 1,
      borderColor: 'hsl(262, 83%, 58%)',
      shadowEnabled: true,
      shadowColor: 'hsl(262, 83%, 58%)',
      shadowBlur: 15,
      shadowOffsetX: 0,
      shadowOffsetY: 3
    },
    tags: ['geometric', 'diamond', 'elegant', 'purple', 'precise'],
    featured: true
  },

  // === CREATIVE COLLECTION ===
  {
    id: 'creative-neon',
    name: 'Neon Cyberpunk',
    industry: 'Creative',
    description: 'Cyberpunk-inspired with glowing neon effects',
    style: {
      dotsType: 'classy-rounded',
      cornersSquareType: 'dot',
      cornersDotType: 'square',
      dotsColor: 'hsl(300, 100%, 70%)',
      backgroundColor: 'hsl(240, 100%, 5%)',
      cornersSquareColor: 'hsl(180, 100%, 50%)',
      cornersDotColor: 'hsl(300, 100%, 70%)',
      backgroundGradient: {
        type: 'radial',
        rotation: 0,
        colorStops: [
          { color: 'hsl(240, 100%, 5%)', offset: 0 },
          { color: 'hsl(260, 100%, 8%)', offset: 100 }
        ]
      },
      borderRadius: 12,
      borderWidth: 2,
      borderColor: 'hsl(300, 100%, 70%)',
      shadowEnabled: true,
      shadowColor: 'hsl(300, 100%, 70%)',
      shadowBlur: 25,
      shadowOffsetX: 0,
      shadowOffsetY: 0
    },
    tags: ['creative', 'neon', 'cyberpunk', 'futuristic', 'glow'],
    featured: true
  },
  {
    id: 'creative-pastel',
    name: 'Pastel Dreams',
    industry: 'Creative',
    description: 'Soft pastel colors with dreamy atmosphere',
    style: {
      dotsType: 'classy-rounded',
      cornersSquareType: 'extra-rounded',
      cornersDotType: 'square',
      dotsColor: 'hsl(327, 73%, 70%)',
      backgroundColor: 'hsl(0, 0%, 100%)',
      cornersSquareColor: 'hsl(202, 100%, 70%)',
      cornersDotColor: 'hsl(327, 73%, 70%)',
      backgroundGradient: {
        type: 'linear',
        rotation: 120,
        colorStops: [
          { color: 'hsl(327, 100%, 98%)', offset: 0 },
          { color: 'hsl(270, 100%, 98%)', offset: 50 },
          { color: 'hsl(202, 100%, 98%)', offset: 100 }
        ]
      },
      borderRadius: 20,
      borderWidth: 0,
      borderColor: 'transparent',
      shadowEnabled: true,
      shadowColor: 'hsl(327, 73%, 70%)',
      shadowBlur: 12,
      shadowOffsetX: 0,
      shadowOffsetY: 3
    },
    tags: ['creative', 'pastel', 'soft', 'dreamy', 'pink'],
    featured: true
  },

  // === BUSINESS/CORPORATE ===
  {
    id: 'corporate-classic',
    name: 'Corporate Classic',
    industry: 'Business',
    description: 'Professional navy and gray design for corporate use',
    style: {
      dotsType: 'square',
      cornersSquareType: 'square',
      cornersDotType: 'square',
      dotsColor: 'hsl(214, 50%, 25%)',
      backgroundColor: 'hsl(var(--background))',
      cornersSquareColor: 'hsl(215, 25%, 27%)',
      cornersDotColor: 'hsl(215, 20%, 35%)',
      backgroundGradient: {
        type: 'linear',
        rotation: 0,
        colorStops: [
          { color: 'hsl(210, 40%, 98%)', offset: 0 },
          { color: 'hsl(210, 25%, 93%)', offset: 100 }
        ]
      },
      borderRadius: 8,
      borderWidth: 2,
      borderColor: 'hsl(214, 32%, 91%)',
      shadowEnabled: true,
      shadowColor: 'hsl(0, 0%, 0%)',
      shadowBlur: 10,
      shadowOffsetX: 0,
      shadowOffsetY: 2
    },
    tags: ['professional', 'corporate', 'business', 'clean'],
    featured: true
  },
  {
    id: 'corporate-modern',
    name: 'Corporate Modern',
    industry: 'Business',
    description: 'Sleek gradient design for modern businesses',
    style: {
      dotsType: 'classy-rounded',
      cornersSquareType: 'extra-rounded',
      cornersDotType: 'square',
      dotsColor: 'hsl(var(--primary))',
      backgroundColor: 'hsl(var(--background))',
      cornersSquareColor: 'hsl(210, 70%, 50%)',
      cornersDotColor: 'hsl(213, 73%, 65%)',
      backgroundGradient: {
        type: 'linear',
        rotation: 135,
        colorStops: [
          { color: 'hsl(var(--background))', offset: 0 },
          { color: 'hsl(205, 100%, 97%)', offset: 100 }
        ]
      },
      borderRadius: 12,
      borderWidth: 0,
      borderColor: 'hsl(var(--border))',
      shadowEnabled: true,
      shadowColor: 'hsl(var(--primary))',
      shadowBlur: 20,
      shadowOffsetX: 0,
      shadowOffsetY: 4
    },
    tags: ['modern', 'gradient', 'tech', 'blue'],
    featured: true
  },
  {
    id: 'business-luxury',
    name: 'Business Luxury',
    industry: 'Business',
    description: 'Premium gold and black for executive use',
    style: {
      dotsType: 'classy-rounded',
      cornersSquareType: 'extra-rounded',
      cornersDotType: 'square',
      dotsColor: 'hsl(45, 100%, 51%)',
      backgroundColor: 'hsl(0, 0%, 100%)',
      cornersSquareColor: 'hsl(220, 13%, 18%)',
      cornersDotColor: 'hsl(45, 100%, 51%)',
      backgroundGradient: {
        type: 'linear',
        rotation: 135,
        colorStops: [
          { color: 'hsl(0, 0%, 100%)', offset: 0 },
          { color: 'hsl(45, 100%, 99%)', offset: 50 },
          { color: 'hsl(220, 20%, 98%)', offset: 100 }
        ]
      },
      borderRadius: 12,
      borderWidth: 2,
      borderColor: 'hsl(45, 100%, 51%)',
      shadowEnabled: true,
      shadowColor: 'hsl(45, 100%, 51%)',
      shadowBlur: 18,
      shadowOffsetX: 0,
      shadowOffsetY: 4
    },
    tags: ['business', 'luxury', 'premium', 'gold', 'executive'],
    featured: true
  },

  // === TECHNOLOGY ===
  {
    id: 'tech-neon',
    name: 'Tech Neon',
    industry: 'Technology',
    description: 'Futuristic design with vibrant gradients',
    style: {
      dotsType: 'classy-rounded',
      cornersSquareType: 'dot',
      cornersDotType: 'square',
      dotsColor: 'hsl(271, 81%, 65%)',
      backgroundColor: 'hsl(0, 0%, 100%)',
      cornersSquareColor: 'hsl(234, 89%, 74%)',
      cornersDotColor: 'hsl(271, 81%, 65%)',
      backgroundGradient: {
        type: 'linear',
        rotation: 45,
        colorStops: [
          { color: 'hsl(220, 26%, 14%)', offset: 0 },
          { color: 'hsl(229, 25%, 18%)', offset: 50 },
          { color: 'hsl(218, 28%, 13%)', offset: 100 }
        ]
      },
      borderRadius: 10,
      borderWidth: 0,
      borderColor: 'transparent',
      shadowEnabled: true,
      shadowColor: 'hsl(271, 81%, 65%)',
      shadowBlur: 25,
      shadowOffsetX: 0,
      shadowOffsetY: 5
    },
    tags: ['technology', 'neon', 'futuristic', 'purple', 'gradient'],
    featured: true
  },
  {
    id: 'tech-circuit',
    name: 'Circuit Board',
    industry: 'Technology',
    description: 'Electronic circuit-inspired design',
    style: {
      dotsType: 'square',
      cornersSquareType: 'square',
      cornersDotType: 'square',
      dotsColor: 'hsl(158, 64%, 52%)',
      backgroundColor: 'hsl(220, 13%, 18%)',
      cornersSquareColor: 'hsl(158, 64%, 52%)',
      cornersDotColor: 'hsl(158, 64%, 52%)',
      backgroundGradient: undefined,
      borderRadius: 4,
      borderWidth: 1,
      borderColor: 'hsl(158, 64%, 52%)',
      shadowEnabled: true,
      shadowColor: 'hsl(158, 64%, 52%)',
      shadowBlur: 15,
      shadowOffsetX: 0,
      shadowOffsetY: 2
    },
    tags: ['technology', 'circuit', 'electronic', 'green', 'tech'],
    featured: true
  },

  // === SEASONAL COLLECTION ===
  {
    id: 'seasonal-spring',
    name: 'Spring Bloom',
    industry: 'Seasonal',
    description: 'Fresh spring colors with nature vibes',
    style: {
      dotsType: 'classy-rounded',
      cornersSquareType: 'extra-rounded',
      cornersDotType: 'square',
      dotsColor: 'hsl(158, 64%, 52%)',
      backgroundColor: 'hsl(0, 0%, 100%)',
      cornersSquareColor: 'hsl(45, 100%, 60%)',
      cornersDotColor: 'hsl(158, 64%, 52%)',
      backgroundGradient: {
        type: 'linear',
        rotation: 135,
        colorStops: [
          { color: 'hsl(75, 100%, 98%)', offset: 0 },
          { color: 'hsl(158, 100%, 96%)', offset: 100 }
        ]
      },
      borderRadius: 16,
      borderWidth: 0,
      borderColor: 'transparent',
      shadowEnabled: true,
      shadowColor: 'hsl(158, 64%, 52%)',
      shadowBlur: 12,
      shadowOffsetX: 0,
      shadowOffsetY: 3
    },
    tags: ['seasonal', 'spring', 'nature', 'fresh', 'green'],
    featured: true
  },
  {
    id: 'seasonal-winter',
    name: 'Winter Frost',
    industry: 'Seasonal',
    description: 'Cool winter blues with icy effects',
    style: {
      dotsType: 'classy-rounded',
      cornersSquareType: 'extra-rounded',
      cornersDotType: 'square',
      dotsColor: 'hsl(194, 100%, 45%)',
      backgroundColor: 'hsl(0, 0%, 100%)',
      cornersSquareColor: 'hsl(212, 100%, 50%)',
      cornersDotColor: 'hsl(194, 100%, 45%)',
      backgroundGradient: {
        type: 'radial',
        rotation: 0,
        colorStops: [
          { color: 'hsl(0, 0%, 100%)', offset: 0 },
          { color: 'hsl(194, 100%, 98%)', offset: 100 }
        ]
      },
      borderRadius: 20,
      borderWidth: 0,
      borderColor: 'transparent',
      shadowEnabled: true,
      shadowColor: 'hsl(194, 100%, 45%)',
      shadowBlur: 20,
      shadowOffsetX: 0,
      shadowOffsetY: 4
    },
    tags: ['seasonal', 'winter', 'cold', 'blue', 'frost'],
    featured: true
  },

  // === HEALTHCARE ===
  {
    id: 'healthcare-calm',
    name: 'Healthcare Calm',
    industry: 'Healthcare',
    description: 'Calming blue and green tones for medical practices',
    style: {
      dotsType: 'classy-rounded',
      cornersSquareType: 'extra-rounded',
      cornersDotType: 'square',
      dotsColor: 'hsl(156, 39%, 54%)',
      backgroundColor: 'hsl(var(--background))',
      cornersSquareColor: 'hsl(158, 64%, 52%)',
      cornersDotColor: 'hsl(158, 58%, 60%)',
      backgroundGradient: {
        type: 'radial',
        rotation: 0,
        colorStops: [
          { color: 'hsl(152, 100%, 97%)', offset: 0 },
          { color: 'hsl(174, 100%, 96%)', offset: 100 }
        ]
      },
      borderRadius: 16,
      borderWidth: 1,
      borderColor: 'hsl(190, 69%, 84%)',
      shadowEnabled: true,
      shadowColor: 'hsl(158, 64%, 52%)',
      shadowBlur: 15,
      shadowOffsetX: 0,
      shadowOffsetY: 3
    },
    tags: ['healthcare', 'medical', 'calm', 'blue', 'green'],
    featured: true
  },

  // === FOOD & RESTAURANT ===
  {
    id: 'restaurant-warm',
    name: 'Restaurant Warm',
    industry: 'Food & Restaurant',
    description: 'Appetite-appealing warm colors for restaurants',
    style: {
      dotsType: 'classy-rounded',
      cornersSquareType: 'extra-rounded',
      cornersDotType: 'square',
      dotsColor: 'hsl(0, 84%, 60%)',
      backgroundColor: 'hsl(0, 0%, 100%)',
      cornersSquareColor: 'hsl(25, 95%, 53%)',
      cornersDotColor: 'hsl(39, 100%, 50%)',
      backgroundGradient: {
        type: 'radial',
        rotation: 0,
        colorStops: [
          { color: 'hsl(45, 100%, 99%)', offset: 0 },
          { color: 'hsl(25, 100%, 97%)', offset: 100 }
        ]
      },
      borderRadius: 12,
      borderWidth: 2,
      borderColor: 'hsl(25, 100%, 88%)',
      shadowEnabled: true,
      shadowColor: 'hsl(0, 84%, 60%)',
      shadowBlur: 12,
      shadowOffsetX: 0,
      shadowOffsetY: 3
    },
    tags: ['restaurant', 'food', 'warm', 'red', 'orange'],
    featured: true
  },

  // === ENTERTAINMENT ===
  {
    id: 'entertainment-vibrant',
    name: 'Entertainment Vibrant',
    industry: 'Entertainment',
    description: 'Dynamic rainbow gradient for events and entertainment',
    style: {
      dotsType: 'classy-rounded',
      cornersSquareType: 'dot',
      cornersDotType: 'square',
      dotsColor: 'hsl(348, 83%, 47%)',
      backgroundColor: 'hsl(0, 0%, 100%)',
      cornersSquareColor: 'hsl(271, 81%, 56%)',
      cornersDotColor: 'hsl(320, 91%, 65%)',
      backgroundGradient: {
        type: 'linear',
        rotation: 60,
        colorStops: [
          { color: 'hsl(32, 100%, 95%)', offset: 0 },
          { color: 'hsl(348, 100%, 95%)', offset: 50 },
          { color: 'hsl(320, 100%, 95%)', offset: 100 }
        ]
      },
      borderRadius: 15,
      borderWidth: 0,
      borderColor: 'transparent',
      shadowEnabled: true,
      shadowColor: 'hsl(348, 83%, 47%)',
      shadowBlur: 20,
      shadowOffsetX: 0,
      shadowOffsetY: 5
    },
    tags: ['entertainment', 'vibrant', 'colorful', 'party', 'dynamic'],
    featured: true
  },

  // === PREMIUM TEMPLATES ===
  {
    id: 'premium-monochrome',
    name: 'Premium Monochrome',
    industry: 'Premium',
    description: 'Sophisticated black and white elegance',
    style: {
      dotsType: 'square',
      cornersSquareType: 'square',
      cornersDotType: 'square',
      dotsColor: 'hsl(0, 0%, 0%)',
      backgroundColor: 'hsl(0, 0%, 100%)',
      cornersSquareColor: 'hsl(0, 0%, 20%)',
      cornersDotColor: 'hsl(0, 0%, 0%)',
      backgroundGradient: undefined,
      borderRadius: 8,
      borderWidth: 3,
      borderColor: 'hsl(0, 0%, 0%)',
      shadowEnabled: true,
      shadowColor: 'hsl(0, 0%, 0%)',
      shadowBlur: 8,
      shadowOffsetX: 2,
      shadowOffsetY: 2
    },
    tags: ['premium', 'monochrome', 'elegant', 'sophisticated', 'minimal'],
    featured: true
  },
  {
    id: 'premium-gold',
    name: 'Premium Gold',
    industry: 'Premium',
    description: 'Luxurious gold design for high-end brands',
    style: {
      dotsType: 'classy-rounded',
      cornersSquareType: 'extra-rounded',
      cornersDotType: 'square',
      dotsColor: 'hsl(45, 100%, 35%)',
      backgroundColor: 'hsl(0, 0%, 100%)',
      cornersSquareColor: 'hsl(45, 100%, 45%)',
      cornersDotColor: 'hsl(45, 100%, 35%)',
      backgroundGradient: {
        type: 'linear',
        rotation: 135,
        colorStops: [
          { color: 'hsl(0, 0%, 100%)', offset: 0 },
          { color: 'hsl(45, 100%, 98%)', offset: 50 },
          { color: 'hsl(45, 50%, 96%)', offset: 100 }
        ]
      },
      borderRadius: 16,
      borderWidth: 2,
      borderColor: 'hsl(45, 100%, 45%)',
      shadowEnabled: true,
      shadowColor: 'hsl(45, 100%, 45%)',
      shadowBlur: 20,
      shadowOffsetX: 0,
      shadowOffsetY: 4
    },
    tags: ['premium', 'gold', 'luxury', 'elegant', 'high-end'],
    featured: true
  },

  // === ADDITIONAL CORE INDUSTRIES ===
  {
    id: 'education-scholarly',
    name: 'Education Scholarly',
    industry: 'Education',
    description: 'Academic design with traditional color scheme',
    style: {
      dotsType: 'square',
      cornersSquareType: 'square',
      cornersDotType: 'square',
      dotsColor: 'hsl(220, 20%, 20%)',
      backgroundColor: 'hsl(0, 0%, 100%)',
      cornersSquareColor: 'hsl(213, 72%, 35%)',
      cornersDotColor: 'hsl(213, 72%, 45%)',
      backgroundGradient: {
        type: 'linear',
        rotation: 0,
        colorStops: [
          { color: 'hsl(0, 0%, 100%)', offset: 0 },
          { color: 'hsl(210, 20%, 98%)', offset: 100 }
        ]
      },
      borderRadius: 6,
      borderWidth: 3,
      borderColor: 'hsl(213, 72%, 35%)',
      shadowEnabled: false,
      shadowColor: 'transparent',
      shadowBlur: 0,
      shadowOffsetX: 0,
      shadowOffsetY: 0
    },
    tags: ['education', 'academic', 'scholarly', 'traditional', 'blue'],
    featured: false
  },
  {
    id: 'realestate-luxury',
    name: 'Real Estate Luxury',
    industry: 'Real Estate',
    description: 'Premium gold and black for luxury properties',
    style: {
      dotsType: 'classy-rounded',
      cornersSquareType: 'extra-rounded',
      cornersDotType: 'square',
      dotsColor: 'hsl(220, 13%, 18%)',
      backgroundColor: 'hsl(0, 0%, 100%)',
      cornersSquareColor: 'hsl(45, 100%, 50%)',
      cornersDotColor: 'hsl(45, 100%, 60%)',
      backgroundGradient: {
        type: 'linear',
        rotation: 135,
        colorStops: [
          { color: 'hsl(271, 100%, 99%)', offset: 0 },
          { color: 'hsl(210, 20%, 98%)', offset: 50 },
          { color: 'hsl(45, 100%, 99%)', offset: 100 }
        ]
      },
      borderRadius: 8,
      borderWidth: 2,
      borderColor: 'hsl(45, 100%, 50%)',
      shadowEnabled: true,
      shadowColor: 'hsl(45, 100%, 50%)',
      shadowBlur: 18,
      shadowOffsetX: 0,
      shadowOffsetY: 4
    },
    tags: ['real estate', 'luxury', 'premium', 'gold', 'black'],
    featured: true
  },
  {
    id: 'nonprofit-trust',
    name: 'Non-profit Trust',
    industry: 'Non-profit',
    description: 'Trust-building design for community organizations',
    style: {
      dotsType: 'classy-rounded',
      cornersSquareType: 'extra-rounded',
      cornersDotType: 'square',
      dotsColor: 'hsl(213, 72%, 35%)',
      backgroundColor: 'hsl(0, 0%, 100%)',
      cornersSquareColor: 'hsl(158, 64%, 52%)',
      cornersDotColor: 'hsl(213, 72%, 45%)',
      backgroundGradient: {
        type: 'linear',
        rotation: 180,
        colorStops: [
          { color: 'hsl(158, 100%, 99%)', offset: 0 },
          { color: 'hsl(194, 100%, 98%)', offset: 100 }
        ]
      },
      borderRadius: 10,
      borderWidth: 1,
      borderColor: 'hsl(194, 100%, 75%)',
      shadowEnabled: true,
      shadowColor: 'hsl(158, 64%, 52%)',
      shadowBlur: 8,
      shadowOffsetX: 0,
      shadowOffsetY: 2
    },
    tags: ['nonprofit', 'trust', 'community', 'blue', 'green'],
    featured: false
  },
  {
    id: 'retail-shopping',
    name: 'Retail Shopping',
    industry: 'Retail',
    description: 'Shopping-friendly design with attractive gradients',
    style: {
      dotsType: 'classy-rounded',
      cornersSquareType: 'extra-rounded',
      cornersDotType: 'square',
      dotsColor: 'hsl(0, 84%, 60%)',
      backgroundColor: 'hsl(0, 0%, 100%)',
      cornersSquareColor: 'hsl(348, 83%, 47%)',
      cornersDotColor: 'hsl(0, 100%, 65%)',
      backgroundGradient: {
        type: 'radial',
        rotation: 0,
        colorStops: [
          { color: 'hsl(0, 100%, 99%)', offset: 0 },
          { color: 'hsl(348, 100%, 96%)', offset: 100 }
        ]
      },
      borderRadius: 12,
      borderWidth: 1,
      borderColor: 'hsl(348, 100%, 85%)',
      shadowEnabled: true,
      shadowColor: 'hsl(0, 84%, 60%)',
      shadowBlur: 15,
      shadowOffsetX: 0,
      shadowOffsetY: 3
    },
    tags: ['retail', 'shopping', 'ecommerce', 'red', 'attractive'],
    featured: false
  },
  {
    id: 'finance-secure',
    name: 'Finance Secure',
    industry: 'Finance',
    description: 'Professional and secure design for financial services',
    style: {
      dotsType: 'square',
      cornersSquareType: 'square',
      cornersDotType: 'square',
      dotsColor: 'hsl(220, 13%, 18%)',
      backgroundColor: 'hsl(0, 0%, 100%)',
      cornersSquareColor: 'hsl(220, 20%, 20%)',
      cornersDotColor: 'hsl(220, 15%, 30%)',
      backgroundGradient: {
        type: 'linear',
        rotation: 0,
        colorStops: [
          { color: 'hsl(0, 0%, 100%)', offset: 0 },
          { color: 'hsl(210, 20%, 98%)', offset: 100 }
        ]
      },
      borderRadius: 4,
      borderWidth: 3,
      borderColor: 'hsl(220, 20%, 20%)',
      shadowEnabled: true,
      shadowColor: 'hsl(0, 0%, 0%)',
      shadowBlur: 5,
      shadowOffsetX: 0,
      shadowOffsetY: 1
    },
    tags: ['finance', 'secure', 'professional', 'conservative', 'gray'],
    featured: false
  }
];

export const industryCategories = [
  'All Industries',
  'Minimalist',
  'Gradient',
  'Geometric',
  'Creative',
  'Seasonal',
  'Premium',
  'Business',
  'Healthcare',
  'Technology',
  'Food & Restaurant',
  'Education',
  'Real Estate',
  'Entertainment',
  'Non-profit',
  'Retail',
  'Finance'
];

export const getPresetsByIndustry = (industry: string): IndustryPreset[] => {
  if (industry === 'All Industries') {
    return industryPresets;
  }
  return industryPresets.filter(preset => preset.industry === industry);
};

export const getFeaturedPresets = (): IndustryPreset[] => {
  return industryPresets.filter(preset => preset.featured);
};

export const searchPresets = (query: string): IndustryPreset[] => {
  const lowercaseQuery = query.toLowerCase();
  return industryPresets.filter(preset => 
    preset.name.toLowerCase().includes(lowercaseQuery) ||
    preset.description.toLowerCase().includes(lowercaseQuery) ||
    preset.industry.toLowerCase().includes(lowercaseQuery) ||
    preset.tags.some(tag => tag.toLowerCase().includes(lowercaseQuery))
  );
};