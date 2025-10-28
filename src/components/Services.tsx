import { Shield, Volume2, Zap, Lock, Radio, Lightbulb } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import carAccessories from "@/assets/car-accessories.jpg";

const Services = () => {
  const services = [
    {
      icon: Shield,
      title: "Películas SUNTEK",
      description: "Aplicação profissional de películas automotivas premium. Proteção solar, privacidade e estética para seu veículo.",
      gradient: "from-primary/10 to-primary/5",
      iconColor: "text-primary"
    },
    {
      icon: Lock,
      title: "Alarmes e travas",
      description: "Venda e instalação de alarmes e travas elétricas. Segurança e tranquilidade para você e seu automóvel.",
      gradient: "from-accent/10 to-accent/5",
      iconColor: "text-accent"
    },
    {
      icon: Zap,
      title: "Vidros elétricos",
      description: "Instalação e manutenção de vidros elétricos. Conforto e praticidade no dia a dia.",
      gradient: "from-primary/10 to-primary/5",
      iconColor: "text-primary"
    },
    {
      icon: Volume2,
      title: "Som automotivo",
      description: "Alto-falantes, amplificadores e sistemas completos. Transforme a experiência sonora do seu veículo.",
      gradient: "from-accent/10 to-accent/5",
      iconColor: "text-accent"
    },
    {
      icon: Radio,
      title: "Rádios e multimídias",
      description: "Instalação de centrais multimídia modernas com conectividade e recursos avançados.",
      gradient: "from-primary/10 to-primary/5",
      iconColor: "text-primary"
    },
    {
      icon: Lightbulb,
      title: "Iluminação automotiva",
      description: "Lâmpadas halógenas e LEDs. Mais segurança e estilo para seu carro.",
      gradient: "from-accent/10 to-accent/5",
      iconColor: "text-accent"
    }
  ];

  return (
    <section id="servicos" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Nossos serviços
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto px-4">
            Soluções completas em acessórios automotivos com qualidade e profissionalismo
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card 
                key={index} 
                className={`bg-gradient-to-br ${service.gradient} border-border hover:border-primary/40 transition-all hover:shadow-lg group`}
              >
                <CardHeader>
                  <div className={`w-14 h-14 rounded-xl bg-background flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon className={`h-7 w-7 ${service.iconColor}`} />
                  </div>
                  <CardTitle className="text-xl text-foreground">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-muted-foreground leading-relaxed">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Featured Image Section */}
        <div className="mt-12 sm:mt-16 max-w-5xl mx-auto">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-border">
            <img 
              src={carAccessories} 
              alt="Interior de carro com acessórios premium instalados" 
              className="w-full h-64 sm:h-80 md:h-[400px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent flex items-end">
              <div className="p-4 sm:p-6 md:p-8">
                <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-2">
                  Tecnologia e conforto para seu veículo
                </h3>
                <p className="text-white/90 text-sm sm:text-base md:text-lg">
                  Acessórios premium com instalação profissional
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 max-w-4xl mx-auto bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 border border-primary/20 rounded-2xl p-8 md:p-12">
          <div className="text-center">
            <h3 className="text-2xl md:text-3xl font-bold mb-4 text-foreground">
              Serviços elétricos e tapeçaria automotiva
            </h3>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Além dos nossos serviços principais, oferecemos soluções completas em elétrica automotiva e serviços de tapeçaria. Entre em contato para saber mais sobre como podemos ajudar.
            </p>
            <a 
              href="https://wa.me/5517991628855" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-semibold transition-colors"
            >
              Solicitar orçamento
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
