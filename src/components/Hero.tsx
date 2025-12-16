import { Button } from "@/components/ui/button";
import { ArrowRight, Code, Users, Lightbulb } from "lucide-react";
import heroImage from "@/assets/hero-image.jpg";

const Hero = () => {
  return (
    <section id="accueil" className="relative min-h-screen flex items-center pt-16 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Équipe Esengo au travail"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-primary/60" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/20 text-accent-foreground mb-6 animate-fade-in-up">
            <Lightbulb className="h-4 w-4" />
            <span className="text-sm font-medium">ONG pour le Développement Digital</span>
          </div>
          
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
            Transformons Ensemble le{" "}
            <span className="text-accent">Futur Digital</span>
          </h1>
          
          <p className="text-lg md:text-xl text-primary-foreground/90 mb-8 leading-relaxed animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            Esengo est une ONG dédiée à créer des solutions logicielles innovantes 
            pour les communautés africaines. Nous transformons les idées en réalité 
            technologique pour un impact durable.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-12 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
            <Button variant="accent" size="lg" className="group">
              Découvrez Nos Services
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button variant="hero" size="lg">
              En Savoir Plus
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
            <div className="text-center">
              <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-accent/20 mx-auto mb-2">
                <Code className="h-6 w-6 text-accent" />
              </div>
              <p className="text-2xl font-bold text-primary-foreground">50+</p>
              <p className="text-sm text-primary-foreground/70">Projets Réalisés</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-accent/20 mx-auto mb-2">
                <Users className="h-6 w-6 text-accent" />
              </div>
              <p className="text-2xl font-bold text-primary-foreground">1000+</p>
              <p className="text-sm text-primary-foreground/70">Personnes Formées</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-accent/20 mx-auto mb-2">
                <Lightbulb className="h-6 w-6 text-accent" />
              </div>
              <p className="text-2xl font-bold text-primary-foreground">5 ans</p>
              <p className="text-sm text-primary-foreground/70">D'Expérience</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
