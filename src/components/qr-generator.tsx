import { useState, useEffect, useRef } from "react";
import QRCodeStyling from "qr-code-styling";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { HexColorPicker } from "react-colorful";
import { EnhancedColorPicker } from "./enhanced-color-picker";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Download, Palette, Square, Circle, Hexagon, QrCode, Wifi, Globe, User, Mail, Phone, MapPin, Calendar, Instagram, MessageCircle, Send, Upload, Zap, Sparkles, Eye, History, Save, Share2, Copy, Settings, Trash2, Plus, Minus, ChevronDown, Bitcoin, Youtube, Music, Linkedin, Twitter, Facebook, Video, CreditCard, Smartphone, Camera, Star, Gift, FileText, RotateCcw } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import EnhancedTemplateManager from './enhanced-template-manager';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";

export interface QRStyle {
  dotsColor: string;
  backgroundColor: string;
  cornersDotColor: string;
  cornersSquareColor: string;
  dotsType: "square" | "rounded" | "dots" | "classy" | "classy-rounded" | "extra-rounded";
  cornersSquareType: "square" | "dot" | "extra-rounded";
  cornersDotType: "square" | "dot";
  // Phase 2: Advanced customization
  dotsGradient?: {
    type: "linear" | "radial";
    rotation: number;
    colorStops: Array<{ offset: number; color: string }>;
  };
  backgroundGradient?: {
    type: "linear" | "radial";
    rotation: number;
    colorStops: Array<{ offset: number; color: string }>;
  };
  logo?: {
    data: string;
    width: number;
    height: number;
    margin: number;
  };
  borderRadius: number;
  borderWidth: number;
  borderColor: string;
  shadowEnabled: boolean;
  shadowColor: string;
  shadowBlur: number;
  shadowOffsetX: number;
  shadowOffsetY: number;
}

interface QRTemplate {
  id: string;
  name: string;
  description: string;
  category?: string;
  tags?: string[];
  usageCount?: number;
  isFavorite?: boolean;
  lastUsed?: string;
  data: QRData;
  style: QRStyle;
  createdAt: string;
}


interface QRData {
  text: string;
  type: "url" | "text" | "wifi" | "vcard" | "email" | "sms" | "tel" | "geo" | "event" | "instagram" | "telegram" | "whatsapp" | "bitcoin" | "youtube" | "spotify" | "linkedin" | "twitter" | "facebook" | "zoom" | "paypal" | "appstore" | "tiktok" | "discord" | "snapchat" | "googlebusiness" | "yelp" | "coupon" | "ethereum";
  wifi?: {
    ssid: string;
    password: string;
    security: "WPA" | "WEP" | "nopass";
    hidden: boolean;
  };
  vcard?: {
    firstName: string;
    lastName: string;
    organization: string;
    title: string;
    phone: string;
    email: string;
    website: string;
    address: string;
  };
  email?: {
    to: string;
    subject: string;
    body: string;
  };
  sms?: {
    number: string;
    message: string;
  };
  tel?: {
    number: string;
  };
  geo?: {
    latitude: string;
    longitude: string;
    query: string;
  };
  event?: {
    title: string;
    description: string;
    location: string;
    startDate: string;
    endDate: string;
  };
  social?: {
    username: string;
    message?: string;
  };
  payment?: {
    address?: string;
    amount?: string;
    label?: string;
    message?: string;
    recipient?: string;
  };
  media?: {
    url: string;
    title?: string;
    description?: string;
  };
  meeting?: {
    id: string;
    password?: string;
    url?: string;
  };
  app?: {
    name: string;
    url: string;
    platform: "ios" | "android" | "both";
  };
  business?: {
    name: string;
    placeId?: string;
    address?: string;
    phone?: string;
    website?: string;
  };
  review?: {
    businessName: string;
    placeId?: string;
    reviewUrl?: string;
  };
  coupon?: {
    code: string;
    description: string;
    expiryDate?: string;
    termsUrl?: string;
  };

  crypto?: {
    address: string;
    amount?: string;
    network?: string;
  };
}

interface QRGeneratorProps {
  exampleToLoad?: {
    style: QRStyle;
    data: QRData;
  };
}

export function QRGenerator({ exampleToLoad }: QRGeneratorProps) {
  const { toast } = useToast();
  const [qrCode, setQrCode] = useState<QRCodeStyling | null>(null);
  const [qrData, setQrData] = useState<QRData>({
    text: "https://hexaqr.com",
    type: "url"
  });
  const [qrStyle, setQrStyle] = useState<QRStyle>({
    dotsColor: "#8B5CF6",
    backgroundColor: "#0A0A0B", 
    cornersDotColor: "#C084FC",
    cornersSquareColor: "#8B5CF6",
    dotsType: "rounded",
    cornersSquareType: "extra-rounded",
    cornersDotType: "dot",
    borderRadius: 0,
    borderWidth: 0,
    borderColor: "#000000",
    shadowEnabled: false,
    shadowColor: "#000000",
    shadowBlur: 10,
    shadowOffsetX: 0,
    shadowOffsetY: 0
  });
  // Phase 3: Advanced features
  const [savedTemplates, setSavedTemplates] = useState<QRTemplate[]>([]);
  const [qrHistory, setQrHistory] = useState<QRTemplate[]>([]);
  
  const [activeTab, setActiveTab] = useState("basic");
  const [showMoreTypes, setShowMoreTypes] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Load example if provided
  useEffect(() => {
    if (exampleToLoad) {
      setQrStyle(exampleToLoad.style);
      setQrData(exampleToLoad.data);
      toast({
        title: "Example Loaded",
        description: "QR code style has been applied from the example"
      });
    }
  }, [exampleToLoad, toast]);

  // Phase 3: Template and analytics functions
  const saveAsTemplate = () => {
    const templateName = prompt("Enter template name:");
    if (!templateName) return;
    
    const newTemplate: QRTemplate = {
      id: Date.now().toString(),
      name: templateName,
      description: `${qrData.type.toUpperCase()} template`,
      data: { ...qrData },
      style: { ...qrStyle },
      createdAt: new Date().toISOString()
    };
    
    setSavedTemplates(prev => [...prev, newTemplate]);
    toast({
      title: "Template Saved",
      description: `Template "${templateName}" has been saved successfully.`
    });
  };

  const loadTemplate = (template: QRTemplate) => {
    setQrData(template.data);
    setQrStyle(template.style);
    toast({
      title: "Template Loaded",
      description: `Template "${template.name}" has been loaded.`
    });
  };

  const deleteTemplate = (templateId: string) => {
    setSavedTemplates(prev => prev.filter(t => t.id !== templateId));
    toast({
      title: "Template Deleted",
      description: "Template has been deleted successfully."
    });
  };

  const clearHistory = () => {
    if (confirm("Are you sure you want to clear all history?")) {
      setQrHistory([]);
      toast({
        title: "History Cleared",
        description: "All QR history has been cleared."
      });
    }
  };




  const exportTemplates = () => {
    const blob = new Blob([JSON.stringify(savedTemplates, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'qr_templates.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const importTemplates = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (!file) return;
      
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const templates = JSON.parse(e.target?.result as string);
          setSavedTemplates(prev => [...prev, ...templates]);
          toast({
            title: "Templates Imported",
            description: `Imported ${templates.length} templates successfully.`
          });
        } catch (error) {
          toast({
            title: "Import Failed",
            description: "Failed to import templates. Please check the file format.",
            variant: "destructive"
          });
        }
      };
      reader.readAsText(file);
    };
    input.click();
  };

  const addToHistory = () => {
    const historyItem: QRTemplate = {
      id: Date.now().toString(),
      name: `QR ${qrData.type}`,
      description: qrData.text.substring(0, 50) + (qrData.text.length > 50 ? '...' : ''),
      data: { ...qrData },
      style: { ...qrStyle },
      createdAt: new Date().toISOString()
    };
    
    setQrHistory(prev => [...prev, historyItem]);
  };

  const generateQRText = () => {
    switch (qrData.type) {
      case "wifi":
        if (qrData.wifi) {
          const { ssid, password, security, hidden } = qrData.wifi;
          return `WIFI:T:${security};S:${ssid};P:${password};H:${hidden};;`;
        }
        break;
      case "vcard":
        if (qrData.vcard) {
          const { firstName, lastName, organization, title, phone, email, website, address } = qrData.vcard;
          return `BEGIN:VCARD\nVERSION:3.0\nFN:${firstName} ${lastName}\nORG:${organization}\nTITLE:${title}\nTEL:${phone}\nEMAIL:${email}\nURL:${website}\nADR:;;${address};;;;\nEND:VCARD`;
        }
        break;
      case "email":
        if (qrData.email) {
          const { to, subject, body } = qrData.email;
          return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        }
        break;
      case "sms":
        if (qrData.sms) {
          const { number, message } = qrData.sms;
          return `SMSTO:${number}:${message}`;
        }
        break;
      case "tel":
        if (qrData.tel) {
          return `tel:${qrData.tel.number}`;
        }
        break;
      case "geo":
        if (qrData.geo) {
          const { latitude, longitude, query } = qrData.geo;
          return query ? `geo:${latitude},${longitude}?q=${encodeURIComponent(query)}` : `geo:${latitude},${longitude}`;
        }
        break;
      case "event":
        if (qrData.event) {
          const { title, description, location, startDate, endDate } = qrData.event;
          return `BEGIN:VCALENDAR\nVERSION:2.0\nBEGIN:VEVENT\nSUMMARY:${title}\nDESCRIPTION:${description}\nLOCATION:${location}\nDTSTART:${startDate.replace(/[-:]/g, '')}\nDTEND:${endDate.replace(/[-:]/g, '')}\nEND:VEVENT\nEND:VCALENDAR`;
        }
        break;
      case "instagram":
        if (qrData.social) {
          return `https://instagram.com/${qrData.social.username}`;
        }
        break;
      case "telegram":
        if (qrData.social) {
          return qrData.social.message 
            ? `https://t.me/${qrData.social.username}?text=${encodeURIComponent(qrData.social.message)}`
            : `https://t.me/${qrData.social.username}`;
        }
        break;
      case "whatsapp":
        if (qrData.social) {
          return qrData.social.message 
            ? `https://wa.me/${qrData.social.username}?text=${encodeURIComponent(qrData.social.message)}`
            : `https://wa.me/${qrData.social.username}`;
        }
        break;
      case "bitcoin":
        if (qrData.payment) {
          const { address, amount, label, message } = qrData.payment;
          let bitcoinUrl = `bitcoin:${address}`;
          const params = new URLSearchParams();
          if (amount) params.append('amount', amount);
          if (label) params.append('label', label);
          if (message) params.append('message', message);
          const paramString = params.toString();
          return paramString ? `${bitcoinUrl}?${paramString}` : bitcoinUrl;
        }
        break;
      case "youtube":
        if (qrData.media) {
          return qrData.media.url.startsWith('http') ? qrData.media.url : `https://youtube.com/watch?v=${qrData.media.url}`;
        }
        break;
      case "spotify":
        if (qrData.media) {
          return qrData.media.url.startsWith('http') ? qrData.media.url : `https://open.spotify.com/track/${qrData.media.url}`;
        }
        break;
      case "linkedin":
        if (qrData.social) {
          return `https://linkedin.com/in/${qrData.social.username}`;
        }
        break;
      case "twitter":
        if (qrData.social) {
          return `https://twitter.com/${qrData.social.username}`;
        }
        break;
      case "facebook":
        if (qrData.social) {
          return `https://facebook.com/${qrData.social.username}`;
        }
        break;
      case "zoom":
        if (qrData.meeting) {
          const { id, password, url } = qrData.meeting;
          if (url) return url;
          return password ? `https://zoom.us/j/${id}?pwd=${password}` : `https://zoom.us/j/${id}`;
        }
        break;
      case "paypal":
        if (qrData.payment) {
          const { recipient, amount, message } = qrData.payment;
          let paypalUrl = `https://paypal.me/${recipient}`;
          if (amount) paypalUrl += `/${amount}`;
          if (message) paypalUrl += `?note=${encodeURIComponent(message)}`;
          return paypalUrl;
        }
        break;
      case "appstore":
        if (qrData.app) {
          return qrData.app.url;
        }
        break;
      case "tiktok":
        if (qrData.social) {
          return `https://tiktok.com/@${qrData.social.username}`;
        }
        break;
      case "discord":
        if (qrData.social) {
          return qrData.social.message 
            ? `discord://users/${qrData.social.username}` 
            : `https://discord.gg/${qrData.social.username}`;
        }
        break;
      case "snapchat":
        if (qrData.social) {
          return `https://snapchat.com/add/${qrData.social.username}`;
        }
        break;
      case "googlebusiness":
        if (qrData.business) {
          const { name, placeId, address } = qrData.business;
          if (placeId) {
            return `https://maps.google.com/?cid=${placeId}`;
          } else if (address) {
            return `https://maps.google.com/maps/search/${encodeURIComponent(name + ' ' + address)}`;
          }
          return `https://maps.google.com/maps/search/${encodeURIComponent(name)}`;
        }
        break;
      case "yelp":
        if (qrData.review) {
          const { businessName, reviewUrl } = qrData.review;
          return reviewUrl || `https://yelp.com/biz/${businessName.toLowerCase().replace(/\s+/g, '-')}`;
        }
        break;
      case "coupon":
        if (qrData.coupon) {
          const { code, description, expiryDate, termsUrl } = qrData.coupon;
          let couponText = `Coupon Code: ${code}\n${description}`;
          if (expiryDate) couponText += `\nExpires: ${expiryDate}`;
          if (termsUrl) couponText += `\nTerms: ${termsUrl}`;
          return couponText;
        }
        break;

      case "ethereum":
        if (qrData.crypto) {
          const { address, amount, network } = qrData.crypto;
          let ethUrl = `ethereum:${address}`;
          const params = new URLSearchParams();
          if (amount) params.append('value', amount);
          if (network && network !== 'mainnet') params.append('chainId', network);
          const paramString = params.toString();
          return paramString ? `${ethUrl}?${paramString}` : ethUrl;
        }
        break;
    }
    return qrData.text;
  };

  useEffect(() => {
    const qrOptions: any = {
      width: 300,
      height: 300,
      type: "svg",
      data: generateQRText(),
      dotsOptions: {
        color: qrStyle.dotsGradient ? undefined : qrStyle.dotsColor,
        type: qrStyle.dotsType,
        gradient: qrStyle.dotsGradient
      },
      backgroundOptions: {
        color: qrStyle.backgroundGradient ? undefined : qrStyle.backgroundColor,
        gradient: qrStyle.backgroundGradient
      },
      cornersSquareOptions: {
        color: qrStyle.cornersSquareColor,
        type: qrStyle.cornersSquareType
      },
      cornersDotOptions: {
        color: qrStyle.cornersDotColor,
        type: qrStyle.cornersDotType
      },
      qrOptions: {
        errorCorrectionLevel: "H"
      }
    };

    // Add logo if present
    if (qrStyle.logo) {
      qrOptions.imageOptions = {
        hideBackgroundDots: true,
        imageSize: 0.4,
        margin: qrStyle.logo.margin || 10
      };
      qrOptions.image = qrStyle.logo.data;
    }

    const qr = new QRCodeStyling(qrOptions);

    setQrCode(qr);
    if (ref.current) {
      ref.current.innerHTML = "";
      qr.append(ref.current);
      
      // Apply border and shadow effects to the generated QR code
      const qrElement = ref.current.querySelector('svg, canvas') as HTMLElement;
      if (qrElement) {
        // Apply border radius
        if (qrStyle.borderRadius > 0) {
          qrElement.style.borderRadius = `${qrStyle.borderRadius}px`;
        }
        
        // Apply border
        if (qrStyle.borderWidth > 0) {
          qrElement.style.border = `${qrStyle.borderWidth}px solid ${qrStyle.borderColor}`;
        }
        
        // Apply shadow
        if (qrStyle.shadowEnabled) {
          const shadow = `${qrStyle.shadowOffsetX}px ${qrStyle.shadowOffsetY}px ${qrStyle.shadowBlur}px ${qrStyle.shadowColor}`;
          qrElement.style.boxShadow = shadow;
        } else {
          qrElement.style.boxShadow = 'none';
        }
        
        // Ensure smooth transitions
        qrElement.style.transition = 'all 0.3s ease';
      }
    }
  }, [qrData, qrStyle]);

    const downloadQR = (format: "png" | "svg") => {
    if (qrCode && ref.current) {
      // Get the styled QR code element
      const qrElement = ref.current.querySelector('svg, canvas') as HTMLElement;
      
      if (qrElement) {
        console.log('QR Element found:', qrElement.tagName, qrElement);
        
        if (format === "png") {
          console.log('Starting PNG download...');
          
          // For PNG, use the QR library's built-in PNG generation with styling
          // This ensures we get the actual QR code content with all effects
          try {
            // Generate a new QR code with current styling for PNG export
            const pngOptions: any = {
              type: "svg" as any,
              data: generateQRText(),
              dotsOptions: {
                color: qrStyle.dotsGradient ? undefined : qrStyle.dotsColor,
                type: qrStyle.dotsType,
                gradient: qrStyle.dotsGradient
              },
              backgroundOptions: {
                color: qrStyle.backgroundGradient ? undefined : qrStyle.backgroundColor,
                gradient: qrStyle.backgroundGradient
              },
              cornersSquareOptions: {
                color: qrStyle.cornersSquareColor,
                type: qrStyle.cornersSquareType
              },
              cornersDotOptions: {
                color: qrStyle.cornersDotColor,
                type: qrStyle.cornersDotType
              },
              qrOptions: {
                errorCorrectionLevel: "H"
              }
            };

            // Add logo if present
            if (qrStyle.logo) {
              pngOptions.image = qrStyle.logo.data;
            }

            const pngQR = new QRCodeStyling(pngOptions);

            // Download the PNG directly from the library
            pngQR.download({
              name: `hexaqr-${Date.now()}`,
              extension: "png"
            });

            toast({
              title: "QR Code Downloaded",
              description: "Your styled QR code has been saved as PNG"
            });

          } catch (error) {
            console.error('PNG generation failed:', error);
            // Fallback to original download
            qrCode.download({
              name: `hexaqr-${Date.now()}`,
              extension: format
            });
            toast({
              title: "QR Code Downloaded",
              description: `Your QR code has been saved as ${format.toUpperCase()}`
            });
          }
        } else {
          // For SVG, we can modify the SVG to include the styling
          if (qrElement.tagName === 'SVG') {
            const svg = qrElement.cloneNode(true) as SVGElement;
            
            // Apply border radius to SVG
            if (qrStyle.borderRadius > 0) {
              svg.style.borderRadius = `${qrStyle.borderRadius}px`;
            }
            
            // Apply border to SVG
            if (qrStyle.borderWidth > 0) {
              svg.style.border = `${qrStyle.borderWidth}px solid ${qrStyle.borderColor}`;
            }
            
            // Apply shadow to SVG (note: SVG shadows work differently)
            if (qrStyle.shadowEnabled) {
              const filter = document.createElementNS('http://www.w3.org/2000/svg', 'filter');
              filter.id = `shadow-${Date.now()}`;
              
              const feDropShadow = document.createElementNS('http://www.w3.org/2000/svg', 'feDropShadow');
              feDropShadow.setAttribute('dx', qrStyle.shadowOffsetX.toString());
              feDropShadow.setAttribute('dy', qrStyle.shadowOffsetY.toString());
              feDropShadow.setAttribute('stdDeviation', (qrStyle.shadowBlur / 2).toString());
              feDropShadow.setAttribute('flood-color', qrStyle.shadowColor);
              
              filter.appendChild(feDropShadow);
              svg.appendChild(filter);
              svg.setAttribute('filter', `url(#${filter.id})`);
            }
            
            // Create download link for SVG
            const svgData = new XMLSerializer().serializeToString(svg);
            const blob = new Blob([svgData], { type: 'image/svg+xml' });
            const url = URL.createObjectURL(blob);
            
            const link = document.createElement('a');
            link.download = `hexaqr-${Date.now()}.svg`;
            link.href = url;
            link.click();
            
            URL.revokeObjectURL(url);
            
            toast({
              title: "QR Code Downloaded",
              description: "Your styled QR code has been saved as SVG"
            });
          } else {
            // Fallback for non-SVG elements
            qrCode.download({
              name: `hexaqr-${Date.now()}`,
              extension: format
            });
            toast({
              title: "QR Code Downloaded",
              description: `Your QR code has been saved as ${format.toUpperCase()}`
            });
          }
        }
      } else {
        console.error('QR Element not found, using fallback download');
        // Fallback to original download if element not found
        if (qrCode) {
          qrCode.download({
            name: `hexaqr-${Date.now()}`,
            extension: format
          });
          toast({
            title: "QR Code Downloaded",
            description: `Your QR code has been saved as ${format.toUpperCase()}`
          });
        }
      }
    }
  };

  // Reset to default values
  const resetToDefault = () => {
    setQrData({
      text: "https://hexaqr.com",
      type: "url"
    });
    setQrStyle({
      dotsColor: "#8B5CF6",
      backgroundColor: "#0A0A0B", 
      cornersDotColor: "#C084FC",
      cornersSquareColor: "#8B5CF6",
      dotsType: "rounded",
      cornersSquareType: "extra-rounded",
      cornersDotType: "dot",
      borderRadius: 0,
      borderWidth: 0,
      borderColor: "#000000",
      shadowEnabled: false,
      shadowColor: "#000000",
      shadowBlur: 10,
      shadowOffsetX: 0,
      shadowOffsetY: 0
    });
    toast({
      title: "Reset Complete",
      description: "QR code has been reset to default settings."
    });
  };

  const ColorPicker = ({ color, onChange, label }: { color: string; onChange: (color: string) => void; label: string }) => (
    <EnhancedColorPicker color={color} onChange={onChange} label={label} />
  );

  const handleLogoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const logoData = e.target?.result as string;
        setQrStyle(prev => ({
          ...prev,
          logo: {
            data: logoData,
            width: 50,
            height: 50,
            margin: 10
          }
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const removeLogo = () => {
    setQrStyle(prev => ({ ...prev, logo: undefined }));
  };

  const createGradient = (type: "dots" | "background") => {
    const gradient = {
      type: "linear" as const,
      rotation: 0,
      colorStops: [
        { offset: 0, color: type === "dots" ? "#6366f1" : "#ffffff" },
        { offset: 1, color: type === "dots" ? "#8b5cf6" : "#f3f4f6" }
      ]
    };
    
    if (type === "dots") {
      setQrStyle(prev => ({ ...prev, dotsGradient: gradient }));
    } else {
      setQrStyle(prev => ({ ...prev, backgroundGradient: gradient }));
    }
  };

  const removeGradient = (type: "dots" | "background") => {
    if (type === "dots") {
      setQrStyle(prev => ({ ...prev, dotsGradient: undefined }));
    } else {
      setQrStyle(prev => ({ ...prev, backgroundGradient: undefined }));
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 max-w-7xl mx-auto px-4 sm:px-6">
      {/* QR Code Preview */}
      <Card className="lg:sticky lg:top-8 h-fit order-2 lg:order-1">
        <CardContent className="p-4 sm:p-6 lg:p-8">
          <div className="text-center space-y-4 sm:space-y-6">
            <h3 className="text-lg sm:text-xl font-semibold">Live Preview</h3>
            <div className="bg-muted/30 rounded-xl p-4 sm:p-6 lg:p-8 inline-block">
              <div ref={ref} className="flex justify-center" />
            </div>
            <div className="flex gap-2 sm:gap-3 justify-center flex-wrap">
              <Button onClick={() => { downloadQR("png"); addToHistory(); }} variant="gradient" size="sm" className="text-xs sm:text-sm">
                <Download className="w-3 h-3 sm:w-4 sm:h-4" />
                PNG
              </Button>
              <Button onClick={() => { downloadQR("svg"); addToHistory(); }} variant="outline" size="sm" className="hover-glow transition-all duration-300 text-xs sm:text-sm">
                <Download className="w-3 h-3 sm:w-4 sm:h-4" />
                SVG
              </Button>
              <Button onClick={() => navigator.clipboard.writeText(generateQRText())} variant="outline" size="sm" className="hover-glow transition-all duration-300 text-xs sm:text-sm">
                <Copy className="w-3 h-3 sm:w-4 sm:h-4" />
                Copy Data
              </Button>
              <Button onClick={resetToDefault} variant="outline" size="sm" className="hover-glow transition-all duration-300 text-xs sm:text-sm">
                <RotateCcw className="w-3 h-3 sm:w-4 sm:h-4" />
                Reset
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Controls */}
      <div className="space-y-4 sm:space-y-6 order-1 lg:order-2">
        <Card>
          <CardContent className="p-4 sm:p-6">
            <Tabs value={qrData.type} onValueChange={(value) => {
              console.log('QR Type button clicked:', value);
              const newType = value as QRData['type'];
              
              setQrData(prev => {
                const newData: QRData = { ...prev, type: newType };
                
                // Initialize nested objects based on QR type
                switch (newType) {
                  case 'tiktok':
                  case 'discord':
                  case 'instagram':
                  case 'telegram':
                  case 'snapchat':
                    newData.social = newData.social || { username: '' };
                    break;
                  case 'googlebusiness':
                    newData.business = newData.business || { name: '' };
                    break;
                  case 'yelp':
                    newData.review = newData.review || { businessName: '' };
                    break;
                  case 'coupon':
                    newData.coupon = newData.coupon || { code: '', description: '' };
                    break;

                  case 'ethereum':
                    newData.crypto = newData.crypto || { address: '', network: 'ethereum' };
                    break;
                  case 'wifi':
                    newData.wifi = newData.wifi || { ssid: '', password: '', security: 'WPA', hidden: false };
                    break;
                  case 'vcard':
                    newData.vcard = newData.vcard || { firstName: '', lastName: '', organization: '', title: '', phone: '', email: '', website: '', address: '' };
                    break;
                  case 'email':
                    newData.email = newData.email || { to: '', subject: '', body: '' };
                    break;
                  case 'sms':
                    newData.sms = newData.sms || { number: '', message: '' };
                    break;
                  case 'tel':
                    newData.tel = newData.tel || { number: '' };
                    break;
                  case 'geo':
                    newData.geo = newData.geo || { latitude: '', longitude: '', query: '' };
                    break;
                  case 'event':
                    newData.event = newData.event || { title: '', description: '', location: '', startDate: '', endDate: '' };
                    break;
                  case 'bitcoin':
                    newData.payment = newData.payment || { address: '' };
                    break;
                }
                
                console.log('New QR Data:', newData);
                return newData;
              });
            }}>
              <div className="space-y-4 sm:space-y-3">
                {/* Basic QR Types - Always Visible */}
                <TabsList className="grid w-full grid-cols-3 gap-1 sm:gap-2">
                  <TabsTrigger value="url" className="flex items-center gap-1 sm:gap-2 hover-glow transition-all duration-300 data-[state=active]:shadow-glow text-xs sm:text-sm px-2 sm:px-3 py-2">
                    <Globe className="w-3 h-3 sm:w-4 sm:h-4" />
                    <span className="hidden sm:inline">URL</span>
                    <span className="sm:hidden">URL</span>
                  </TabsTrigger>
                  <TabsTrigger value="text" className="flex items-center gap-1 sm:gap-2 hover-glow transition-all duration-300 data-[state=active]:shadow-glow text-xs sm:text-sm px-2 sm:px-3 py-2">
                    <QrCode className="w-3 h-3 sm:w-4 sm:h-4" />
                    <span className="hidden sm:inline">Text</span>
                    <span className="sm:hidden">Text</span>
                  </TabsTrigger>
                  <TabsTrigger value="wifi" className="flex items-center gap-1 sm:gap-2 hover-glow transition-all duration-300 data-[state=active]:shadow-glow text-xs sm:text-sm px-2 sm:px-3 py-2">
                    <Wifi className="w-3 h-3 sm:w-4 sm:h-4" />
                    <span className="hidden sm:inline">Wi-Fi</span>
                    <span className="sm:hidden">WiFi</span>
                  </TabsTrigger>
                </TabsList>
                <TabsList className="grid w-full grid-cols-3 gap-1 sm:gap-2">
                  <TabsTrigger value="vcard" className="flex items-center gap-1 sm:gap-2 hover-glow transition-all duration-300 data-[state=active]:shadow-glow text-xs sm:text-sm px-2 sm:px-3 py-2">
                    <User className="w-3 h-3 sm:w-4 sm:h-4" />
                    <span className="hidden sm:inline">vCard</span>
                    <span className="sm:hidden">Card</span>
                  </TabsTrigger>
                  <TabsTrigger value="email" className="flex items-center gap-1 sm:gap-2 hover-glow transition-all duration-300 data-[state=active]:shadow-glow text-xs sm:text-sm px-2 sm:px-3 py-2">
                    <Mail className="w-3 h-3 sm:w-4 sm:h-4" />
                    <span className="hidden sm:inline">Email</span>
                    <span className="sm:hidden">Mail</span>
                  </TabsTrigger>
                  <TabsTrigger value="sms" className="flex items-center gap-1 sm:gap-2 hover-glow transition-all duration-300 data-[state=active]:shadow-glow text-xs sm:text-sm px-2 sm:px-3 py-2">
                    <MessageCircle className="w-3 h-3 sm:w-4 sm:h-4" />
                    <span className="hidden sm:inline">SMS</span>
                    <span className="sm:hidden">SMS</span>
                  </TabsTrigger>
                </TabsList>
                <TabsList className="grid w-full grid-cols-2 gap-1 sm:gap-2">
                  <TabsTrigger value="tel" className="flex items-center gap-1 sm:gap-2 hover-glow transition-all duration-300 data-[state=active]:shadow-glow text-xs sm:text-sm px-2 sm:px-3 py-2">
                    <Phone className="w-3 h-3 sm:w-4 sm:h-4" />
                    <span className="hidden sm:inline">Phone</span>
                    <span className="sm:hidden">Call</span>
                  </TabsTrigger>
                  <TabsTrigger value="geo" className="flex items-center gap-1 sm:gap-2 hover-glow transition-all duration-300 data-[state=active]:shadow-glow text-xs sm:text-sm px-2 sm:px-3 py-2">
                    <MapPin className="w-3 h-3 sm:w-4 sm:h-4" />
                    <span className="hidden sm:inline">Location</span>
                    <span className="sm:hidden">Map</span>
                  </TabsTrigger>
                </TabsList>

                {/* More Options - Collapsible */}
                <Collapsible open={showMoreTypes} onOpenChange={setShowMoreTypes}>
                  <CollapsibleTrigger asChild>
                    <Button variant="outline" className="w-full justify-between text-xs sm:text-sm">
                      <span className="hidden sm:inline">More QR Types</span>
                      <span className="sm:hidden">More Types</span>
                      <ChevronDown className={`w-3 h-3 sm:w-4 sm:h-4 transition-transform duration-200 ${showMoreTypes ? 'rotate-180' : ''}`} />
                    </Button>
                  </CollapsibleTrigger>
                  <CollapsibleContent className="space-y-4 sm:space-y-3 mt-4 sm:mt-3">
                    <TabsList className="grid w-full grid-cols-3 gap-1 sm:gap-2">
                      <TabsTrigger value="event" className="flex items-center gap-1 sm:gap-2 hover-glow transition-all duration-300 data-[state=active]:shadow-glow text-xs sm:text-sm px-2 sm:px-3 py-2">
                        <Calendar className="w-3 h-3 sm:w-4 sm:h-4" />
                        <span className="hidden sm:inline">Event</span>
                        <span className="sm:hidden">Event</span>
                      </TabsTrigger>
                      <TabsTrigger value="instagram" className="flex items-center gap-1 sm:gap-2 hover-glow transition-all duration-300 data-[state=active]:shadow-glow hover:text-purple-400 text-xs sm:text-sm px-2 sm:px-3 py-2">
                        <Instagram className="w-3 h-3 sm:w-4 sm:h-4" />
                        <span className="hidden sm:inline">Instagram</span>
                        <span className="sm:hidden">IG</span>
                      </TabsTrigger>
                      <TabsTrigger value="telegram" className="flex items-center gap-1 sm:gap-2 hover-glow transition-all duration-300 data-[state=active]:shadow-glow hover:text-blue-400 text-xs sm:text-sm px-2 sm:px-3 py-2">
                        <Send className="w-3 h-3 sm:w-4 sm:h-4" />
                        <span className="hidden sm:inline">Telegram</span>
                        <span className="sm:hidden">TG</span>
                      </TabsTrigger>
                    </TabsList>
                    <TabsList className="grid w-full grid-cols-3 gap-1 sm:gap-2">
                      <TabsTrigger value="whatsapp" className="flex items-center gap-1 sm:gap-2 hover-glow transition-all duration-300 data-[state=active]:shadow-glow hover:text-green-400 text-xs sm:text-sm px-2 sm:px-3 py-2">
                        <MessageCircle className="w-3 h-3 sm:w-4 sm:h-4" />
                        <span className="hidden sm:inline">WhatsApp</span>
                        <span className="sm:hidden">WA</span>
                      </TabsTrigger>
                      <TabsTrigger value="bitcoin" className="flex items-center gap-1 sm:gap-2 hover-glow transition-all duration-300 data-[state=active]:shadow-glow hover:text-yellow-400 text-xs sm:text-sm px-2 sm:px-3 py-2">
                        <Bitcoin className="w-3 h-3 sm:w-4 sm:h-4" />
                        <span className="hidden sm:inline">Bitcoin</span>
                        <span className="sm:hidden">BTC</span>
                      </TabsTrigger>
                      <TabsTrigger value="youtube" className="flex items-center gap-1 sm:gap-2 hover-glow transition-all duration-300 data-[state=active]:shadow-glow hover:text-red-400 text-xs sm:text-sm px-2 sm:px-3 py-2">
                        <Youtube className="w-3 h-3 sm:w-4 sm:h-4" />
                        <span className="hidden sm:inline">YouTube</span>
                        <span className="sm:hidden">YT</span>
                      </TabsTrigger>
                    </TabsList>
                    <TabsList className="grid w-full grid-cols-3 gap-1 sm:gap-2">
                      <TabsTrigger value="spotify" className="flex items-center gap-1 sm:gap-2 hover-glow transition-all duration-300 data-[state=active]:shadow-glow hover:text-green-400 text-xs sm:text-sm px-2 sm:px-3 py-2">
                        <Music className="w-3 h-3 sm:w-4 sm:h-4" />
                        <span className="hidden sm:inline">Spotify</span>
                        <span className="sm:hidden">Music</span>
                      </TabsTrigger>
                      <TabsTrigger value="linkedin" className="flex items-center gap-1 sm:gap-2 hover-glow transition-all duration-300 data-[state=active]:shadow-glow hover:text-blue-400 text-xs sm:text-sm px-2 sm:px-3 py-2">
                        <Linkedin className="w-3 h-3 sm:w-4 sm:h-4" />
                        <span className="hidden sm:inline">LinkedIn</span>
                        <span className="sm:hidden">LI</span>
                      </TabsTrigger>
                      <TabsTrigger value="twitter" className="flex items-center gap-1 sm:gap-2 hover-glow transition-all duration-300 data-[state=active]:shadow-glow hover:text-blue-400 text-xs sm:text-sm px-2 sm:px-3 py-2">
                        <Twitter className="w-3 h-3 sm:w-4 sm:h-4" />
                        <span className="hidden sm:inline">Twitter</span>
                        <span className="sm:hidden">X</span>
                      </TabsTrigger>
                    </TabsList>
                    <TabsList className="grid w-full grid-cols-3 gap-1 sm:gap-2">
                      <TabsTrigger value="facebook" className="flex items-center gap-1 sm:gap-2 hover-glow transition-all duration-300 data-[state=active]:shadow-glow hover:text-blue-400 text-xs sm:text-sm px-2 sm:px-3 py-2">
                        <Facebook className="w-3 h-3 sm:w-4 sm:h-4" />
                        <span className="hidden sm:inline">Facebook</span>
                        <span className="sm:hidden">FB</span>
                      </TabsTrigger>
                      <TabsTrigger value="zoom" className="flex items-center gap-1 sm:gap-2 hover-glow transition-all duration-300 data-[state=active]:shadow-glow hover:text-blue-400 text-xs sm:text-sm px-2 sm:px-3 py-2">
                        <Video className="w-3 h-3 sm:w-4 sm:h-4" />
                        <span className="hidden sm:inline">Zoom</span>
                        <span className="sm:hidden">Zoom</span>
                      </TabsTrigger>
                      <TabsTrigger value="paypal" className="flex items-center gap-1 sm:gap-2 hover-glow transition-all duration-300 data-[state=active]:shadow-glow hover:text-blue-400 text-xs sm:text-sm px-2 sm:px-3 py-2">
                        <CreditCard className="w-3 h-3 sm:w-4 sm:h-4" />
                        <span className="hidden sm:inline">PayPal</span>
                        <span className="sm:hidden">Pay</span>
                      </TabsTrigger>
                    </TabsList>
                    <TabsList className="grid w-full grid-cols-3 gap-1 sm:gap-2">
                      <TabsTrigger value="appstore" className="flex items-center gap-1 sm:gap-2 hover-glow transition-all duration-300 data-[state=active]:shadow-glow text-xs sm:text-sm px-2 sm:px-3 py-2">
                        <Smartphone className="w-3 h-3 sm:w-4 sm:h-4" />
                        <span className="hidden sm:inline">App Store</span>
                        <span className="sm:hidden">App</span>
                      </TabsTrigger>
                      <TabsTrigger value="tiktok" className="flex items-center gap-1 sm:gap-2 hover-glow transition-all duration-300 data-[state=active]:shadow-glow hover:text-purple-400 text-xs sm:text-sm px-2 sm:px-3 py-2">
                        <Music className="w-3 h-3 sm:w-4 sm:h-4" />
                        <span className="hidden sm:inline">TikTok</span>
                        <span className="sm:hidden">TT</span>
                      </TabsTrigger>
                      <TabsTrigger value="discord" className="flex items-center gap-1 sm:gap-2 hover-glow transition-all duration-300 data-[state=active]:shadow-glow hover:text-purple-400 text-xs sm:text-sm px-2 sm:px-3 py-2">
                        <MessageCircle className="w-3 h-3 sm:w-4 sm:h-4" />
                        <span className="hidden sm:inline">Discord</span>
                        <span className="sm:hidden">DC</span>
                      </TabsTrigger>
                    </TabsList>
                    <TabsList className="grid w-full grid-cols-3 gap-1 sm:gap-2">
                      <TabsTrigger value="snapchat" className="flex items-center gap-1 sm:gap-2 hover-glow transition-all duration-300 data-[state=active]:shadow-glow hover:text-yellow-400 text-xs sm:text-sm px-2 sm:px-3 py-2">
                        <Camera className="w-3 h-3 sm:w-4 sm:h-4" />
                        <span className="hidden sm:inline">Snapchat</span>
                        <span className="sm:hidden">SC</span>
                      </TabsTrigger>
                      <TabsTrigger value="googlebusiness" className="flex items-center gap-1 sm:gap-2 hover-glow transition-all duration-300 data-[state=active]:shadow-glow hover:text-green-400 text-xs sm:text-sm px-2 sm:px-3 py-2">
                        <MapPin className="w-3 h-3 sm:w-4 sm:h-4" />
                        <span className="hidden sm:inline">Google Business</span>
                        <span className="sm:hidden">GB</span>
                      </TabsTrigger>
                      <TabsTrigger value="yelp" className="flex items-center gap-1 sm:gap-2 hover-glow transition-all duration-300 data-[state=active]:shadow-glow hover:text-red-400 text-xs sm:text-sm px-2 sm:px-3 py-2">
                        <Star className="w-3 h-3 sm:w-4 sm:h-4" />
                        <span className="hidden sm:inline">Yelp Review</span>
                        <span className="sm:hidden">Yelp</span>
                      </TabsTrigger>
                    </TabsList>
                    <TabsList className="grid w-full grid-cols-2 gap-1 sm:gap-2">
                      <TabsTrigger value="coupon" className="flex items-center gap-1 sm:gap-2 hover-glow transition-all duration-300 data-[state=active]:shadow-glow hover:text-green-400 text-xs sm:text-sm px-2 sm:px-3 py-2">
                        <Gift className="w-3 h-3 sm:w-4 sm:h-4" />
                        <span className="hidden sm:inline">Coupon</span>
                        <span className="sm:hidden">Code</span>
                      </TabsTrigger>

                      <TabsTrigger value="ethereum" className="flex items-center gap-1 sm:gap-2 hover-glow transition-all duration-300 data-[state=active]:shadow-glow hover:text-yellow-400 text-xs sm:text-sm px-2 sm:px-3 py-2">
                        <Bitcoin className="w-3 h-3 sm:w-4 sm:h-4" />
                        <span className="hidden sm:inline">Ethereum</span>
                        <span className="sm:hidden">ETH</span>
                      </TabsTrigger>
                    </TabsList>
                  </CollapsibleContent>
                </Collapsible>
              </div>

              <TabsContent value="url" className="space-y-4 mt-6">
                <div>
                  <Label htmlFor="url">Website URL</Label>
                  <Input
                    id="url"
                    placeholder="https://example.com"
                    value={qrData.text}
                    onChange={(e) => setQrData(prev => ({ ...prev, text: e.target.value }))}
                    className="mt-2"
                  />
                </div>
              </TabsContent>

              <TabsContent value="text" className="space-y-4 mt-6">
                <div>
                  <Label htmlFor="text">Text Content</Label>
                  <Input
                    id="text"
                    placeholder="Enter any text"
                    value={qrData.text}
                    onChange={(e) => setQrData(prev => ({ ...prev, text: e.target.value }))}
                    className="mt-2"
                  />
                </div>
              </TabsContent>

              <TabsContent value="wifi" className="space-y-4 mt-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="ssid">Network Name (SSID)</Label>
                    <Input
                      id="ssid"
                      placeholder="MyWiFi"
                      value={qrData.wifi?.ssid || ""}
                      onChange={(e) => setQrData(prev => ({
                        ...prev,
                        wifi: { ...prev.wifi, ssid: e.target.value, password: prev.wifi?.password || "", security: prev.wifi?.security || "WPA", hidden: prev.wifi?.hidden || false }
                      }))}
                      className="mt-2"
                    />
                  </div>
                  <div>
                    <Label htmlFor="password">Password</Label>
                    <Input
                      id="password"
                      type="password"
                      placeholder="password123"
                      value={qrData.wifi?.password || ""}
                      onChange={(e) => setQrData(prev => ({
                        ...prev,
                        wifi: { ...prev.wifi, password: e.target.value, ssid: prev.wifi?.ssid || "", security: prev.wifi?.security || "WPA", hidden: prev.wifi?.hidden || false }
                      }))}
                      className="mt-2"
                    />
                  </div>
                </div>
                <div>
                  <Label>Security Type</Label>
                  <Select
                    value={qrData.wifi?.security || "WPA"}
                    onValueChange={(value) => setQrData(prev => ({
                      ...prev,
                      wifi: { ...prev.wifi, security: value as any, ssid: prev.wifi?.ssid || "", password: prev.wifi?.password || "", hidden: prev.wifi?.hidden || false }
                    }))}
                  >
                    <SelectTrigger className="mt-2">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="WPA">WPA/WPA2</SelectItem>
                      <SelectItem value="WEP">WEP</SelectItem>
                      <SelectItem value="nopass">No Password</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </TabsContent>

              <TabsContent value="vcard" className="space-y-4 mt-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="firstName">First Name</Label>
                    <Input
                      id="firstName"
                      placeholder="John"
                      value={qrData.vcard?.firstName || ""}
                      onChange={(e) => setQrData(prev => ({
                        ...prev,
                        vcard: { ...prev.vcard, firstName: e.target.value, lastName: prev.vcard?.lastName || "", organization: prev.vcard?.organization || "", title: prev.vcard?.title || "", phone: prev.vcard?.phone || "", email: prev.vcard?.email || "", website: prev.vcard?.website || "", address: prev.vcard?.address || "" }
                      }))}
                      className="mt-2"
                    />
                  </div>
                  <div>
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input
                      id="lastName"
                      placeholder="Doe"
                      value={qrData.vcard?.lastName || ""}
                      onChange={(e) => setQrData(prev => ({
                        ...prev,
                        vcard: { ...prev.vcard, lastName: e.target.value, firstName: prev.vcard?.firstName || "", organization: prev.vcard?.organization || "", title: prev.vcard?.title || "", phone: prev.vcard?.phone || "", email: prev.vcard?.email || "", website: prev.vcard?.website || "", address: prev.vcard?.address || "" }
                      }))}
                      className="mt-2"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="organization">Organization</Label>
                    <Input
                      id="organization"
                      placeholder="ACME Corp"
                      value={qrData.vcard?.organization || ""}
                      onChange={(e) => setQrData(prev => ({
                        ...prev,
                        vcard: { ...prev.vcard, organization: e.target.value, firstName: prev.vcard?.firstName || "", lastName: prev.vcard?.lastName || "", title: prev.vcard?.title || "", phone: prev.vcard?.phone || "", email: prev.vcard?.email || "", website: prev.vcard?.website || "", address: prev.vcard?.address || "" }
                      }))}
                      className="mt-2"
                    />
                  </div>
                  <div>
                    <Label htmlFor="title">Job Title</Label>
                    <Input
                      id="title"
                      placeholder="CEO"
                      value={qrData.vcard?.title || ""}
                      onChange={(e) => setQrData(prev => ({
                        ...prev,
                        vcard: { ...prev.vcard, title: e.target.value, firstName: prev.vcard?.firstName || "", lastName: prev.vcard?.lastName || "", organization: prev.vcard?.organization || "", phone: prev.vcard?.phone || "", email: prev.vcard?.email || "", website: prev.vcard?.website || "", address: prev.vcard?.address || "" }
                      }))}
                      className="mt-2"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="phone">Phone</Label>
                    <Input
                      id="phone"
                      placeholder="+1234567890"
                      value={qrData.vcard?.phone || ""}
                      onChange={(e) => setQrData(prev => ({
                        ...prev,
                        vcard: { ...prev.vcard, phone: e.target.value, firstName: prev.vcard?.firstName || "", lastName: prev.vcard?.lastName || "", organization: prev.vcard?.organization || "", title: prev.vcard?.title || "", email: prev.vcard?.email || "", website: prev.vcard?.website || "", address: prev.vcard?.address || "" }
                      }))}
                      className="mt-2"
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="john@example.com"
                      value={qrData.vcard?.email || ""}
                      onChange={(e) => setQrData(prev => ({
                        ...prev,
                        vcard: { ...prev.vcard, email: e.target.value, firstName: prev.vcard?.firstName || "", lastName: prev.vcard?.lastName || "", organization: prev.vcard?.organization || "", title: prev.vcard?.title || "", phone: prev.vcard?.phone || "", website: prev.vcard?.website || "", address: prev.vcard?.address || "" }
                      }))}
                      className="mt-2"
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="website">Website</Label>
                  <Input
                    id="website"
                    placeholder="https://example.com"
                    value={qrData.vcard?.website || ""}
                    onChange={(e) => setQrData(prev => ({
                      ...prev,
                      vcard: { ...prev.vcard, website: e.target.value, firstName: prev.vcard?.firstName || "", lastName: prev.vcard?.lastName || "", organization: prev.vcard?.organization || "", title: prev.vcard?.title || "", phone: prev.vcard?.phone || "", email: prev.vcard?.email || "", address: prev.vcard?.address || "" }
                    }))}
                    className="mt-2"
                  />
                </div>
                <div>
                  <Label htmlFor="address">Address</Label>
                  <Input
                    id="address"
                    placeholder="123 Main St, City, State"
                    value={qrData.vcard?.address || ""}
                    onChange={(e) => setQrData(prev => ({
                      ...prev,
                      vcard: { ...prev.vcard, address: e.target.value, firstName: prev.vcard?.firstName || "", lastName: prev.vcard?.lastName || "", organization: prev.vcard?.organization || "", title: prev.vcard?.title || "", phone: prev.vcard?.phone || "", email: prev.vcard?.email || "", website: prev.vcard?.website || "" }
                    }))}
                    className="mt-2"
                  />
                </div>
              </TabsContent>

              <TabsContent value="email" className="space-y-4 mt-6">
                <div>
                  <Label htmlFor="emailTo">Recipient Email</Label>
                  <Input
                    id="emailTo"
                    type="email"
                    placeholder="recipient@example.com"
                    value={qrData.email?.to || ""}
                    onChange={(e) => setQrData(prev => ({
                      ...prev,
                      email: { ...prev.email, to: e.target.value, subject: prev.email?.subject || "", body: prev.email?.body || "" }
                    }))}
                    className="mt-2"
                  />
                </div>
                <div>
                  <Label htmlFor="emailSubject">Subject</Label>
                  <Input
                    id="emailSubject"
                    placeholder="Email Subject"
                    value={qrData.email?.subject || ""}
                    onChange={(e) => setQrData(prev => ({
                      ...prev,
                      email: { ...prev.email, subject: e.target.value, to: prev.email?.to || "", body: prev.email?.body || "" }
                    }))}
                    className="mt-2"
                  />
                </div>
                <div>
                  <Label htmlFor="emailBody">Message</Label>
                  <Input
                    id="emailBody"
                    placeholder="Email message"
                    value={qrData.email?.body || ""}
                    onChange={(e) => setQrData(prev => ({
                      ...prev,
                      email: { ...prev.email, body: e.target.value, to: prev.email?.to || "", subject: prev.email?.subject || "" }
                    }))}
                    className="mt-2"
                  />
                </div>
              </TabsContent>

              <TabsContent value="sms" className="space-y-4 mt-6">
                <div>
                  <Label htmlFor="smsNumber">Phone Number</Label>
                  <Input
                    id="smsNumber"
                    placeholder="+1234567890"
                    value={qrData.sms?.number || ""}
                    onChange={(e) => setQrData(prev => ({
                      ...prev,
                      sms: { ...prev.sms, number: e.target.value, message: prev.sms?.message || "" }
                    }))}
                    className="mt-2"
                  />
                </div>
                <div>
                  <Label htmlFor="smsMessage">Message</Label>
                  <Input
                    id="smsMessage"
                    placeholder="Your message here"
                    value={qrData.sms?.message || ""}
                    onChange={(e) => setQrData(prev => ({
                      ...prev,
                      sms: { ...prev.sms, message: e.target.value, number: prev.sms?.number || "" }
                    }))}
                    className="mt-2"
                  />
                </div>
              </TabsContent>

              <TabsContent value="tel" className="space-y-4 mt-6">
                <div>
                  <Label htmlFor="telNumber">Phone Number</Label>
                  <Input
                    id="telNumber"
                    placeholder="+1234567890"
                    value={qrData.tel?.number || ""}
                    onChange={(e) => setQrData(prev => ({
                      ...prev,
                      tel: { number: e.target.value }
                    }))}
                    className="mt-2"
                  />
                </div>
              </TabsContent>

              <TabsContent value="geo" className="space-y-4 mt-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="latitude">Latitude</Label>
                    <Input
                      id="latitude"
                      placeholder="40.7128"
                      value={qrData.geo?.latitude || ""}
                      onChange={(e) => setQrData(prev => ({
                        ...prev,
                        geo: { ...prev.geo, latitude: e.target.value, longitude: prev.geo?.longitude || "", query: prev.geo?.query || "" }
                      }))}
                      className="mt-2"
                    />
                  </div>
                  <div>
                    <Label htmlFor="longitude">Longitude</Label>
                    <Input
                      id="longitude"
                      placeholder="-74.0060"
                      value={qrData.geo?.longitude || ""}
                      onChange={(e) => setQrData(prev => ({
                        ...prev,
                        geo: { ...prev.geo, longitude: e.target.value, latitude: prev.geo?.latitude || "", query: prev.geo?.query || "" }
                      }))}
                      className="mt-2"
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="geoQuery">Location Name (Optional)</Label>
                  <Input
                    id="geoQuery"
                    placeholder="Times Square, NYC"
                    value={qrData.geo?.query || ""}
                    onChange={(e) => setQrData(prev => ({
                      ...prev,
                      geo: { ...prev.geo, query: e.target.value, latitude: prev.geo?.latitude || "", longitude: prev.geo?.longitude || "" }
                    }))}
                    className="mt-2"
                  />
                </div>
              </TabsContent>

              <TabsContent value="event" className="space-y-4 mt-6">
                <div>
                  <Label htmlFor="eventTitle">Event Title</Label>
                  <Input
                    id="eventTitle"
                    placeholder="Meeting with Client"
                    value={qrData.event?.title || ""}
                    onChange={(e) => setQrData(prev => ({
                      ...prev,
                      event: { ...prev.event, title: e.target.value, description: prev.event?.description || "", location: prev.event?.location || "", startDate: prev.event?.startDate || "", endDate: prev.event?.endDate || "" }
                    }))}
                    className="mt-2"
                  />
                </div>
                <div>
                  <Label htmlFor="eventDescription">Description</Label>
                  <Input
                    id="eventDescription"
                    placeholder="Discuss project details"
                    value={qrData.event?.description || ""}
                    onChange={(e) => setQrData(prev => ({
                      ...prev,
                      event: { ...prev.event, description: e.target.value, title: prev.event?.title || "", location: prev.event?.location || "", startDate: prev.event?.startDate || "", endDate: prev.event?.endDate || "" }
                    }))}
                    className="mt-2"
                  />
                </div>
                <div>
                  <Label htmlFor="eventLocation">Location</Label>
                  <Input
                    id="eventLocation"
                    placeholder="Conference Room A"
                    value={qrData.event?.location || ""}
                    onChange={(e) => setQrData(prev => ({
                      ...prev,
                      event: { ...prev.event, location: e.target.value, title: prev.event?.title || "", description: prev.event?.description || "", startDate: prev.event?.startDate || "", endDate: prev.event?.endDate || "" }
                    }))}
                    className="mt-2"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="eventStart">Start Date & Time</Label>
                    <Input
                      id="eventStart"
                      type="datetime-local"
                      value={qrData.event?.startDate || ""}
                      onChange={(e) => setQrData(prev => ({
                        ...prev,
                        event: { ...prev.event, startDate: e.target.value, title: prev.event?.title || "", description: prev.event?.description || "", location: prev.event?.location || "", endDate: prev.event?.endDate || "" }
                      }))}
                      className="mt-2"
                    />
                  </div>
                  <div>
                    <Label htmlFor="eventEnd">End Date & Time</Label>
                    <Input
                      id="eventEnd"
                      type="datetime-local"
                      value={qrData.event?.endDate || ""}
                      onChange={(e) => setQrData(prev => ({
                        ...prev,
                        event: { ...prev.event, endDate: e.target.value, title: prev.event?.title || "", description: prev.event?.description || "", location: prev.event?.location || "", startDate: prev.event?.startDate || "" }
                      }))}
                      className="mt-2"
                    />
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="instagram" className="space-y-4 mt-6">
                <div>
                  <Label htmlFor="instagramUsername">Instagram Username</Label>
                  <Input
                    id="instagramUsername"
                    placeholder="username"
                    value={qrData.social?.username || ""}
                    onChange={(e) => setQrData(prev => ({
                      ...prev,
                      social: { username: e.target.value }
                    }))}
                    className="mt-2"
                  />
                </div>
              </TabsContent>

              <TabsContent value="telegram" className="space-y-4 mt-6">
                <div>
                  <Label htmlFor="telegramUsername">Telegram Username</Label>
                  <Input
                    id="telegramUsername"
                    placeholder="username"
                    value={qrData.social?.username || ""}
                    onChange={(e) => setQrData(prev => ({
                      ...prev,
                      social: { ...prev.social, username: e.target.value, message: prev.social?.message || "" }
                    }))}
                    className="mt-2"
                  />
                </div>
                <div>
                  <Label htmlFor="telegramMessage">Pre-filled Message (Optional)</Label>
                  <Input
                    id="telegramMessage"
                    placeholder="Hello!"
                    value={qrData.social?.message || ""}
                    onChange={(e) => setQrData(prev => ({
                      ...prev,
                      social: { ...prev.social, message: e.target.value, username: prev.social?.username || "" }
                    }))}
                    className="mt-2"
                  />
                </div>
              </TabsContent>

              <TabsContent value="whatsapp" className="space-y-4 mt-6">
                <div>
                  <Label htmlFor="whatsappNumber">WhatsApp Number</Label>
                  <Input
                    id="whatsappNumber"
                    placeholder="+1234567890"
                    value={qrData.social?.username || ""}
                    onChange={(e) => setQrData(prev => ({
                      ...prev,
                      social: { ...prev.social, username: e.target.value, message: prev.social?.message || "" }
                    }))}
                    className="mt-2"
                  />
                </div>
                <div>
                  <Label htmlFor="whatsappMessage">Pre-filled Message (Optional)</Label>
                  <Input
                    id="whatsappMessage"
                    placeholder="Hello!"
                    value={qrData.social?.message || ""}
                    onChange={(e) => setQrData(prev => ({
                      ...prev,
                      social: { ...prev.social, message: e.target.value, username: prev.social?.username || "" }
                    }))}
                    className="mt-2"
                  />
                </div>
              </TabsContent>

              <TabsContent value="bitcoin" className="space-y-4 mt-6">
                <div>
                  <Label htmlFor="bitcoinAddress">Bitcoin Address</Label>
                  <Input
                    id="bitcoinAddress"
                    placeholder="1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa"
                    value={qrData.payment?.address || ""}
                    onChange={(e) => setQrData(prev => ({
                      ...prev,
                      payment: { ...prev.payment, address: e.target.value, amount: prev.payment?.amount || "", label: prev.payment?.label || "", message: prev.payment?.message || "" }
                    }))}
                    className="mt-2"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="bitcoinAmount">Amount (BTC)</Label>
                    <Input
                      id="bitcoinAmount"
                      placeholder="0.001"
                      value={qrData.payment?.amount || ""}
                      onChange={(e) => setQrData(prev => ({
                        ...prev,
                        payment: { ...prev.payment, amount: e.target.value, address: prev.payment?.address || "", label: prev.payment?.label || "", message: prev.payment?.message || "" }
                      }))}
                      className="mt-2"
                    />
                  </div>
                  <div>
                    <Label htmlFor="bitcoinLabel">Label</Label>
                    <Input
                      id="bitcoinLabel"
                      placeholder="Payment for services"
                      value={qrData.payment?.label || ""}
                      onChange={(e) => setQrData(prev => ({
                        ...prev,
                        payment: { ...prev.payment, label: e.target.value, address: prev.payment?.address || "", amount: prev.payment?.amount || "", message: prev.payment?.message || "" }
                      }))}
                      className="mt-2"
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="bitcoinMessage">Message</Label>
                  <Input
                    id="bitcoinMessage"
                    placeholder="Thank you for your payment"
                    value={qrData.payment?.message || ""}
                    onChange={(e) => setQrData(prev => ({
                      ...prev,
                      payment: { ...prev.payment, message: e.target.value, address: prev.payment?.address || "", amount: prev.payment?.amount || "", label: prev.payment?.label || "" }
                    }))}
                    className="mt-2"
                  />
                </div>
              </TabsContent>

              <TabsContent value="youtube" className="space-y-4 mt-6">
                <div>
                  <Label htmlFor="youtubeUrl">YouTube URL or Video ID</Label>
                  <Input
                    id="youtubeUrl"
                    placeholder="https://youtube.com/watch?v=dQw4w9WgXcQ or dQw4w9WgXcQ"
                    value={qrData.media?.url || ""}
                    onChange={(e) => setQrData(prev => ({
                      ...prev,
                      media: { url: e.target.value, title: prev.media?.title || "", description: prev.media?.description || "" }
                    }))}
                    className="mt-2"
                  />
                </div>
                <div>
                  <Label htmlFor="youtubeTitle">Video Title (Optional)</Label>
                  <Input
                    id="youtubeTitle"
                    placeholder="Amazing Video Title"
                    value={qrData.media?.title || ""}
                    onChange={(e) => setQrData(prev => ({
                      ...prev,
                      media: { ...prev.media, title: e.target.value, url: prev.media?.url || "" }
                    }))}
                    className="mt-2"
                  />
                </div>
              </TabsContent>

              <TabsContent value="spotify" className="space-y-4 mt-6">
                <div>
                  <Label htmlFor="spotifyUrl">Spotify URL or Track ID</Label>
                  <Input
                    id="spotifyUrl"
                    placeholder="https://open.spotify.com/track/4iV5W9uYEdYUVa79Axb7Rh or 4iV5W9uYEdYUVa79Axb7Rh"
                    value={qrData.media?.url || ""}
                    onChange={(e) => setQrData(prev => ({
                      ...prev,
                      media: { url: e.target.value, title: prev.media?.title || "", description: prev.media?.description || "" }
                    }))}
                    className="mt-2"
                  />
                </div>
                <div>
                  <Label htmlFor="spotifyTitle">Song/Album Title (Optional)</Label>
                  <Input
                    id="spotifyTitle"
                    placeholder="Song Name - Artist"
                    value={qrData.media?.title || ""}
                    onChange={(e) => setQrData(prev => ({
                      ...prev,
                      media: { ...prev.media, title: e.target.value, url: prev.media?.url || "" }
                    }))}
                    className="mt-2"
                  />
                </div>
              </TabsContent>

              <TabsContent value="linkedin" className="space-y-4 mt-6">
                <div>
                  <Label htmlFor="linkedinUsername">LinkedIn Username or Company</Label>
                  <Input
                    id="linkedinUsername"
                    placeholder="john-doe or company-name"
                    value={qrData.social?.username || ""}
                    onChange={(e) => setQrData(prev => ({
                      ...prev,
                      social: { username: e.target.value, message: prev.social?.message || "" }
                    }))}
                    className="mt-2"
                  />
                </div>
              </TabsContent>

              <TabsContent value="twitter" className="space-y-4 mt-6">
                <div>
                  <Label htmlFor="twitterUsername">Twitter/X Username</Label>
                  <Input
                    id="twitterUsername"
                    placeholder="elonmusk"
                    value={qrData.social?.username || ""}
                    onChange={(e) => setQrData(prev => ({
                      ...prev,
                      social: { username: e.target.value, message: prev.social?.message || "" }
                    }))}
                    className="mt-2"
                  />
                </div>
              </TabsContent>

              <TabsContent value="facebook" className="space-y-4 mt-6">
                <div>
                  <Label htmlFor="facebookUsername">Facebook Username or Page</Label>
                  <Input
                    id="facebookUsername"
                    placeholder="zuck or your-page-name"
                    value={qrData.social?.username || ""}
                    onChange={(e) => setQrData(prev => ({
                      ...prev,
                      social: { username: e.target.value, message: prev.social?.message || "" }
                    }))}
                    className="mt-2"
                  />
                </div>
              </TabsContent>

              <TabsContent value="zoom" className="space-y-4 mt-6">
                <div>
                  <Label htmlFor="zoomId">Meeting ID</Label>
                  <Input
                    id="zoomId"
                    placeholder="123-456-7890"
                    value={qrData.meeting?.id || ""}
                    onChange={(e) => setQrData(prev => ({
                      ...prev,
                      meeting: { id: e.target.value, password: prev.meeting?.password || "", url: prev.meeting?.url || "" }
                    }))}
                    className="mt-2"
                  />
                </div>
                <div>
                  <Label htmlFor="zoomPassword">Password (Optional)</Label>
                  <Input
                    id="zoomPassword"
                    placeholder="meeting-password"
                    value={qrData.meeting?.password || ""}
                    onChange={(e) => setQrData(prev => ({
                      ...prev,
                      meeting: { ...prev.meeting, password: e.target.value, id: prev.meeting?.id || "" }
                    }))}
                    className="mt-2"
                  />
                </div>
                <div>
                  <Label htmlFor="zoomUrl">Full Meeting URL (Alternative)</Label>
                  <Input
                    id="zoomUrl"
                    placeholder="https://zoom.us/j/123456789?pwd=password"
                    value={qrData.meeting?.url || ""}
                    onChange={(e) => setQrData(prev => ({
                      ...prev,
                      meeting: { ...prev.meeting, url: e.target.value, id: prev.meeting?.id || "" }
                    }))}
                    className="mt-2"
                  />
                </div>
              </TabsContent>

              <TabsContent value="paypal" className="space-y-4 mt-6">
                <div>
                  <Label htmlFor="paypalRecipient">PayPal Username</Label>
                  <Input
                    id="paypalRecipient"
                    placeholder="your-paypal-username"
                    value={qrData.payment?.recipient || ""}
                    onChange={(e) => setQrData(prev => ({
                      ...prev,
                      payment: { ...prev.payment, recipient: e.target.value, amount: prev.payment?.amount || "", message: prev.payment?.message || "" }
                    }))}
                    className="mt-2"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="paypalAmount">Amount (Optional)</Label>
                    <Input
                      id="paypalAmount"
                      placeholder="25.00"
                      value={qrData.payment?.amount || ""}
                      onChange={(e) => setQrData(prev => ({
                        ...prev,
                        payment: { ...prev.payment, amount: e.target.value, recipient: prev.payment?.recipient || "", message: prev.payment?.message || "" }
                      }))}
                      className="mt-2"
                    />
                  </div>
                  <div>
                    <Label htmlFor="paypalMessage">Note (Optional)</Label>
                    <Input
                      id="paypalMessage"
                      placeholder="Payment for services"
                      value={qrData.payment?.message || ""}
                      onChange={(e) => setQrData(prev => ({
                        ...prev,
                        payment: { ...prev.payment, message: e.target.value, recipient: prev.payment?.recipient || "", amount: prev.payment?.amount || "" }
                      }))}
                      className="mt-2"
                    />
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="appstore" className="space-y-4 mt-6">
                <div>
                  <Label htmlFor="appName">App Name</Label>
                  <Input
                    id="appName"
                    placeholder="My Awesome App"
                    value={qrData.app?.name || ""}
                    onChange={(e) => setQrData(prev => ({
                      ...prev,
                      app: { ...prev.app, name: e.target.value, url: prev.app?.url || "", platform: prev.app?.platform || "both" }
                    }))}
                    className="mt-2"
                  />
                </div>
                <div>
                  <Label htmlFor="appUrl">App Store / Play Store URL</Label>
                  <Input
                    id="appUrl"
                    placeholder="https://apps.apple.com/app/id123456789 or https://play.google.com/store/apps/details?id=com.example.app"
                    value={qrData.app?.url || ""}
                    onChange={(e) => setQrData(prev => ({
                      ...prev,
                      app: { ...prev.app, url: e.target.value, name: prev.app?.name || "", platform: prev.app?.platform || "both" }
                    }))}
                    className="mt-2"
                  />
                </div>
                <div>
                  <Label htmlFor="appPlatform">Platform</Label>
                  <Select 
                    value={qrData.app?.platform || "both"} 
                    onValueChange={(value: "ios" | "android" | "both") => setQrData(prev => ({
                      ...prev,
                      app: { ...prev.app, platform: value, name: prev.app?.name || "", url: prev.app?.url || "" }
                    }))}
                  >
                    <SelectTrigger className="mt-2">
                      <SelectValue placeholder="Select platform" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="both">Both iOS & Android</SelectItem>
                      <SelectItem value="ios">iOS App Store</SelectItem>
                      <SelectItem value="android">Google Play Store</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </TabsContent>

              {/* Additional QR Types */}
              <TabsContent value="tiktok" className="space-y-4 mt-6">
                <div className="p-4 border rounded-lg bg-card">
                  <h3 className="text-lg font-semibold mb-4">TikTok Profile</h3>
                  <div>
                    <Label htmlFor="tiktokUsername">TikTok Username</Label>
                    <Input
                      id="tiktokUsername"
                      placeholder="@username (without @)"
                      value={qrData.social?.username || ""}
                      onChange={(e) => setQrData(prev => ({
                        ...prev,
                        social: { ...prev.social, username: e.target.value.replace('@', '') }
                      }))}
                      className="mt-2"
                    />
                    <p className="text-sm text-muted-foreground mt-1">
                      Enter your TikTok username without the @ symbol
                    </p>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="discord" className="space-y-4 mt-6">
                <div>
                  <Label htmlFor="discordServer">Discord Server Invite Code or User ID</Label>
                  <Input
                    id="discordServer"
                    placeholder="invite-code or user-id"
                    value={qrData.social?.username || ""}
                    onChange={(e) => setQrData(prev => ({
                      ...prev,
                      social: { username: e.target.value }
                    }))}
                    className="mt-2"
                  />
                </div>
                <div>
                  <Label htmlFor="discordMessage">Message (Optional)</Label>
                  <Input
                    id="discordMessage"
                    placeholder="Hey, join my server!"
                    value={qrData.social?.message || ""}
                    onChange={(e) => setQrData(prev => ({
                      ...prev,
                      social: { ...prev.social, message: e.target.value, username: prev.social?.username || "" }
                    }))}
                    className="mt-2"
                  />
                </div>
              </TabsContent>

              <TabsContent value="snapchat" className="space-y-4 mt-6">
                <div>
                  <Label htmlFor="snapchatUsername">Snapchat Username</Label>
                  <Input
                    id="snapchatUsername"
                    placeholder="username"
                    value={qrData.social?.username || ""}
                    onChange={(e) => setQrData(prev => ({
                      ...prev,
                      social: { username: e.target.value }
                    }))}
                    className="mt-2"
                  />
                </div>
              </TabsContent>

              <TabsContent value="googlebusiness" className="space-y-4 mt-6">
                <div>
                  <Label htmlFor="businessName">Business Name</Label>
                  <Input
                    id="businessName"
                    placeholder="My Business"
                    value={qrData.business?.name || ""}
                    onChange={(e) => setQrData(prev => ({
                      ...prev,
                      business: { ...prev.business, name: e.target.value, placeId: prev.business?.placeId || "", address: prev.business?.address || "", phone: prev.business?.phone || "", website: prev.business?.website || "" }
                    }))}
                    className="mt-2"
                  />
                </div>
                <div>
                  <Label htmlFor="businessPlaceId">Google Place ID (Optional)</Label>
                  <Input
                    id="businessPlaceId"
                    placeholder="ChIJN1t_tDeuEmsRUsoyG83frY4"
                    value={qrData.business?.placeId || ""}
                    onChange={(e) => setQrData(prev => ({
                      ...prev,
                      business: { ...prev.business, placeId: e.target.value, name: prev.business?.name || "", address: prev.business?.address || "", phone: prev.business?.phone || "", website: prev.business?.website || "" }
                    }))}
                    className="mt-2"
                  />
                </div>
                <div>
                  <Label htmlFor="businessAddress">Address</Label>
                  <Input
                    id="businessAddress"
                    placeholder="123 Main St, City, State"
                    value={qrData.business?.address || ""}
                    onChange={(e) => setQrData(prev => ({
                      ...prev,
                      business: { ...prev.business, address: e.target.value, name: prev.business?.name || "", placeId: prev.business?.placeId || "", phone: prev.business?.phone || "", website: prev.business?.website || "" }
                    }))}
                    className="mt-2"
                  />
                </div>
              </TabsContent>

              <TabsContent value="yelp" className="space-y-4 mt-6">
                <div>
                  <Label htmlFor="yelpBusiness">Business Name</Label>
                  <Input
                    id="yelpBusiness"
                    placeholder="Restaurant Name"
                    value={qrData.review?.businessName || ""}
                    onChange={(e) => setQrData(prev => ({
                      ...prev,
                      review: { ...prev.review, businessName: e.target.value, reviewUrl: prev.review?.reviewUrl || "" }
                    }))}
                    className="mt-2"
                  />
                </div>
                <div>
                  <Label htmlFor="yelpUrl">Direct Yelp URL (Optional)</Label>
                  <Input
                    id="yelpUrl"
                    placeholder="https://yelp.com/biz/business-name"
                    value={qrData.review?.reviewUrl || ""}
                    onChange={(e) => setQrData(prev => ({
                      ...prev,
                      review: { ...prev.review, reviewUrl: e.target.value, businessName: prev.review?.businessName || "" }
                    }))}
                    className="mt-2"
                  />
                </div>
              </TabsContent>

              <TabsContent value="coupon" className="space-y-4 mt-6">
                <div>
                  <Label htmlFor="couponCode">Coupon Code</Label>
                  <Input
                    id="couponCode"
                    placeholder="SAVE20"
                    value={qrData.coupon?.code || ""}
                    onChange={(e) => setQrData(prev => ({
                      ...prev,
                      coupon: { ...prev.coupon, code: e.target.value, description: prev.coupon?.description || "", expiryDate: prev.coupon?.expiryDate || "", termsUrl: prev.coupon?.termsUrl || "" }
                    }))}
                    className="mt-2"
                  />
                </div>
                <div>
                  <Label htmlFor="couponDescription">Description</Label>
                  <Input
                    id="couponDescription"
                    placeholder="20% off your next purchase"
                    value={qrData.coupon?.description || ""}
                    onChange={(e) => setQrData(prev => ({
                      ...prev,
                      coupon: { ...prev.coupon, description: e.target.value, code: prev.coupon?.code || "", expiryDate: prev.coupon?.expiryDate || "", termsUrl: prev.coupon?.termsUrl || "" }
                    }))}
                    className="mt-2"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="couponExpiry">Expiry Date (Optional)</Label>
                    <Input
                      id="couponExpiry"
                      type="date"
                      value={qrData.coupon?.expiryDate || ""}
                      onChange={(e) => setQrData(prev => ({
                        ...prev,
                        coupon: { ...prev.coupon, expiryDate: e.target.value, code: prev.coupon?.code || "", description: prev.coupon?.description || "", termsUrl: prev.coupon?.termsUrl || "" }
                      }))}
                      className="mt-2"
                    />
                  </div>
                  <div>
                    <Label htmlFor="couponTerms">Terms URL (Optional)</Label>
                    <Input
                      id="couponTerms"
                      placeholder="https://example.com/terms"
                      value={qrData.coupon?.termsUrl || ""}
                      onChange={(e) => setQrData(prev => ({
                        ...prev,
                        coupon: { ...prev.coupon, termsUrl: e.target.value, code: prev.coupon?.code || "", description: prev.coupon?.description || "", expiryDate: prev.coupon?.expiryDate || "" }
                      }))}
                      className="mt-2"
                    />
                  </div>
                </div>
              </TabsContent>



              <TabsContent value="ethereum" className="space-y-4 mt-6">
                <div>
                  <Label htmlFor="ethAddress">Ethereum Address</Label>
                  <Input
                    id="ethAddress"
                    placeholder="0x742d35Cc6635C0532925a3b8D3b0E808b8419Ff0"
                    value={qrData.crypto?.address || ""}
                    onChange={(e) => setQrData(prev => ({
                      ...prev,
                      crypto: { ...prev.crypto, address: e.target.value, amount: prev.crypto?.amount || "", network: prev.crypto?.network || "mainnet" }
                    }))}
                    className="mt-2"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="ethAmount">Amount (ETH, Optional)</Label>
                    <Input
                      id="ethAmount"
                      placeholder="0.1"
                      value={qrData.crypto?.amount || ""}
                      onChange={(e) => setQrData(prev => ({
                        ...prev,
                        crypto: { ...prev.crypto, amount: e.target.value, address: prev.crypto?.address || "", network: prev.crypto?.network || "mainnet" }
                      }))}
                      className="mt-2"
                    />
                  </div>
                  <div>
                    <Label htmlFor="ethNetwork">Network</Label>
                    <Select 
                      value={qrData.crypto?.network || "mainnet"} 
                      onValueChange={(value) => setQrData(prev => ({
                        ...prev,
                        crypto: { ...prev.crypto, network: value, address: prev.crypto?.address || "", amount: prev.crypto?.amount || "" }
                      }))}
                    >
                      <SelectTrigger className="mt-2">
                        <SelectValue placeholder="Select network" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="mainnet">Ethereum Mainnet</SelectItem>
                        <SelectItem value="goerli">Goerli Testnet</SelectItem>
                        <SelectItem value="sepolia">Sepolia Testnet</SelectItem>
                        <SelectItem value="polygon">Polygon</SelectItem>
                        <SelectItem value="arbitrum">Arbitrum</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 sm:p-6">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Palette className="w-5 h-5" />
              Advanced Styling
            </h3>
            
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <div className="space-y-4 sm:space-y-3">
                {/* First Row: Basic, Gradients, Logo */}
                <TabsList className="grid w-full grid-cols-3 gap-1 sm:gap-2">
                  <TabsTrigger value="basic" className="text-xs sm:text-sm px-2 sm:px-3 py-2">Basic</TabsTrigger>
                  <TabsTrigger value="gradients" className="text-xs sm:text-sm px-2 sm:px-3 py-2">Gradients</TabsTrigger>
                  <TabsTrigger value="logo" className="text-xs sm:text-sm px-2 sm:px-3 py-2">Logo</TabsTrigger>
                </TabsList>
                
                {/* Second Row: Effects, Templates */}
                <TabsList className="grid w-full grid-cols-2 gap-1 sm:gap-2">
                  <TabsTrigger value="effects" className="text-xs sm:text-sm px-2 sm:px-3 py-2">Effects</TabsTrigger>
                  <TabsTrigger value="templates" className="text-xs sm:text-sm px-2 sm:px-3 py-2">Templates</TabsTrigger>
                </TabsList>
              </div>

              <TabsContent value="basic" className="space-y-6 mt-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-4">
                  <ColorPicker
                    color={qrStyle.dotsColor}
                    onChange={(color) => setQrStyle(prev => ({ ...prev, dotsColor: color }))}
                    label="Dots Color"
                  />
                  <ColorPicker
                    color={qrStyle.backgroundColor}
                    onChange={(color) => setQrStyle(prev => ({ ...prev, backgroundColor: color }))}
                    label="Background"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-4">
                  <ColorPicker
                    color={qrStyle.cornersSquareColor}
                    onChange={(color) => setQrStyle(prev => ({ ...prev, cornersSquareColor: color }))}
                    label="Corner Squares"
                  />
                  <ColorPicker
                    color={qrStyle.cornersDotColor}
                    onChange={(color) => setQrStyle(prev => ({ ...prev, cornersDotColor: color }))}
                    label="Corner Dots"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-4">
                  <div className="space-y-2">
                    <Label className="text-sm font-medium block mb-2">Dot Style</Label>
                    <Select
                      value={qrStyle.dotsType}
                      onValueChange={(value) => setQrStyle(prev => ({ ...prev, dotsType: value as any }))}
                    >
                      <SelectTrigger className="mt-0">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="square">Square</SelectItem>
                        <SelectItem value="rounded">Rounded</SelectItem>
                        <SelectItem value="dots">Dots</SelectItem>
                        <SelectItem value="classy">Classy</SelectItem>
                        <SelectItem value="classy-rounded">Classy Rounded</SelectItem>
                        <SelectItem value="extra-rounded">Extra Rounded</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm font-medium block mb-2">Corner Style</Label>
                    <Select
                      value={qrStyle.cornersSquareType}
                      onValueChange={(value) => setQrStyle(prev => ({ ...prev, cornersSquareType: value as any }))}
                    >
                      <SelectTrigger className="mt-0">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="square">Square</SelectItem>
                        <SelectItem value="dot">Dot</SelectItem>
                        <SelectItem value="extra-rounded">Extra Rounded</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="gradients" className="space-y-6 mt-6">
                <div className="space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <Label className="text-sm font-medium">Dots Gradient</Label>
                      {qrStyle.dotsGradient ? (
                        <Button variant="outline" size="sm" onClick={() => removeGradient("dots")}>
                          Remove
                        </Button>
                      ) : (
                        <Button variant="outline" size="sm" onClick={() => createGradient("dots")}>
                          <Zap className="w-4 h-4 mr-2" />
                          Add Gradient
                        </Button>
                      )}
                    </div>
                    
                    {qrStyle.dotsGradient && (
                      <div className="space-y-4 p-4 border border-border rounded-lg">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <ColorPicker
                            color={qrStyle.dotsGradient.colorStops[0].color}
                            onChange={(color) => setQrStyle(prev => ({
                              ...prev,
                              dotsGradient: prev.dotsGradient ? {
                                ...prev.dotsGradient,
                                colorStops: [
                                  { ...prev.dotsGradient.colorStops[0], color },
                                  prev.dotsGradient.colorStops[1]
                                ]
                              } : undefined
                            }))}
                            label="Start Color"
                          />
                          <ColorPicker
                            color={qrStyle.dotsGradient.colorStops[1].color}
                            onChange={(color) => setQrStyle(prev => ({
                              ...prev,
                              dotsGradient: prev.dotsGradient ? {
                                ...prev.dotsGradient,
                                colorStops: [
                                  prev.dotsGradient.colorStops[0],
                                  { ...prev.dotsGradient.colorStops[1], color }
                                ]
                              } : undefined
                            }))}
                            label="End Color"
                          />
                        </div>
                        <div className="space-y-3">
                          <Label className="text-sm font-medium">Rotation: {qrStyle.dotsGradient.rotation}°</Label>
                          <input
                            type="range"
                            min="0"
                            max="360"
                            value={qrStyle.dotsGradient.rotation}
                            onChange={(e) => setQrStyle(prev => ({
                              ...prev,
                              dotsGradient: prev.dotsGradient ? {
                                ...prev.dotsGradient,
                                rotation: parseInt(e.target.value)
                              } : undefined
                            }))}
                            className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer slider-thumb"
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <Label className="text-sm font-medium">Background Gradient</Label>
                      {qrStyle.backgroundGradient ? (
                        <Button variant="outline" size="sm" onClick={() => removeGradient("background")}>
                          Remove
                        </Button>
                      ) : (
                        <Button variant="outline" size="sm" onClick={() => createGradient("background")}>
                          <Sparkles className="w-4 h-4 mr-2" />
                          Add Gradient
                        </Button>
                      )}
                    </div>
                    
                    {qrStyle.backgroundGradient && (
                      <div className="space-y-4 p-4 border border-border rounded-lg">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <ColorPicker
                            color={qrStyle.backgroundGradient.colorStops[0].color}
                            onChange={(color) => setQrStyle(prev => ({
                              ...prev,
                              backgroundGradient: prev.backgroundGradient ? {
                                ...prev.backgroundGradient,
                                colorStops: [
                                  { ...prev.backgroundGradient.colorStops[0], color },
                                  prev.backgroundGradient.colorStops[1]
                                ]
                              } : undefined
                            }))}
                            label="Start Color"
                          />
                          <ColorPicker
                            color={qrStyle.backgroundGradient.colorStops[1].color}
                            onChange={(color) => setQrStyle(prev => ({
                              ...prev,
                              backgroundGradient: prev.backgroundGradient ? {
                                ...prev.backgroundGradient,
                                colorStops: [
                                  prev.backgroundGradient.colorStops[0],
                                  { ...prev.backgroundGradient.colorStops[1], color }
                                ]
                              } : undefined
                            }))}
                            label="End Color"
                          />
                        </div>
                        <div className="space-y-3">
                          <Label className="text-sm font-medium">Rotation: {qrStyle.backgroundGradient.rotation}°</Label>
                          <input
                            type="range"
                            min="0"
                            max="360"
                            value={qrStyle.backgroundGradient.rotation}
                            onChange={(e) => setQrStyle(prev => ({
                              ...prev,
                              backgroundGradient: prev.backgroundGradient ? {
                                ...prev.backgroundGradient,
                                rotation: parseInt(e.target.value)
                              } : undefined
                            }))}
                            className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer slider-thumb"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="logo" className="space-y-6 mt-6">
                <div className="space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <Label className="text-sm font-medium">Logo Upload</Label>
                      {qrStyle.logo && (
                        <Button variant="outline" size="sm" onClick={removeLogo}>
                          Remove Logo
                        </Button>
                      )}
                    </div>
                    
                    {!qrStyle.logo && (
                      <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                        <Upload className="w-8 h-8 mx-auto mb-4 text-muted-foreground" />
                        <Label htmlFor="logo-upload" className="cursor-pointer">
                          <span className="text-sm text-muted-foreground">
                            Click to upload logo image (PNG, JPG, SVG)
                          </span>
                          <input
                            id="logo-upload"
                            type="file"
                            accept="image/*"
                            onChange={handleLogoUpload}
                            className="hidden"
                          />
                        </Label>
                      </div>
                    )}
                    
                    {qrStyle.logo && (
                      <div className="space-y-4 p-4 border border-border rounded-lg">
                        <div className="flex items-center gap-4">
                          <img 
                            src={qrStyle.logo.data} 
                            alt="Logo preview" 
                            className="w-12 h-12 object-contain border border-border rounded"
                          />
                          <div className="flex-1">
                            <p className="text-sm font-medium">Logo loaded</p>
                            <p className="text-xs text-muted-foreground">
                              Size: {qrStyle.logo.width}x{qrStyle.logo.height}px
                            </p>
                          </div>
                        </div>
                        
                        <div className="space-y-4">
                          <div className="space-y-3">
                            <Label className="text-sm font-medium">Logo Size: {qrStyle.logo.width}px</Label>
                            <input
                              type="range"
                              min="20"
                              max="100"
                              value={qrStyle.logo.width}
                              onChange={(e) => setQrStyle(prev => ({
                                ...prev,
                                logo: prev.logo ? {
                                  ...prev.logo,
                                  width: parseInt(e.target.value),
                                  height: parseInt(e.target.value)
                                } : undefined
                              }))}
                              className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer slider-thumb"
                            />
                          </div>
                          
                          <div className="space-y-3">
                            <Label className="text-sm font-medium">Logo Margin: {qrStyle.logo.margin}px</Label>
                            <input
                              type="range"
                              min="0"
                              max="30"
                              value={qrStyle.logo.margin}
                              onChange={(e) => setQrStyle(prev => ({
                                ...prev,
                                logo: prev.logo ? {
                                  ...prev.logo,
                                  margin: parseInt(e.target.value)
                                } : undefined
                              }))}
                              className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer slider-thumb"
                            />
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="effects" className="space-y-6 mt-6">
                {/* Warning about special effects */}
                <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 text-sm text-amber-800">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-4 h-4 bg-amber-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-xs font-bold">!</span>
                    </div>
                    <span className="font-medium">Special Effects Notice:</span>
                  </div>
                  <p className="text-amber-700">
                    Border radius, border styling, and shadow effects are only fully supported in SVG format. 
                    PNG downloads will include basic styling but may not show all visual effects.
                  </p>
                </div>
                
                <div className="space-y-6">
                  <div className="space-y-3">
                    <Label className="text-sm font-medium flex items-center gap-2">
                      <Square className="w-4 h-4" />
                      Border Radius: {qrStyle.borderRadius}px
                    </Label>
                    <input
                      type="range"
                      min="0"
                      max="50"
                      value={qrStyle.borderRadius}
                      onChange={(e) => setQrStyle(prev => ({
                        ...prev,
                        borderRadius: parseInt(e.target.value)
                      }))}
                      className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer slider-thumb"
                    />
                  </div>
                  
                  <div className="space-y-3">
                    <Label className="text-sm font-medium flex items-center gap-2">
                      <Square className="w-4 h-4" />
                      Border Width: {qrStyle.borderWidth}px
                    </Label>
                    <input
                      type="range"
                      min="0"
                      max="20"
                      value={qrStyle.borderWidth}
                      onChange={(e) => setQrStyle(prev => ({
                        ...prev,
                        borderWidth: parseInt(e.target.value)
                      }))}
                      className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer slider-thumb"
                    />
                  </div>
                  
                  {qrStyle.borderWidth > 0 && (
                    <div className="space-y-3">
                      <ColorPicker
                        color={qrStyle.borderColor}
                        onChange={(color) => setQrStyle(prev => ({ ...prev, borderColor: color }))}
                        label="Border Color"
                      />
                    </div>
                  )}
                  
                  <div className="flex items-center space-x-3 p-3 border border-border rounded-lg hover:border-primary/50 transition-colors">
                    <input
                      type="checkbox"
                      id="shadow-enabled"
                      checked={qrStyle.shadowEnabled}
                      onChange={(e) => setQrStyle(prev => ({
                        ...prev,
                        shadowEnabled: e.target.checked
                      }))}
                      className="w-4 h-4 text-primary bg-transparent border-2 border-primary rounded focus:ring-primary focus:ring-2"
                    />
                    <Label htmlFor="shadow-enabled" className="text-sm font-medium flex items-center gap-2 cursor-pointer">
                      <Zap className="w-4 h-4" />
                      Enable Shadow Effects
                    </Label>
                  </div>
                  
                  {qrStyle.shadowEnabled && (
                    <div className="space-y-4 p-4 border border-border rounded-lg">
                      <div className="space-y-3">
                        <ColorPicker
                          color={qrStyle.shadowColor}
                          onChange={(color) => setQrStyle(prev => ({ ...prev, shadowColor: color }))}
                          label="Shadow Color"
                        />
                      </div>
                      
                      <div className="space-y-3">
                        <Label className="text-sm font-medium flex items-center gap-2">
                          <Sparkles className="w-4 h-4" />
                          Shadow Blur: {qrStyle.shadowBlur}px
                        </Label>
                        <input
                          type="range"
                          min="0"
                          max="50"
                          value={qrStyle.shadowBlur}
                          onChange={(e) => setQrStyle(prev => ({
                            ...prev,
                            shadowBlur: parseInt(e.target.value)
                          }))}
                          className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer slider-thumb"
                        />
                      </div>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-3">
                          <Label className="text-sm font-medium">Shadow X: {qrStyle.shadowOffsetX}px</Label>
                          <input
                            type="range"
                            min="-20"
                            max="20"
                            value={qrStyle.shadowOffsetX}
                            onChange={(e) => setQrStyle(prev => ({
                              ...prev,
                              shadowOffsetX: parseInt(e.target.value)
                            }))}
                            className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer slider-thumb"
                          />
                        </div>
                        
                        <div className="space-y-3">
                          <Label className="text-sm font-medium">Shadow Y: {qrStyle.shadowOffsetY}px</Label>
                          <input
                            type="range"
                            min="-20"
                            max="20"
                            value={qrStyle.shadowOffsetY}
                            onChange={(e) => setQrStyle(prev => ({
                              ...prev,
                              shadowOffsetY: parseInt(e.target.value)
                            }))}
                            className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer slider-thumb"
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </TabsContent>

              {/* Phase 3: Enhanced Templates Tab */}
              <TabsContent value="templates" className="space-y-6">
                <EnhancedTemplateManager
                  savedTemplates={savedTemplates.map(template => ({
                    ...template,
                    category: template.category || 'Business',
                    tags: template.tags || [],
                    usageCount: template.usageCount || 0,
                    isFavorite: template.isFavorite || false
                  }))}
                  onLoadTemplate={(template) => {
                    if ('industry' in template) {
                      // Industry preset
                      setQrStyle(template.style);
                      addToHistory();
                    } else {
                      // Saved template
                      loadTemplate(template);
                    }
                  }}
                  onDeleteTemplate={deleteTemplate}
                  onSaveTemplate={(template) => {
                    const newTemplate = {
                      id: Date.now().toString(),
                      createdAt: new Date().toISOString(),
                      usageCount: 0,
                      ...template
                    };
                    setSavedTemplates(prev => [...prev, newTemplate]);
                  }}
                  onToggleFavorite={(id) => {
                    setSavedTemplates(prev => prev.map(template => 
                      template.id === id 
                        ? { ...template, isFavorite: !template.isFavorite }
                        : template
                    ));
                  }}
                  currentStyle={qrStyle}
                  currentData={qrData}
                />
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}