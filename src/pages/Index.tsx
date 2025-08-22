import { HeroSection } from "@/components/hero-section";
import { QRGenerator } from "@/components/qr-generator";
import { useLocation } from "react-router-dom";

const Index = () => {
  const location = useLocation();
  const exampleToLoad = location.state?.loadExample;

  return (
    <div className="min-h-screen bg-background">
      <HeroSection />
      <section id="generator" className="py-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="text-gradient">Create Your QR Code</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Customize every aspect of your QR code - colors, shapes, patterns and more. 
              Your creativity, our technology.
            </p>
          </div>
          <QRGenerator exampleToLoad={exampleToLoad} />
        </div>
      </section>

      {/* Educational Section */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="text-gradient">Understanding QR Codes</span>
            </h2>
            <p className="text-lg text-muted-foreground">
              Everything you need to know about QR codes and how to use them effectively
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* What is QR Code */}
            <div className="bg-background rounded-xl p-6 shadow-sm border">
              <h3 className="text-xl font-semibold mb-4 flex items-center">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center mr-3">
                  <span className="text-primary font-bold">?</span>
                </div>
                What is a QR Code?
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                QR (Quick Response) codes are two-dimensional barcodes that can store various types of information like URLs, text, contact details, and more. Created in 1994 by Toyota subsidiary Denso Wave, they can hold up to 4,296 alphanumeric characters and are designed to be scanned quickly by smartphones and dedicated scanners.
              </p>
            </div>

            {/* How it Works */}
            <div className="bg-background rounded-xl p-6 shadow-sm border">
              <h3 className="text-xl font-semibold mb-4 flex items-center">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center mr-3">
                  <span className="text-primary font-bold">⚡</span>
                </div>
                How Does it Work?
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                QR codes use a pattern of black squares on a white background to encode data. The three large squares in the corners help scanners identify and orient the code. Error correction algorithms ensure the code remains readable even if partially damaged or obscured.
              </p>
            </div>
          </div>

          {/* Making QR Codes Scannable */}
          <div className="bg-background rounded-xl p-8 shadow-sm border mb-12">
            <h3 className="text-2xl font-semibold mb-6 text-center">
              Making Your QR Codes Scannable
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-12 h-12 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mx-auto mb-4">
                  <span className="text-green-600 text-xl">📱</span>
                </div>
                <h4 className="font-semibold mb-2">Size Matters</h4>
                <p className="text-sm text-muted-foreground">
                  Minimum 2cm x 2cm for print. For digital displays, ensure the code is large enough to scan from typical viewing distance.
                </p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center mx-auto mb-4">
                  <span className="text-blue-600 text-xl">🎨</span>
                </div>
                <h4 className="font-semibold mb-2">High Contrast</h4>
                <p className="text-sm text-muted-foreground">
                  Use dark patterns on light backgrounds. Avoid low contrast color combinations that make scanning difficult.
                </p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 rounded-full bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center mx-auto mb-4">
                  <span className="text-purple-600 text-xl">📍</span>
                </div>
                <h4 className="font-semibold mb-2">Clear Placement</h4>
                <p className="text-sm text-muted-foreground">
                  Place codes at eye level when possible. Avoid curved surfaces, reflective materials, and areas with poor lighting.
                </p>
              </div>
            </div>
          </div>

          {/* Life Hacks */}
          <div className="bg-background rounded-xl p-8 shadow-sm border">
            <h3 className="text-2xl font-semibold mb-6 text-center">
              QR Code Life Hacks
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 rounded-full bg-yellow-100 dark:bg-yellow-900/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-yellow-600 text-sm">💡</span>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">WiFi Sharing</h4>
                    <p className="text-sm text-muted-foreground">
                      Create WiFi QR codes for guests. They can connect instantly without typing passwords.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-green-600 text-sm">📞</span>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Contact Cards</h4>
                    <p className="text-sm text-muted-foreground">
                      Add vCard QR codes to business cards for instant contact saving.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-blue-600 text-sm">🏠</span>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Home Automation</h4>
                    <p className="text-sm text-muted-foreground">
                      Link to smart home controls, Spotify playlists, or specific app actions.
                    </p>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-red-600 text-sm">📱</span>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">App Downloads</h4>
                    <p className="text-sm text-muted-foreground">
                      Direct users to app stores or specific app pages for easy downloads.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 rounded-full bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-purple-600 text-sm">💰</span>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Payments</h4>
                    <p className="text-sm text-muted-foreground">
                      Enable quick payments with PayPal, Bitcoin, or other payment methods.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 rounded-full bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-orange-600 text-sm">📅</span>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Event Management</h4>
                    <p className="text-sm text-muted-foreground">
                      Create calendar events, meeting links, or event check-ins with QR codes.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
