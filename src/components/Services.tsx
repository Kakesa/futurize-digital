import { Code, MessageSquare, Wrench, GraduationCap } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

const services = [
  {
    icon: Code,
    title: "Développement de Logiciels Personnalisés",
    description: "Nous créons des solutions sur mesure adaptées aux besoins spécifiques de votre organisation, des applications web aux systèmes mobiles.",
    features: ["Applications Web", "Apps Mobiles", "APIs & Backends", "E-commerce"],
  },
  {
    icon: MessageSquare,
    title: "Consultation en Technologie",
    description: "Notre équipe d'experts vous accompagne dans le choix des meilleures technologies et stratégies digitales pour vos projets.",
    features: ["Audit Technique", "Architecture", "Stratégie Digitale", "Modernisation"],
  },
  {
    icon: Wrench,
    title: "Maintenance et Support",
    description: "Nous offrons un soutien continu pour garantir le bon fonctionnement et l'évolution de vos solutions logicielles.",
    features: ["Support 24/7", "Mises à jour", "Monitoring", "Optimisation"],
  },
  {
    icon: GraduationCap,
    title: "Formation et Ateliers",
    description: "Nous proposons des formations complètes sur l'utilisation de logiciels, de langages de programmation et les meilleures pratiques.",
    features: ["Bootcamps", "Workshops", "Mentorat", "Certifications"],
  },
];

const Services = () => {
  return (
    <section id="services" className="py-24 bg-secondary">
      <div className="container mx-auto px-4">
        <ScrollReveal direction="up">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-accent font-semibold text-sm uppercase tracking-wider">Ce que nous faisons</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">
              Nos Services
            </h2>
            <p className="text-muted-foreground">
              Des solutions complètes pour accompagner votre transformation digitale 
              et maximiser votre impact.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <ScrollReveal key={service.title} direction="up" delay={index * 100}>
              <div className="group bg-card rounded-2xl p-6 shadow-card hover:shadow-lg transition-all duration-300 hover:-translate-y-1 h-full">
                <div className="w-14 h-14 rounded-xl gradient-accent flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <service.icon className="h-7 w-7 text-accent-foreground" />
                </div>
                
                <h3 className="font-display text-lg font-bold text-foreground mb-3">
                  {service.title}
                </h3>
                
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                  {service.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {service.features.map((feature) => (
                    <span
                      key={feature}
                      className="text-xs px-3 py-1 rounded-full bg-secondary text-muted-foreground"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
