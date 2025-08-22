import { Button } from "@/components/ui/button";
import { QrCode, Sparkles, Palette, Download } from "lucide-react";
import { useNavigate } from "react-router-dom";

export function HeroSection() {
  const navigate = useNavigate();
  
  const scrollToGenerator = () => {
    document.getElementById("generator")?.scrollIntoView({ behavior: "smooth" });
  };

  const goToExamples = () => {
    navigate("/examples");
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-background/80" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/10 rounded-full blur-3xl animate-pulse delay-1000" />
      
      <div className="relative z-10 container mx-auto px-4 text-center space-y-8">
        {/* Main Title */}
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 bg-muted/50 rounded-full px-4 py-2 text-sm font-medium backdrop-blur-sm border border-border/50">
            <Sparkles className="w-4 h-4 text-primary" />
            Next-Gen QR Code Generator
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight">
            <span className="text-gradient">HexaQR</span>
            <br />
            <span className="text-muted-foreground text-3xl md:text-5xl lg:text-6xl">
              Beautiful QR Codes
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Create stunning, customizable QR codes with advanced styling options. 
            From gradient colors to custom shapes - make your QR codes as unique as your brand.
          </p>
        </div>

        {/* Feature Highlights */}
        <div className="flex flex-wrap justify-center gap-6 text-sm font-medium">
          <div className="flex items-center gap-2 bg-background/50 rounded-full px-4 py-2 backdrop-blur-sm border border-border/50">
            <Palette className="w-4 h-4 text-primary" />
            Custom Styling
          </div>
          <div className="flex items-center gap-2 bg-background/50 rounded-full px-4 py-2 backdrop-blur-sm border border-border/50">
            <QrCode className="w-4 h-4 text-primary" />
            Always Scannable
          </div>
          <div className="flex items-center gap-2 bg-background/50 rounded-full px-4 py-2 backdrop-blur-sm border border-border/50">
            <Download className="w-4 h-4 text-primary" />
            Multiple Formats
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
          <Button 
            onClick={scrollToGenerator}
            variant="gradient" 
            size="xl"
            className="min-w-48"
          >
            <QrCode className="w-5 h-5" />
            Start Creating
          </Button>
          <Button 
            onClick={goToExamples}
            variant="glass" 
            size="xl"
            className="min-w-48"
          >
            <Sparkles className="w-5 h-5" />
            View Examples
          </Button>
        </div>

        {/* Demo QR Code Preview */}
        <div className="pt-12">
          <div className="inline-block relative">
            <div className="bg-gradient-primary p-1 rounded-2xl">
              <div className="bg-background rounded-xl p-6">
                <div className="w-32 h-32 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center">
                  <QrCode className="w-16 h-16 text-primary-foreground" />
                </div>
              </div>
            </div>
            <div className="absolute -top-2 -right-2 bg-primary text-primary-foreground rounded-full p-2">
              <Sparkles className="w-4 h-4" />
            </div>
          </div>
          <p className="text-sm text-muted-foreground mt-4">
            Interactive QR generator below ↓
          </p>
        </div>
      </div>
    </section>
  );
}