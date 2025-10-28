import { Award, Users, CheckCircle2 } from "lucide-react";
import windowTinting from "@/assets/window-tinting.jpg";
import workshop from "@/assets/workshop.jpg";

const About = () => {
  return (
    <section id="sobre" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Sobre nós
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto px-4">
              Tradição familiar e excelência em acessórios automotivos
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 sm:gap-8 md:gap-12 items-center mb-12 sm:mb-16">
            <div className="space-y-4 sm:space-y-6">
              <div className="space-y-4">
                <h3 className="text-2xl font-semibold text-foreground">
                  História e valores
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Desde 2010, a PROAUTO ACESSÓRIOS é uma empresa familiar que preza pela qualidade dos produtos e serviços oferecidos. Nossa trajetória é marcada pelo compromisso com a satisfação dos clientes e pela busca constante por excelência.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Como autorizados da marca de películas SUNTEK, garantimos os melhores produtos e técnicas de aplicação do mercado, sempre com profissionalismo e dedicação.
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Qualidade garantida</h4>
                    <p className="text-sm text-muted-foreground">Produtos originais e serviços especializados</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Atendimento personalizado</h4>
                    <p className="text-sm text-muted-foreground">Equipe experiente e dedicada</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Variedade de serviços</h4>
                    <p className="text-sm text-muted-foreground">Soluções completas para seu veículo</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-border h-64 sm:h-80 md:h-96">
              <img 
                src={windowTinting} 
                alt="Aplicação profissional de película automotiva SUNTEK" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 sm:gap-8 md:gap-12 items-center">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-border h-64 sm:h-80 md:h-96 order-2 md:order-1">
              <img 
                src={workshop} 
                alt="Workshop PROAUTO ACESSÓRIOS" 
                className="w-full h-full object-cover"
              />
            </div>

            <div className="grid grid-cols-1 gap-6 order-1 md:order-2">
              <div className="bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20 rounded-xl p-8 hover:border-primary/40 transition-all">
                <Award className="h-12 w-12 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-2 text-foreground">Autorizada SUNTEK</h3>
                <p className="text-muted-foreground">
                  Aplicação profissional de películas automotivas premium com garantia de fábrica e qualidade incomparável.
                </p>
              </div>

              <div className="bg-gradient-to-br from-accent/10 to-accent/5 border border-accent/20 rounded-xl p-8 hover:border-accent/40 transition-all">
                <Users className="h-12 w-12 text-accent mb-4" />
                <h3 className="text-xl font-semibold mb-2 text-foreground">Empresa familiar</h3>
                <p className="text-muted-foreground">
                  Valores tradicionais de atendimento e compromisso com cada cliente, construindo relacionamentos duradouros.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
