import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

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
    <section id="inicio" className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-secondary to-background pt-20">
      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Logo */}
          <div className="mb-8 flex justify-center animate-fade-in">
            <img src="/logo.png" alt="PROAUTO ACESSÓRIOS" className="h-80 md:h-96 w-auto" />
          </div>

          {/* H1 - Company Name */}
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-primary via-primary to-accent bg-clip-text text-transparent animate-fade-in">
            PROAUTO ACESSÓRIOS
          </h1>

          {/* H2 - Company Description */}
          <h2 className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto animate-fade-in leading-relaxed">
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
              className="border-primary/60 text-primary hover:bg-primary/10 hover:border-primary"
            >
              Ver localização
            </Button>
          </div>

          {/* Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 animate-fade-in">
            <div className="bg-card/50 backdrop-blur-sm border border-border rounded-xl p-6 hover:border-primary/50 transition-all">
              <div className="text-3xl font-bold text-primary mb-2">2010</div>
              <div className="text-sm text-muted-foreground">Ano de fundação</div>
            </div>
            <div className="bg-card/50 backdrop-blur-sm border border-border rounded-xl p-6 hover:border-primary/50 transition-all">
              <div className="text-3xl font-bold text-primary mb-2">SUNTEK</div>
              <div className="text-sm text-muted-foreground">Autorizada oficial</div>
            </div>
            <div className="bg-card/50 backdrop-blur-sm border border-border rounded-xl p-6 hover:border-primary/50 transition-all">
              <div className="text-3xl font-bold text-primary mb-2">Qualidade</div>
              <div className="text-sm text-muted-foreground">Produtos e serviços</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
