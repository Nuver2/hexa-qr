import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Type, ChevronDown, ChevronUp, X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ColorHistory {
  color: string;
  timestamp: number;
}

interface EnhancedColorPickerProps {
  color: string;
  onChange: (color: string) => void;
  label: string;
}

// Color format utilities
const hexToHsl = (hex: string): string => {
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0, s = 0, l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break;
      case g: h = (b - r) / d + 2; break;
      case b: h = (r - g) / d + 4; break;
    }
    h /= 6;
  }

  return `hsl(${Math.round(h * 360)}, ${Math.round(s * 100)}%, ${Math.round(l * 100)}%)`;
};

const hexToRgb = (hex: string): string => {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgb(${r}, ${g}, ${b})`;
};

const parseColorInput = (input: string): string | null => {
  // Remove spaces and convert to lowercase
  const clean = input.replace(/\s/g, '').toLowerCase();
  
  // Hex format
  if (/^#?[0-9a-f]{6}$/i.test(clean)) {
    return clean.startsWith('#') ? clean : `#${clean}`;
  }
  
  // RGB format
  const rgbMatch = clean.match(/rgb\((\d+),(\d+),(\d+)\)/);
  if (rgbMatch) {
    const [, r, g, b] = rgbMatch;
    const hex = ((1 << 24) + (parseInt(r) << 16) + (parseInt(g) << 8) + parseInt(b)).toString(16).slice(1);
    return `#${hex}`;
  }
  
  // HSL format
  const hslMatch = clean.match(/hsl\((\d+),(\d+)%?,(\d+)%?\)/);
  if (hslMatch) {
    const [, h, s, l] = hslMatch;
    const hue = parseInt(h) / 360;
    const sat = parseInt(s) / 100;
    const light = parseInt(l) / 100;
    
    const hue2rgb = (p: number, q: number, t: number): number => {
      if (t < 0) t += 1;
      if (t > 1) t -= 1;
      if (t < 1/6) return p + (q - p) * 6 * t;
      if (t < 1/2) return q;
      if (t < 2/3) return p + (q - p) * (2/3 - t) * 6;
      return p;
    };
    
    let r: number, g: number, b: number;
    
    if (sat === 0) {
      r = g = b = light; // achromatic
    } else {
      const q = light < 0.5 ? light * (1 + sat) : light + sat - light * sat;
      const p = 2 * light - q;
      r = hue2rgb(p, q, hue + 1/3);
      g = hue2rgb(p, q, hue);
      b = hue2rgb(p, q, hue - 1/3);
    }
    
    const hex = ((1 << 24) + (Math.round(r * 255) << 16) + (Math.round(g * 255) << 8) + Math.round(b * 255)).toString(16).slice(1);
    return `#${hex}`;
  }
  
  return null;
};

// Predefined color palettes
const colorPalettes = {
  basic: [
    '#FF0000', '#FF8000', '#FFFF00', '#80FF00', '#00FF00', '#00FF80',
    '#00FFFF', '#0080FF', '#0000FF', '#8000FF', '#FF00FF', '#FF0080',
    '#FFFFFF', '#E0E0E0', '#C0C0C0', '#A0A0A0', '#808080', '#404040',
    '#000000', '#FF4444', '#44FF44', '#4444FF', '#FFFF44', '#FF44FF'
  ],
  brand: [
    '#1DA1F2', '#1877F2', '#FF0000', '#FF6B6B', '#4ECDC4', '#45B7D1',
    '#96CEB4', '#FFEAA7', '#DDA0DD', '#98D8C8', '#F7DC6F', '#BB8FCE'
  ],
  gradients: [
    '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7', '#DDA0DD',
    '#98D8C8', '#F7DC6F', '#BB8FCE', '#85C1E9', '#F8C471', '#82E0AA'
  ],
  material: [
    '#F44336', '#E91E63', '#9C27B0', '#673AB7', '#3F51B5', '#2196F3',
    '#03A9F4', '#00BCD4', '#009688', '#4CAF50', '#8BC34A', '#CDDC39',
    '#FFEB3B', '#FFC107', '#FF9800', '#FF5722', '#795548', '#9E9E9E'
  ]
};

export const EnhancedColorPicker: React.FC<EnhancedColorPickerProps> = ({
  color,
  onChange,
  label
}) => {
  const [inputValue, setInputValue] = useState(color);
  const [colorHistory, setColorHistory] = useState<ColorHistory[]>([]);
  const [isExpanded, setIsExpanded] = useState(false);

  // Load color history from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('qr-color-history');
    if (saved) {
      setColorHistory(JSON.parse(saved));
    }
  }, []);

  // Update input value when color prop changes
  useEffect(() => {
    setInputValue(color);
  }, [color]);

  // Add color to history
  const addToHistory = (newColor: string) => {
    const newHistory = [
      { color: newColor, timestamp: Date.now() },
      ...colorHistory.filter(h => h.color !== newColor)
    ].slice(0, 12); // Keep last 12 colors
    
    setColorHistory(newHistory);
    localStorage.setItem('qr-color-history', JSON.stringify(newHistory));
  };

  const handleColorChange = (newColor: string) => {
    onChange(newColor);
    addToHistory(newColor);
  };

  const handleInputChange = (value: string) => {
    setInputValue(value);
    const parsed = parseColorInput(value);
    if (parsed) {
      handleColorChange(parsed);
    }
  };

  return (
    <div className="space-y-2">
      <Label className="text-sm font-medium text-foreground">{label}</Label>
      
      {/* Expandable Trigger Button */}
      <Button
        variant="outline"
        className="w-full justify-between bg-background border-input hover:bg-accent/10"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center">
          <div
            className="w-4 h-4 rounded border border-border mr-3 shadow-sm"
            style={{ backgroundColor: color }}
          />
          <span className="text-sm text-foreground">{label}</span>
        </div>
        {isExpanded ? (
          <ChevronUp className="w-4 h-4 text-muted-foreground" />
        ) : (
          <ChevronDown className="w-4 h-4 text-muted-foreground" />
        )}
      </Button>

      {/* Full Screen Overlay */}
      {isExpanded && (
        <>
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-black/50 z-50 animate-fade-in"
            onClick={() => setIsExpanded(false)}
          />
          
          {/* Overlay Content */}
          <div className="fixed inset-4 md:inset-8 lg:inset-16 z-50 flex items-center justify-center animate-scale-in">
            <div className="w-full max-w-2xl bg-background border border-border rounded-lg shadow-lg overflow-hidden">
              {/* Header */}
              <div className="flex items-center justify-between p-4 border-b border-border bg-muted/50">
                <div className="flex items-center space-x-3">
                  <div
                    className="w-6 h-6 rounded border border-border shadow-sm"
                    style={{ backgroundColor: color }}
                  />
                  <h3 className="text-lg font-semibold text-foreground">{label}</h3>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsExpanded(false)}
                  className="h-8 w-8 p-0"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>

              {/* Content */}
              <div className="p-0">
                <Tabs defaultValue="swatches" className="w-full">
                  <TabsList className="grid w-full grid-cols-2 bg-muted m-0 rounded-none">
                    <TabsTrigger value="swatches" className="text-sm">
                      <div className="w-4 h-4 mr-2 grid grid-cols-2 gap-0.5">
                        <div className="bg-primary rounded-sm"></div>
                        <div className="bg-accent rounded-sm"></div>
                        <div className="bg-secondary rounded-sm"></div>
                        <div className="bg-muted rounded-sm"></div>
                      </div>
                      Colors
                    </TabsTrigger>
                    <TabsTrigger value="input" className="text-sm">
                      <Type className="w-4 h-4 mr-2" />
                      Custom
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="swatches" className="p-6 space-y-6 max-h-96 overflow-y-auto">
                    {Object.entries(colorPalettes).map(([paletteKey, colors]) => (
                      <div key={paletteKey} className="space-y-3">
                        <Label className="text-sm font-medium capitalize text-muted-foreground">
                          {paletteKey}
                        </Label>
                        <div className="grid grid-cols-12 gap-2">
                           {colors.map((swatchColor, index) => (
                             <button
                               key={`${paletteKey}-${index}`}
                               className={cn(
                                 "w-8 h-8 rounded border-2 transition-all hover:scale-110 hover:shadow-md",
                                 color === swatchColor ? "border-ring scale-110 shadow-md" : "border-border"
                               )}
                               style={{ backgroundColor: swatchColor }}
                               onClick={() => handleColorChange(swatchColor)}
                               title={swatchColor}
                             />
                           ))}
                        </div>
                      </div>
                    ))}

                    {/* Color History */}
                    {colorHistory.length > 0 && (
                      <div className="space-y-3 pt-3 border-t border-border">
                        <Label className="text-sm font-medium text-muted-foreground">
                          Recent Colors
                        </Label>
                        <div className="flex gap-2 flex-wrap">
                          {colorHistory.map((historyItem, index) => (
                            <button
                              key={index}
                              className={cn(
                                "w-10 h-10 rounded border-2 transition-all hover:scale-110 hover:shadow-md",
                                color === historyItem.color ? "border-ring scale-110 shadow-md" : "border-border"
                              )}
                              style={{ backgroundColor: historyItem.color }}
                              onClick={() => handleColorChange(historyItem.color)}
                              title={`${historyItem.color} - ${new Date(historyItem.timestamp).toLocaleDateString()}`}
                            />
                          ))}
                        </div>
                      </div>
                    )}
                  </TabsContent>

                  <TabsContent value="input" className="p-6 space-y-6">
                    <div className="space-y-3">
                      <Label className="text-sm font-medium text-muted-foreground">
                        Enter Color Code
                      </Label>
                      <Input
                        value={inputValue}
                        onChange={(e) => handleInputChange(e.target.value)}
                        placeholder="Enter hex, rgb, or hsl..."
                        className="text-base h-12"
                      />
                      <div className="text-sm text-muted-foreground">
                        Supports: #FF0000, rgb(255,0,0), hsl(0,100%,50%)
                      </div>
                    </div>

                    {/* Format Display */}
                    <div className="space-y-3">
                      <Label className="text-sm font-medium text-muted-foreground">
                        Color Formats
                      </Label>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center p-3 bg-muted/50 rounded">
                          <span className="text-sm text-muted-foreground">HEX:</span>
                          <Badge variant="outline" className="text-sm font-mono">
                            {color.toUpperCase()}
                          </Badge>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-muted/50 rounded">
                          <span className="text-sm text-muted-foreground">RGB:</span>
                          <Badge variant="outline" className="text-sm font-mono">
                            {hexToRgb(color)}
                          </Badge>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-muted/50 rounded">
                          <span className="text-sm text-muted-foreground">HSL:</span>
                          <Badge variant="outline" className="text-sm font-mono">
                            {hexToHsl(color)}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </TabsContent>
                </Tabs>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};