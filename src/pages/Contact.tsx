import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Mail, MapPin, Phone, Clock } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import Footer from "@/components/layout/footer";
import Navbar from "@/components/layout/navbar";

export default function ContactPage() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      toast({
        title: "Form submitted",
        description: "Thank you for contacting us. We will be in touch shortly.",
      });
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      });
      setIsSubmitting(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative py-16 md:py-24 bg-muted">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl">
            <h1 className="text-4xl md:text-5xl font-serif mb-6 text-primary">Contact Us</h1>
            <p className="text-xl md:text-2xl mb-8 text-muted-foreground">
              Get in touch with our legal team for consultation
            </p>
          </div>
        </div>
      </section>
      
      {/* Contact Information */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Contact Form */}
            <Card className="p-6">
              <h2 className="text-2xl font-serif mb-6 text-primary">Send us a message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Your Name*</Label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Full Name"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address*</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="email@example.com"
                      required
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+267 XXXXXXXX"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="subject">Subject*</Label>
                    <Input
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="How can we help you?"
                      required
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="message">Your Message*</Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Please describe your legal inquiry..."
                    rows={5}
                    required
                  />
                </div>
                
                <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
                  {isSubmitting ? "Sending..." : "Send Message"}
                </Button>
                <p className="text-xs text-muted-foreground text-center">
                  By submitting this form, you agree to our privacy policy and terms of service.
                </p>
              </form>
            </Card>
            
            {/* Contact Information */}
            <div className="space-y-8">
              <h2 className="text-2xl font-serif mb-6 text-primary">Contact Information</h2>
              
              <div className="space-y-6">
                <Card className="p-6 hover:border-secondary transition-colors">
                  <CardContent className="p-0 flex">
                    <div className="bg-primary/10 w-12 h-12 rounded-full flex items-center justify-center mr-4">
                      <MapPin className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-medium mb-1">Office Address</h3>
                      <p className="text-muted-foreground">
                        The Gaborone Chambers<br />
                        Plot 205, Independence Avenue<br />
                        Avlan Wired, Office 004<br />
                        Gaborone, Botswana
                      </p>
                    </div>
                  </CardContent>
                </Card>
                
                <Card className="p-6 hover:border-secondary transition-colors">
                  <CardContent className="p-0 flex">
                    <div className="bg-primary/10 w-12 h-12 rounded-full flex items-center justify-center mr-4">
                      <Phone className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-medium mb-1">Phone</h3>
                      <p className="text-muted-foreground mb-2">
                        <a href="tel:+26774908846" className="hover:text-primary transition-colors">+267 74 908 846</a>
                      </p>
                    </div>
                  </CardContent>
                </Card>
                
                <Card className="p-6 hover:border-secondary transition-colors">
                  <CardContent className="p-0 flex">
                    <div className="bg-primary/10 w-12 h-12 rounded-full flex items-center justify-center mr-4">
                      <Mail className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-medium mb-1">Email</h3>
                      <p className="text-muted-foreground mb-2">
                        <a href="mailto:info@somolekae.com" className="hover:text-primary transition-colors">info@somolekae.com</a>
                      </p>
                    </div>
                  </CardContent>
                </Card>
                
                <Card className="p-6 hover:border-secondary transition-colors">
                  <CardContent className="p-0 flex">
                    <div className="bg-primary/10 w-12 h-12 rounded-full flex items-center justify-center mr-4">
                      <Clock className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-medium mb-1">Business Hours</h3>
                      <p className="text-muted-foreground">
                        Monday - Friday: 8:00 AM - 5:00 PM<br />
                        Saturday: 9:00 AM - 1:00 PM<br />
                        Sunday: Closed
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Map Section */}
      <section className="py-8 bg-muted">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl font-serif mb-8 text-primary">Our Location</h2>
          <div className="rounded-lg overflow-hidden border border-border h-[400px] w-full bg-card">
            {/* Note: In a real implementation, this would be a Google Maps or similar map component */}
            <div className="h-full w-full flex items-center justify-center bg-muted/50 text-muted-foreground">
              <p>Map would be embedded here in a production environment</p>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
}