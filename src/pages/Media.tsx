import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calendar, FileText, Video, ArrowRight, ExternalLink } from "lucide-react";
import Footer from "@/components/layout/footer";
import Navbar from "@/components/layout/navbar";

export default function MediaPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative py-16 md:py-24 bg-muted">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl">
            <h1 className="text-4xl md:text-5xl font-serif mb-6 text-primary">Media & Resources</h1>
            <p className="text-xl md:text-2xl mb-8 text-muted-foreground">
              Stay informed with our latest news, publications, and events
            </p>
          </div>
        </div>
      </section>
      
      {/* Media Content */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <Tabs defaultValue="news" className="w-full">
            <div className="flex justify-center mb-8">
              <TabsList className="grid w-full max-w-md grid-cols-3">
                <TabsTrigger value="news">News</TabsTrigger>
                <TabsTrigger value="publications">Publications</TabsTrigger>
                <TabsTrigger value="events">Events</TabsTrigger>
              </TabsList>
            </div>
            
            <TabsContent value="news">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {news.map((item, index) => (
                  <Card key={index} className="overflow-hidden transition-all hover:shadow-md">
                    {item.image && (
                      <div className="h-48 overflow-hidden">
                        <div 
                          className="h-full w-full bg-muted" 
                          style={{ 
                            backgroundPosition: 'center',
                            backgroundSize: 'cover',
                            backgroundColor: '#f5f5f5' 
                          }}
                        >
                          {/* This would be a real image in production */}
                        </div>
                      </div>
                    )}
                    <CardHeader>
                      <div className="flex items-center text-sm text-muted-foreground mb-2">
                        <Calendar className="h-4 w-4 mr-1" />
                        <span>{item.date}</span>
                      </div>
                      <CardTitle className="text-lg">{item.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground line-clamp-3">{item.excerpt}</p>
                    </CardContent>
                    <CardFooter>
                      <Button variant="link" className="px-0 text-primary hover:text-secondary" asChild>
                        <Link to={item.link}>
                          Read More <ArrowRight className="h-4 w-4 ml-2" />
                        </Link>
                      </Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            </TabsContent>
            
            <TabsContent value="publications">
              <div className="space-y-8">
                {publications.map((item, index) => (
                  <Card key={index} className="overflow-hidden transition-all hover:shadow-md">
                    <div className="flex flex-col md:flex-row">
                      <div className="w-full md:w-1/4 bg-muted p-6 flex items-center justify-center">
                        <FileText className="h-12 w-12 text-primary/60" />
                      </div>
                      <div className="w-full md:w-3/4 p-6">
                        <div className="flex items-center text-sm text-muted-foreground mb-2">
                          <Calendar className="h-4 w-4 mr-1" />
                          <span>{item.date}</span>
                          <span className="mx-2">•</span>
                          <span>{item.type}</span>
                        </div>
                        <h3 className="text-xl font-medium mb-3">{item.title}</h3>
                        <p className="text-muted-foreground mb-4">{item.description}</p>
                        <Button variant="outline" className="flex items-center" asChild>
                          <a href={item.link} target="_blank" rel="noopener noreferrer">
                            Download PDF <ExternalLink className="h-4 w-4 ml-2" />
                          </a>
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </TabsContent>
            
            <TabsContent value="events">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {events.map((item, index) => (
                  <Card key={index} className="overflow-hidden transition-all hover:shadow-md">
                    <CardHeader>
                      <div className="flex items-start">
                        <div className="bg-primary text-primary-foreground h-16 w-16 rounded flex flex-col items-center justify-center mr-4">
                          <span className="text-xl font-bold">{item.day}</span>
                          <span className="text-xs uppercase">{item.month}</span>
                        </div>
                        <div>
                          <CardTitle className="text-lg">{item.title}</CardTitle>
                          <CardDescription className="text-sm">{item.location}</CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center text-sm text-muted-foreground mb-4">
                        <Calendar className="h-4 w-4 mr-1" />
                        <span>{item.time}</span>
                      </div>
                      <p className="text-muted-foreground">{item.description}</p>
                    </CardContent>
                    <CardFooter className="flex justify-between">
                      <Button variant="outline" asChild>
                        <Link to={item.link}>Learn More</Link>
                      </Button>
                      {item.registration && (
                        <Button asChild>
                          <a href={item.registration} target="_blank" rel="noopener noreferrer">Register</a>
                        </Button>
                      )}
                    </CardFooter>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>
      
      {/* Video Resources */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-serif mb-6 text-primary text-center">Video Resources</h2>
          <p className="text-center mb-12 max-w-3xl mx-auto text-muted-foreground">
            Watch our latest webinars, interviews, and legal education content
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {videos.map((video, index) => (
              <Card key={index} className="overflow-hidden transition-all hover:shadow-md">
                <div className="aspect-video bg-black relative flex items-center justify-center">
                  <div className="absolute inset-0 bg-primary/60 flex items-center justify-center">
                    <Video className="h-12 w-12 text-white opacity-80" />
                  </div>
                </div>
                <CardHeader>
                  <div className="flex items-center text-sm text-muted-foreground mb-2">
                    <Calendar className="h-4 w-4 mr-1" />
                    <span>{video.date}</span>
                    <span className="mx-2">•</span>
                    <span>{video.duration}</span>
                  </div>
                  <CardTitle className="text-lg">{video.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground line-clamp-2">{video.description}</p>
                </CardContent>
                <CardFooter>
                  <Button variant="outline" asChild className="w-full">
                    <a href={video.link} target="_blank" rel="noopener noreferrer">
                      Watch Video <ExternalLink className="h-4 w-4 ml-2" />
                    </a>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
          
          <div className="text-center mt-10">
            <Button variant="secondary" size="lg">View All Videos</Button>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
}

const news = [
  {
    title: "Somolekae & Associates Celebrates Second Anniversary",
    date: "August 12, 2024",
    excerpt: "This August marks two years since Somolekae & Associates opened its doors to provide tailored legal services to clients across Botswana. The firm has achieved significant growth and established itself as a leader in innovative legal solutions.",
    link: "/news/anniversary",
    image: true
  },
  {
    title: "New Trust Property Control Act: What You Need to Know",
    date: "July 15, 2024",
    excerpt: "Our legal team provides insights on the implications of the Trust Property Control Act, 2022 for individuals and organizations looking to establish and maintain trusts in Botswana.",
    link: "/news/trust-act",
    image: true
  },
  {
    title: "Shathani Somolekae Appointed to Labor Advisory Board",
    date: "June 28, 2024",
    excerpt: "Our founder, Attorney Shathani Somolekae, has been appointed as Deputy Chairperson of the Labour Advisory Board under the Employment Act [CAP 47:01]. This appointment reflects her expertise in employment and labor law.",
    link: "/news/appointment",
    image: true
  }
];

const publications = [
  {
    title: "Navigating Employment Law in Botswana: A Guide for Employers",
    date: "July 2024",
    type: "Legal Guide",
    description: "This comprehensive guide covers key areas of employment law in Botswana, including hiring practices, termination procedures, and dispute resolution mechanisms.",
    link: "/publications/employment-guide.pdf"
  },
  {
    title: "The Intersection of Customary and Civil Law in Family Disputes",
    date: "May 2024",
    type: "Research Paper",
    description: "An analysis of how customary and civil legal systems interact in contemporary family law matters in Botswana, with case studies and practical considerations.",
    link: "/publications/customary-civil-law.pdf"
  },
  {
    title: "Corporate Governance Best Practices for Botswana Businesses",
    date: "March 2024",
    type: "White Paper",
    description: "A detailed examination of corporate governance standards and best practices for businesses operating in Botswana's evolving regulatory landscape.",
    link: "/publications/corporate-governance.pdf"
  }
];

const events = [
  {
    title: "Legal Tech Innovation Workshop",
    day: "15",
    month: "Sep",
    location: "Avani Gaborone Resort & Casino, Botswana",
    time: "09:00 AM - 4:00 PM",
    description: "Join us for a full-day workshop exploring how technology is transforming legal practice in Africa, featuring demonstrations of cutting-edge legal tech solutions.",
    link: "/events/legal-tech",
    registration: "/register/legal-tech"
  },
  {
    title: "Employment Law Update: 2024 Changes",
    day: "22",
    month: "Aug",
    location: "Virtual Webinar",
    time: "2:00 PM - 3:30 PM",
    description: "A comprehensive overview of recent and upcoming changes to employment legislation in Botswana and their practical implications for employers and employees.",
    link: "/events/employment-law-update",
    registration: "/register/employment-update"
  },
  {
    title: "How to Survive Law School: Mentorship Session",
    day: "05",
    month: "Oct",
    location: "University of Botswana, Faculty of Law",
    time: "10:00 AM - 12:00 PM",
    description: "A special mentorship session for law students featuring Attorney Shathani Somolekae sharing practical advice on succeeding in legal studies and building a career.",
    link: "/events/law-school-mentorship",
    registration: "/register/mentorship"
  }
];

const videos = [
  {
    title: "Understanding the New Trust Property Control Act",
    date: "July 10, 2024",
    duration: "32 min",
    description: "Attorney Shathani Somolekae explains key provisions of the Trust Property Control Act, 2022 and its implications for trust formation and administration in Botswana.",
    link: "/videos/trust-act",
  },
  {
    title: "Employment Contract Essentials for Botswana Employers",
    date: "May 22, 2024",
    duration: "45 min",
    description: "A detailed webinar covering essential elements of employment contracts in Botswana, common pitfalls, and best practices for employers.",
    link: "/videos/employment-contracts",
  },
  {
    title: "Navigating Family Law Disputes: A Holistic Approach",
    date: "April 15, 2024",
    duration: "28 min",
    description: "An informative session on how to approach family law matters with sensitivity and practical legal strategies for optimal outcomes.",
    link: "/videos/family-law",
  }
];