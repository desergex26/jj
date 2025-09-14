import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useToast } from "@/hooks/use-toast";
import { 
  Zap, 
  Volume2, 
  Leaf, 
  Wrench, 
  Truck, 
  Settings, 
  Shield, 
  Monitor, 
  Award, 
  Phone,
  Mail,
  Clock,
  MapPin,
  CheckCircle
} from "lucide-react";

import heroGenerator from "@/assets/hero-generator.jpg";
import installation1 from "@/assets/installation-1.jpg";
import installation2 from "@/assets/installation-2.jpg";
import installation3 from "@/assets/installation-3.jpg";

const Index = () => {
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const { toast } = useToast();

  const handleQuoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Quote Request Submitted",
      description: "We'll get in touch within 15 minutes during business hours.",
    });
    setIsQuoteModalOpen(false);
  };

  const generators = [
    { model: "GM40-3/PSI 40kW", description: "Perfect for small commercial spaces", features: ["40kW Output", "Natural Gas", "EPA Compliant"], price: "$22,500" },
    { model: "GM60-3/PSI 60kW", description: "Ideal for medium-sized facilities", features: ["60kW Output", "Low Emissions", "Remote Monitoring"], price: "$22,000" },
    { model: "GM80-3/PSI 80kW", description: "Reliable power for growing businesses", features: ["80kW Output", "Advanced Controls", "Quick Start"], price: "$26,000" },
    { model: "GM/PSI 100kW", description: "Robust solution for larger operations", features: ["100kW Output", "Dual Fuel Option", "Weather Enclosure"], price: "$49,000" },
    { model: "GM/PSI 150kW", description: "Industrial-grade performance", features: ["150kW Output", "High Efficiency", "24/7 Operation"], price: "$55,000" },
    { model: "GM/PSI 250kW", description: "Maximum power for critical facilities", features: ["250kW Output", "Parallel Operation", "Premium Warranty"], price: "$75,000" },
  ];

  const benefits = [
    { icon: Zap, title: "Lower Fuel Costs", description: "Up to 60% less than diesel" },
    { icon: Volume2, title: "Quiet Operation", description: "Ideal for urban and residential areas" },
    { icon: Leaf, title: "Environmentally Friendly", description: "Compliance with EPA standards" },
    { icon: Wrench, title: "Minimal Maintenance", description: "Lower long-term service costs" },
    { icon: Truck, title: "Fast and Reliable Delivery", description: "Available nationwide" },
  ];

  const advantages = [
    { icon: Settings, title: "Turnkey Service", description: "Full installation and setup from experts" },
    { icon: Truck, title: "Fast Delivery Nationwide", description: "From warehouses across the U.S." },
    { icon: Wrench, title: "Maintenance Packages", description: "Affordable and easy-to-manage plans" },
    { icon: Monitor, title: "Remote Monitoring", description: "Stay in control of your backup power anywhere" },
    { icon: Shield, title: "Certified & Reliable", description: "Only UL listed, EPA-compliant generators" },
    { icon: Phone, title: "Dedicated Project Manager", description: "One point of contact for all your needs" },
  ];

  const QuoteForm = () => (
    <form onSubmit={handleQuoteSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="fullName">Full Name</Label>
          <Input id="fullName" placeholder="John Smith" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="company">Company Name</Label>
          <Input id="company" placeholder="Your Company" required />
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" placeholder="john@company.com" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="phone">Phone Number</Label>
          <Input id="phone" type="tel" placeholder="(555) 123-4567" required />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="facilityType">Facility Type</Label>
          <Select required>
            <SelectTrigger>
              <SelectValue placeholder="Select facility type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="warehouse">Warehouse</SelectItem>
              <SelectItem value="clinic">Clinic</SelectItem>
              <SelectItem value="restaurant">Restaurant</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="powerRequirements">Power Requirements</Label>
          <Select required>
            <SelectTrigger>
              <SelectValue placeholder="Select power range" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="40-60">40–60 kW</SelectItem>
              <SelectItem value="60-100">60–100 kW</SelectItem>
              <SelectItem value="100-150">100–150 kW</SelectItem>
              <SelectItem value="150-250">150–250 kW</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="specialRequests">Special Requests</Label>
        <Textarea id="specialRequests" placeholder="Any additional requirements or comments..." />
      </div>

      <Button type="submit" variant="quote" size="xl" className="w-full">
        Get My Quote
      </Button>
      <p className="text-sm text-muted-foreground text-center">
        We'll get in touch within 15 minutes during business hours.
      </p>
    </form>
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-hero overflow-hidden">
        <div className="absolute inset-0 bg-black/40" />
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroGenerator})` }}
        />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              Industrial Natural Gas Generators
              <span className="block text-accent"> 40–250 kW</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-4 leading-relaxed">
              Power Solutions for Your Business
            </p>
            <p className="text-lg md:text-xl text-white/80 mb-8 max-w-3xl mx-auto">
              Reliable, cost-effective, and eco-friendly backup power solutions. Available for fast delivery nationwide.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Dialog open={isQuoteModalOpen} onOpenChange={setIsQuoteModalOpen}>
                <DialogTrigger asChild>
                  <Button variant="hero" size="xl" className="text-lg">
                    Request a Quote
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle className="text-2xl">Request Your Free Quote</DialogTitle>
                  </DialogHeader>
                  <QuoteForm />
                </DialogContent>
              </Dialog>
              <Button variant="outline" size="xl" className="text-lg bg-white/10 border-white text-white hover:bg-white hover:text-primary">
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Why Natural Gas Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
              Why Choose Natural Gas for Your Power Needs?
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {benefits.map((benefit, index) => {
              const IconComponent = benefit.icon;
              return (
                <Card key={index} className="text-center shadow-card hover:shadow-industrial transition-all duration-300 border-border/20">
                  <CardContent className="pt-8 pb-6">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-primary rounded-full mb-6">
                      <IconComponent className="w-8 h-8 text-primary-foreground" />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground mb-3">{benefit.title}</h3>
                    <p className="text-muted-foreground">{benefit.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
          
          <div className="text-center">
            <Dialog open={isQuoteModalOpen} onOpenChange={setIsQuoteModalOpen}>
              <DialogTrigger asChild>
                <Button variant="quote" size="lg">
                  Request a Quote
                </Button>
              </DialogTrigger>
            </Dialog>
          </div>
        </div>
      </section>

      {/* Generators Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
              Our GM/PSI Generators — Power Options for Every Business
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Choose from a range of models designed to meet your energy needs, from small commercial spaces to large industrial facilities.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {generators.map((generator, index) => (
              <Card key={index} className="shadow-card hover:shadow-industrial transition-all duration-300 border-border/20">
                <CardHeader>
                  <CardTitle className="text-xl text-primary">{generator.model}</CardTitle>
                  <p className="text-muted-foreground">{generator.description}</p>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 mb-6">
                    {generator.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm">
                        <CheckCircle className="w-4 h-4 text-accent mr-2 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <div className="mb-4">
                    <span className="text-2xl font-bold text-foreground">From {generator.price}</span>
                  </div>
                  <Dialog open={isQuoteModalOpen} onOpenChange={setIsQuoteModalOpen}>
                    <DialogTrigger asChild>
                      <Button variant="industrial" className="w-full">
                        Request a Quote
                      </Button>
                    </DialogTrigger>
                  </Dialog>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="text-center">
            <p className="text-lg text-muted-foreground mb-6">
              Need help choosing the right model? Talk to an expert today.
            </p>
            <Button variant="outline" size="lg" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
              Get a Free Consultation
            </Button>
          </div>
        </div>
      </section>

      {/* Company Advantages Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
              Why Work With Us?
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {advantages.map((advantage, index) => {
              const IconComponent = advantage.icon;
              return (
                <div key={index} className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-accent rounded-full mb-6">
                    <IconComponent className="w-8 h-8 text-accent-foreground" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">{advantage.title}</h3>
                  <p className="text-muted-foreground">{advantage.description}</p>
                </div>
              );
            })}
          </div>
          
          <div className="text-center">
            <Dialog open={isQuoteModalOpen} onOpenChange={setIsQuoteModalOpen}>
              <DialogTrigger asChild>
                <Button variant="quote" size="lg">
                  Request a Quote
                </Button>
              </DialogTrigger>
            </Dialog>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
              Our Generators in Action
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            <div className="relative group overflow-hidden rounded-lg shadow-card">
              <img 
                src={installation1} 
                alt="150 kW at Phoenix Warehouse" 
                className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                <h3 className="text-white font-semibold text-lg">150 kW at Phoenix Warehouse</h3>
              </div>
            </div>
            
            <div className="relative group overflow-hidden rounded-lg shadow-card">
              <img 
                src={installation2} 
                alt="100 kW at Atlanta Medical Center" 
                className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                <h3 className="text-white font-semibold text-lg">100 kW at Atlanta Medical Center</h3>
              </div>
            </div>
            
            <div className="relative group overflow-hidden rounded-lg shadow-card">
              <img 
                src={installation3} 
                alt="80 kW at Dallas Restaurant" 
                className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                <h3 className="text-white font-semibold text-lg">80 kW at Dallas Restaurant</h3>
              </div>
            </div>
          </div>
          
          <div className="text-center">
            <Dialog open={isQuoteModalOpen} onOpenChange={setIsQuoteModalOpen}>
              <DialogTrigger asChild>
                <Button variant="quote" size="lg">
                  Request a Quote
                </Button>
              </DialogTrigger>
            </Dialog>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
              Frequently Asked Questions
            </h2>
          </div>
          
          <Accordion type="single" collapsible className="space-y-4">
            <AccordionItem value="delivery" className="border border-border/20 rounded-lg px-6">
              <AccordionTrigger className="text-left font-semibold">How long does delivery take?</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                We offer delivery within 3-5 business days from one of our U.S. warehouses.
              </AccordionContent>
            </AccordionItem>
            
            <AccordionItem value="installation" className="border border-border/20 rounded-lg px-6">
              <AccordionTrigger className="text-left font-semibold">Is installation included?</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                Installation is available and can be added to your quote. Our certified technicians ensure proper setup and testing.
              </AccordionContent>
            </AccordionItem>
            
            <AccordionItem value="financing" className="border border-border/20 rounded-lg px-6">
              <AccordionTrigger className="text-left font-semibold">Can I finance the generator?</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                Yes, we offer financing options for qualified businesses. Contact us to learn more about our flexible payment plans.
              </AccordionContent>
            </AccordionItem>
            
            <AccordionItem value="maintenance" className="border border-border/20 rounded-lg px-6">
              <AccordionTrigger className="text-left font-semibold">What maintenance is required?</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                Natural gas generators require minimal maintenance compared to diesel units. We offer comprehensive maintenance packages to keep your generator running at peak performance.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
          
          <div className="text-center mt-12">
            <Button variant="outline" size="lg" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
              Ask a Question
            </Button>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 bg-gradient-primary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-primary-foreground mb-6">
            Request Your Free, No-Obligation Quote
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-8 max-w-3xl mx-auto">
            Our team will provide you with a custom solution for your business. Complete the form below and get your personalized quote!
          </p>
          
          <Card className="max-w-2xl mx-auto shadow-industrial">
            <CardContent className="p-8">
              <QuoteForm />
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-secondary text-secondary-foreground py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-8">
            <div>
              <h3 className="text-xl font-bold mb-4">Contact Information</h3>
              <div className="space-y-3">
                <div className="flex items-center">
                  <Phone className="w-5 h-5 mr-3 text-accent" />
                  <span>(555) 123-4567</span>
                </div>
                <div className="flex items-center">
                  <Mail className="w-5 h-5 mr-3 text-accent" />
                  <span>info@generatorcompany.com</span>
                </div>
                <div className="flex items-center">
                  <MapPin className="w-5 h-5 mr-3 text-accent" />
                  <span>123 Industrial Blvd, Business City, ST 12345</span>
                </div>
                <div className="flex items-center">
                  <Clock className="w-5 h-5 mr-3 text-accent" />
                  <span>9:00 AM - 6:00 PM EST</span>
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="text-xl font-bold mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-accent transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-accent transition-colors">Terms & Conditions</a></li>
                <li><a href="#" className="hover:text-accent transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-accent transition-colors">FAQ</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-xl font-bold mb-4">Need a Quick Callback?</h3>
              <form className="space-y-4">
                <Input placeholder="Your Name" className="bg-background text-foreground" />
                <Input placeholder="Your Phone" className="bg-background text-foreground" />
                <Button variant="quote" className="w-full">
                  Request a Callback
                </Button>
              </form>
            </div>
          </div>
          
          <div className="border-t border-secondary-foreground/20 pt-8 text-center">
            <p>&copy; 2024 Generator Company. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;