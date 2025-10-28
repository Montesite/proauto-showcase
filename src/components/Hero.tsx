import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import heroBackground from "@/assets/hero-background.jpg";

const Hero = () => {
  const scrollToContact = () => {
    const element = document.getElementById("contato");
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center pt-20">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBackground})` }}
      />
      
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/70 to-black/80" />
      
      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/20 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Black Semi-transparent Box */}
          <div className="bg-black/5 backdrop-blur-md rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-12 border border-white/5">
            {/* Logo */}
            <div className="mb-6 sm:mb-8 flex justify-center animate-fade-in">
              <img src="/logo.png" alt="PROAUTO ACESSÓRIOS" className="h-48 sm:h-64 md:h-80 lg:h-96 w-auto" />
            </div>

            {/* H1 - Company Name */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-primary via-primary to-accent bg-clip-text text-transparent animate-fade-in">
              PROAUTO ACESSÓRIOS
            </h1>

            {/* H2 - Company Description */}
            <h2 className="text-base sm:text-lg md:text-xl lg:text-2xl text-white/90 mb-6 sm:mb-8 max-w-3xl mx-auto animate-fade-in leading-relaxed px-2">
              Empresa familiar desde 2010, especializada em acessórios automotivos de qualidade. Autorizada SUNTEK para películas automotivas premium.
            </h2>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in">
              <Button 
                asChild 
                size="lg" 
                className="bg-gradient-to-r from-primary to-primary hover:from-primary/90 hover:to-primary/90 text-primary-foreground shadow-lg hover:shadow-xl transition-all group"
              >
                <a href="https://wa.me/5517991628855" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                  Fale conosco
                  <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </a>
              </Button>
              <Button 
                onClick={scrollToContact}
                variant="outline" 
                size="lg"
                className="bg-white/10 border-white/60 text-white hover:bg-white hover:text-black hover:border-white"
              >
                Ver localização
              </Button>
            </div>

            {/* Info Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 mt-8 sm:mt-12 md:mt-16 animate-fade-in">
              <div className="bg-black/40 backdrop-blur-sm border border-white/20 rounded-xl p-4 sm:p-6 hover:border-primary/50 transition-all">
                <div className="text-2xl sm:text-3xl font-bold text-primary mb-2">2010</div>
                <div className="text-xs sm:text-sm text-white/80">Ano de fundação</div>
              </div>
              <div className="bg-black/40 backdrop-blur-sm border border-white/20 rounded-xl p-4 sm:p-6 hover:border-primary/50 transition-all">
                <div className="text-2xl sm:text-3xl font-bold text-primary mb-2">SUNTEK</div>
                <div className="text-xs sm:text-sm text-white/80">Autorizada oficial</div>
              </div>
              <div className="bg-black/40 backdrop-blur-sm border border-white/20 rounded-xl p-4 sm:p-6 hover:border-primary/50 transition-all sm:col-span-2 md:col-span-1">
                <div className="text-2xl sm:text-3xl font-bold text-primary mb-2">Qualidade</div>
                <div className="text-xs sm:text-sm text-white/80">Produtos e serviços</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
