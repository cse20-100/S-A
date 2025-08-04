import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Briefcase, FileCheck, Users, Home, Book, Scale, GraduationCap, Building, FileText } from "lucide-react";
import Footer from "@/components/layout/footer";
import Navbar from "@/components/layout/navbar";

export default function ServicesPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative py-16 md:py-24 bg-muted">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl">
            <h1 className="text-4xl md:text-5xl font-serif mb-6 text-primary">Our Services</h1>
            <p className="text-xl md:text-2xl mb-8 text-muted-foreground">
              Comprehensive legal solutions tailored to your specific needs
            </p>
          </div>
        </div>
      </section>
      
      {/* Services List */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="space-y-24">
            {services.map((service) => (
              <div id={service.id} key={service.id} className="scroll-mt-24">
                <div className="flex items-start mb-6">
                  <div className="bg-primary/10 w-12 h-12 rounded-full flex items-center justify-center mr-4">
                    <service.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h2 className="text-3xl font-serif text-primary">{service.title}</h2>
                </div>
                
                <div className="ml-16">
                  <p className="text-lg mb-8 text-muted-foreground max-w-3xl">
                    {service.description}
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {service.items.map((item, index) => (
                      <Card key={index} className="transition-all hover:shadow-md">
                        <CardHeader className="pb-2">
                          <CardTitle className="text-lg">{item.title}</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p className="text-sm text-muted-foreground">{item.description}</p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Additional Services */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-serif mb-12 text-center text-primary">Additional Specialized Services</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {additionalServices.map((service, index) => (
              <Card key={index} className="transition-all hover:shadow-lg hover:border-secondary">
                <CardHeader>
                  <div className="flex items-center mb-2">
                    <div className="bg-primary/10 w-10 h-10 rounded-full flex items-center justify-center mr-3">
                      <service.icon className="h-5 w-5 text-primary" />
                    </div>
                    <CardTitle className="text-xl">{service.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">{service.description}</p>
                  <ul className="space-y-2">
                    {service.items.map((item, idx) => (
                      <li key={idx} className="flex items-center">
                        <FileCheck className="h-4 w-4 mr-2 text-secondary" />
                        <span className="text-sm">{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
      
      {/* CTA */}
      <section className="py-16 md:py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-serif mb-6">Need Legal Assistance?</h2>
          <p className="text-lg max-w-2xl mx-auto mb-8 opacity-90">
            Contact us today to discuss how our team can help with your specific legal requirements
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

const services = [
  {
    id: "employment",
    title: "Employment & Labour Law",
    icon: Briefcase,
    description: "We provide comprehensive legal support across the employment and labour law spectrum, tailored to both employers and employees.",
    items: [
      {
        title: "Contract Drafting & Review",
        description: "Drafting and reviewing employment contracts, HR policies, and collective agreements."
      },
      {
        title: "Disciplinary Matters",
        description: "Facilitating disciplinary hearings and internal investigations."
      },
      {
        title: "Restructuring Support",
        description: "Advising on retrenchments, redundancies, and organisational restructuring."
      },
      {
        title: "Training",
        description: "Conducting tailored training for staff, management, and unions."
      },
      {
        title: "Dispute Resolution",
        description: "Representing clients in dispute resolution forums including High Court and Industrial Court."
      }
    ]
  },
  {
    id: "corporate",
    title: "Corporate & Commercial Law",
    icon: Building,
    description: "We assist businesses with formation, governance, and commercial relationships to ensure your company operates on solid legal foundations.",
    items: [
      {
        title: "Business Formation",
        description: "Business formation, restructuring, and governance."
      },
      {
        title: "Commercial Contracts",
        description: "Drafting and negotiating contracts and commercial agreements."
      },
      {
        title: "Mergers & Acquisitions",
        description: "Legal advisory and documentation for mergers, acquisitions, and joint ventures."
      },
      {
        title: "Compliance",
        description: "Regulatory compliance and corporate governance advisory."
      },
      {
        title: "Commercial Disputes",
        description: "Resolution of commercial disputes and business litigation."
      }
    ]
  },
  {
    id: "family",
    title: "Family Law",
    icon: Users,
    description: "We provide compassionate legal support for families navigating personal matters that require legal resolution or documentation.",
    items: [
      {
        title: "Divorce Proceedings",
        description: "Legal representation in divorce proceedings and separations."
      },
      {
        title: "Custody & Maintenance",
        description: "Negotiating and litigating child custody and maintenance matters."
      },
      {
        title: "Marital Property",
        description: "Division of marital property and estate planning for families."
      },
      {
        title: "Legal Agreements",
        description: "Drafting pre-nuptial and post-nuptial agreements."
      },
      {
        title: "Customary Law",
        description: "Navigation of customary and civil law intersections in family matters."
      }
    ]
  },
  {
    id: "litigation",
    title: "Litigation & Dispute Resolution",
    icon: Scale,
    description: "Our litigation team provides strategic representation in court proceedings and alternative dispute resolution methods.",
    items: [
      {
        title: "Civil Litigation",
        description: "Representation in civil, commercial, and labour litigation."
      },
      {
        title: "Urgent Applications",
        description: "Filing and opposing urgent court applications and interdicts."
      },
      {
        title: "Alternative Dispute Resolution",
        description: "Facilitating arbitration and mediation proceedings."
      },
      {
        title: "Court Representation",
        description: "Representation at the High Court, Industrial Court, Court of Appeal and other tribunals."
      },
      {
        title: "Settlement Negotiations",
        description: "Strategic settlement negotiations to resolve disputes efficiently."
      }
    ]
  },
  {
    id: "property",
    title: "Property & Conveyancing",
    icon: Home,
    description: "Our property law specialists handle all aspects of property transactions and disputes to protect your real estate investments.",
    items: [
      {
        title: "Property Transfers",
        description: "Property transfers and deeds registration for residential and commercial property."
      },
      {
        title: "Lease Agreements",
        description: "Drafting and reviewing lease agreements for residential and commercial properties."
      },
      {
        title: "Land Disputes",
        description: "Resolution of land disputes and boundary issues."
      },
      {
        title: "Conveyancing",
        description: "Conveyancing services for both private and commercial property."
      },
      {
        title: "Property Development",
        description: "Legal advisory for property development projects and subdivisions."
      }
    ]
  },
  {
    id: "notarial",
    title: "Notarial Services",
    icon: Book,
    description: "As a qualified Notary Public, we provide official certification and authentication of legal documents.",
    items: [
      {
        title: "Document Notarisation",
        description: "Notarisation of documents requiring official certification."
      },
      {
        title: "Ante-nuptial Contracts",
        description: "Drafting and notarizing ante-nuptial contracts."
      },
      {
        title: "Authentication",
        description: "Authentication and certification of documents for local and international use."
      },
      {
        title: "Legal Declarations",
        description: "Witnessing and notarising affidavits and legal declarations."
      },
      {
        title: "Commercial Agreements",
        description: "Notarising commercial agreements and partnership documents."
      }
    ]
  }
];

const additionalServices = [
  {
    title: "Trust Registration & Advisory",
    icon: GraduationCap,
    description: "We assist clients in the formation, registration, and administration of trusts in accordance with the Trust Property Control Act, 2022.",
    items: [
      "Structuring and drafting trust deeds tailored to the client's objectives",
      "Advising on the selection and appointment of trustees",
      "Preparing and submitting trust registration documents with the Master of the High Court",
      "Ensuring compliance with statutory requirements, including fiduciary duties and record-keeping",
      "Ongoing legal advisory on trust governance, amendments, and dissolution"
    ]
  },
  {
    title: "Legislative Advisory & Policy Support",
    icon: FileText,
    description: "We provide strategic legal insight and advisory services to clients navigating the development, interpretation, and implementation of legislation and policy frameworks.",
    items: [
      "Legal analysis of proposed or existing legislation, regulations, and policy instruments",
      "Advisory on legislative compliance and institutional obligations",
      "Supporting public consultations and stakeholder engagement processes",
      "Monitoring legal developments and providing regular updates to clients in regulated sectors"
    ]
  }
];