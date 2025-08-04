import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Building2, Users, Clock, Briefcase, Award } from "lucide-react";
import Footer from "@/components/layout/footer";
import Navbar from "@/components/layout/navbar";

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative py-16 md:py-24 bg-muted">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl">
            <h1 className="text-4xl md:text-5xl font-serif mb-6 text-primary">About Somolekae & Associates</h1>
            <p className="text-xl md:text-2xl mb-8 text-muted-foreground">
              Founded in August 2022, we blend legal precision with digital innovation
            </p>
          </div>
        </div>
      </section>
      
      {/* Firm Introduction */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-serif mb-6 text-primary">Firm Introduction</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Founded in August 2022 by the astute and experienced Attorney Shathani Somolekae, Somolekae & Associates delivers legal services with a bold 
                  commitment to client-centricity. Our unique value lies in customising each legal solution to meet the specific needs of our clients—no templates, no shortcuts.
                </p>
                <p>
                  Somolekae & Associates is a next-generation law firm offering an assemblage of legal services across diverse sectors. We blend legal precision with 
                  digital innovation to meet client needs promptly, flexibly, and efficiently whether locally or across borders.
                </p>
                <p>
                  As a future-focused firm, we embrace technology to enhance accessibility and convenience in service delivery, aligning with the rapid shifts in both industry 
                  and society. Our strong collaborative network of local and international law firms and advocates gives us the edge to serve a broad and diverse clientele with 
                  agility and insight.
                </p>
              </div>
            </div>
            <div className="bg-muted rounded-lg p-8 border">
              <div className="space-y-8">
                <div>
                  <h3 className="font-serif text-2xl mb-3 text-primary">Vision</h3>
                  <p className="text-muted-foreground">
                    To deliver exceptional legal value by integrating deep client respect, unwavering values, and a commitment to growth in every legal service we provide.
                  </p>
                </div>
                <div>
                  <h3 className="font-serif text-2xl mb-3 text-primary">Mission</h3>
                  <p className="text-muted-foreground">
                    To offer reliable, cost effective and wholistic legal service and representation that is tailored to client's specific needs and requirements.
                  </p>
                </div>
                <div className="pt-2">
                  <p className="text-lg italic text-primary">
                    "We get your legal affairs in order" — This is not just a tagline; it's a promise.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Core Values */}
      <section id="values" className="py-16 md:py-20 bg-muted">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-serif mb-12 text-center text-primary">Our Core Values</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value) => (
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
      
      {/* Founder */}
      <section id="founder" className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-serif mb-6 text-center text-primary">Meet Our Founder</h2>
            <h3 className="text-xl text-center mb-12 font-medium">Shathani Somolekae | Attorney, Notary Public & Conveyancer</h3>
            
            <div className="space-y-6 text-muted-foreground">
              <p>
                Shathani Somolekae is a qualified attorney, notary public, and conveyancer admitted to practice in Botswana. 
                After obtaining her LLB from the University of Botswana in 2015, she began her career at one of the country's most 
                reputable law firms. There, she gained extensive experience across multiple areas of law working on high-stakes, 
                precedent-setting matters that continue to influence Botswana's jurisprudence.
              </p>
              <p>
                Now in the 3rd year of running Somolekae & Associates, Shathani has built a strong network of partnerships in both 
                the legal and business sectors, enabling her to serve her clients with agility and depth. A firm believer in balance, 
                she applies a holistic approach to legal practice ensuring her clients receive tailored, multifaceted solutions that 
                reflect the complexities of real life.
              </p>
              <p>
                Deeply passionate about mentorship and impact, she is the Founder of How to Survive Law School, a platform dedicated 
                to supporting law students through the challenges of legal education. She also serves as Chairperson of the Motheo 
                Lawyers Mentorship Trust, which mentors young lawyers and law students in ethics, leadership, career development, 
                and corporate social responsibility.
              </p>
            </div>
            
            <div className="mt-12 bg-muted rounded-lg p-8 border">
              <h3 className="text-xl font-medium mb-6 text-primary">Current Leadership Roles</h3>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <div className="mr-4 mt-1 bg-primary/10 rounded-full p-1">
                    <Award className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <span className="font-medium">Chairperson</span>
                    <p className="text-sm text-muted-foreground">
                      Mokaulengwe Benefit Scheme (Pty), a subsidiary of the National Amalgamated Local, Central and Government Parastatal Workers' Union
                    </p>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="mr-4 mt-1 bg-primary/10 rounded-full p-1">
                    <Award className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <span className="font-medium">Deputy Chairperson</span>
                    <p className="text-sm text-muted-foreground">
                      Labour Advisory Board (under the Employment Act [CAP 47:01])
                    </p>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="mr-4 mt-1 bg-primary/10 rounded-full p-1">
                    <Award className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <span className="font-medium">Deputy Chairperson</span>
                    <p className="text-sm text-muted-foreground">
                      Botswana Football Association Elections Appeal Committee
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      
      {/* CTA */}
      <section className="py-16 md:py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-serif mb-6">Ready to work with our team?</h2>
          <p className="text-lg md:text-xl max-w-2xl mx-auto mb-8 opacity-90">
            Contact us today to discuss how we can assist with your legal needs
          </p>
          <Button asChild size="lg" variant="secondary" className="text-primary">
            <Link to="/contact">Contact Us</Link>
          </Button>
        </div>
      </section>
      
      <Footer />
    </div>
  );
}

const values = [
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