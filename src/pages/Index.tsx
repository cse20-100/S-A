import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Building2, Users, Scale, Briefcase, Clock } from "lucide-react";
import Footer from "@/components/layout/footer";
import Navbar from "@/components/layout/navbar";

export default function IndexPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      {/* Hero Section */}
      <section className="hero-pattern relative flex items-center justify-center min-h-[80vh] px-4">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 to-primary/80"></div>
        <div className="container relative z-10 mx-auto text-center text-white">
          <p className="text-secondary mb-2 md:mb-4 font-medium">Next-Generation Law Firm | Founded August 2022</p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif mb-6">We Get Your Legal Affairs In Order</h1>
          <p className="text-lg md:text-xl max-w-3xl mx-auto mb-8 opacity-90">
            Delivering legal services with bold commitment to client-centricity. Customized solutions for your specific needs - no templates, no shortcuts.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-secondary hover:bg-secondary/90 text-primary">
              <Link to="/services">Our Services</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="bg-transparent border-white text-white hover:bg-white/10">
              <Link to="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </section>
      
      {/* Introduction */}
      <section className="py-16 md:py-24 bg-muted">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-serif mb-6 text-primary">Legal Excellence Through Innovation</h2>
            <p className="text-lg mb-8 text-muted-foreground">
              Founded by Attorney Shathani Somolekae, we blend legal precision with digital innovation to meet client needs promptly, flexibly, and efficiently. 
              Our collaborative network of local and international law firms gives us the edge to serve diverse clientele with agility and insight across Botswana and beyond.
            </p>
          </div>
        </div>
      </section>
      
      {/* Core Values */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-serif mb-4 text-center text-primary">Our Core Values</h2>
          <p className="text-lg mb-12 text-center text-muted-foreground max-w-3xl mx-auto">
            At the foundation of our practice lie principles that guide every interaction and solution we provide
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {coreValues.map((value) => (
              <Card key={value.title} className="transition-all hover:shadow-lg hover:border-secondary">
                <CardHeader className="space-y-1">
                  <div className="bg-primary/10 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                    <value.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{value.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
      
      {/* Services Preview */}
      <section className="py-16 md:py-24 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif mb-4 text-primary">Our Services</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Comprehensive legal solutions tailored to your specific needs
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="service-card bg-card">
                <div className="flex flex-col h-full">
                  <h3 className="text-xl font-medium mb-4 text-primary">{service.title}</h3>
                  <p className="text-muted-foreground mb-6 flex-grow">{service.description}</p>
                  <Button asChild variant="link" className="p-0 justify-start text-primary hover:text-secondary">
                    <Link to={`/services#${service.id}`}>Learn more</Link>
                  </Button>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Button asChild size="lg">
              <Link to="/services">View All Services</Link>
            </Button>
          </div>
        </div>
      </section>
      
      {/* Call to Action */}
      <section className="py-16 md:py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-serif mb-6">Ready to Get Your Legal Affairs in Order?</h2>
          <p className="text-lg md:text-xl max-w-2xl mx-auto mb-8 opacity-90">
            Contact us today for a consultation and experience our client-centered approach to legal services
          </p>
          <Button asChild size="lg" variant="secondary" className="text-primary">
            <Link to="/contact">Schedule a Consultation</Link>
          </Button>
        </div>
      </section>
      
      <Footer />
    </div>
  );
}

const coreValues = [
  {
    title: "Botho",
    icon: Users,
    description: "Embracing humaneness and Ubuntu philosophy in all our interactions and professional relationships."
  },
  {
    title: "Excellence",
    icon: CheckCircle,
    description: "Delivering the highest quality legal services with unwavering attention to detail and uncompromising standards."
  },
  {
    title: "Innovation",
    icon: Building2,
    description: "Pioneering modern approaches to traditional legal practice through technology and digital solutions."
  },
  {
    title: "Client-Centricity",
    icon: Briefcase,
    description: "Placing our clients' needs and objectives at the heart of everything we do with customized solutions."
  },
  {
    title: "Consistency",
    icon: Clock,
    description: "Maintaining reliable, professional standards across all our services and interactions with unwavering quality."
  }
];

const services = [
  {
    id: "employment",
    title: "Employment & Labour Law",
    description: "Comprehensive legal support for employers and employees, including contracts, disciplinary matters, and dispute resolution."
  },
  {
    id: "corporate",
    title: "Corporate & Commercial Law",
    description: "Business formation, restructuring, governance, commercial contracts, mergers, and acquisitions."
  },
  {
    id: "family",
    title: "Family Law",
    description: "Divorce, maintenance, custody matters, marital property and estate planning, customary and civil law intersections."
  },
  {
    id: "litigation",
    title: "Litigation & Dispute Resolution",
    description: "Civil, commercial, and labour litigation, urgent applications, arbitration and mediation."
  },
  {
    id: "property",
    title: "Property & Conveyancing",
    description: "Property transfers, deeds registration, lease agreements, land disputes, and commercial property conveyancing."
  },
  {
    id: "notarial",
    title: "Notarial Services",
    description: "Document notarisation, ante-nuptial contracts, authentication and certification of documents."
  }
];