import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Helmet } from 'react-helmet-async';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  MessageCircle, 
  Send,
  Twitter,
  Facebook,
  Instagram,
  Youtube,
  Linkedin,
  HelpCircle,
  Download,
  Bug,
  Lightbulb
} from 'lucide-react';

const Contact = () => {
  const contactMethods = [
    {
      icon: <Mail className="w-6 h-6" />,
      title: "Email Support",
      description: "Get help from our support team",
      contact: "support@fittrack.com",
      response: "Within 24 hours",
      color: "text-primary"
    },
    {
      icon: <MessageCircle className="w-6 h-6" />,
      title: "Live Chat",
      description: "Chat with us in real-time",
      contact: "Available in app",
      response: "Instant response",
      color: "text-secondary"
    },
    {
      icon: <Phone className="w-6 h-6" />,
      title: "Phone Support",
      description: "Speak with our experts",
      contact: "+1 (555) 123-4567",
      response: "Mon-Fri 9AM-6PM PST",
      color: "text-accent"
    }
  ];

  const officesLocation = [
    {
      city: "San Francisco",
      address: "123 Fitness Street, CA 94105",
      phone: "+1 (555) 123-4567",
      email: "sf@fittrack.com"
    },
    {
      city: "Austin",
      address: "456 Health Avenue, TX 73301",
      phone: "+1 (555) 234-5678",
      email: "austin@fittrack.com"
    },
    {
      city: "New York",
      address: "789 Wellness Blvd, NY 10001",
      phone: "+1 (555) 345-6789",
      email: "ny@fittrack.com"
    }
  ];

  const supportCategories = [
    {
      icon: <HelpCircle className="w-8 h-8" />,
      title: "General Support",
      description: "Account, billing, and general questions"
    },
    {
      icon: <Download className="w-8 h-8" />,
      title: "Technical Issues",
      description: "App crashes, sync problems, login issues"
    },
    {
      icon: <Bug className="w-8 h-8" />,
      title: "Bug Reports",
      description: "Found a bug? Help us improve the app"
    },
    {
      icon: <Lightbulb className="w-8 h-8" />,
      title: "Feature Requests",
      description: "Suggest new features and improvements"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Contact FitTrack | Support, Help Center & Office Locations</title>
        <meta name="description" content="Get in touch with FitTrack support. Email support@fittrack.com, live chat in app, phone +1 (555) 123-4567. Offices in San Francisco, Austin, New York. We're here to help!" />
        <meta name="keywords" content="fitness app support, contact FitTrack, help center, technical support, customer service, fitness app help" />
        <link rel="canonical" href="https://yourdomain.com/contact" />
        
        <meta property="og:title" content="Contact FitTrack | Get Support for Your Fitness Journey" />
        <meta property="og:description" content="Reach out to our support team for help with FitTrack. Multiple contact options available including email, chat, and phone." />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://lovable.dev/opengraph-image-p98pqg.png" />
        <meta property="og:url" content="https://yourdomain.com/contact" />
        
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@lovable_dev" />
        <meta name="twitter:title" content="Contact FitTrack | Get Support for Your Fitness Journey" />
        <meta name="twitter:description" content="Reach out to our support team for help with FitTrack. Multiple contact options available." />
        <meta name="twitter:image" content="https://lovable.dev/opengraph-image-p98pqg.png" />
        
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            "name": "FitTrack",
            "url": "https://yourdomain.com",
            "logo": "https://lovable.dev/opengraph-image-p98pqg.png",
            "contactPoint": [
              {
                "@type": "ContactPoint",
                "telephone": "+1-555-123-4567",
                "contactType": "customer service",
                "availableLanguage": ["English"],
                "areaServed": "US"
              },
              {
                "@type": "ContactPoint",
                "email": "support@fittrack.com",
                "contactType": "customer service"
              }
            ],
            "address": [
              {
                "@type": "PostalAddress",
                "streetAddress": "123 Fitness Street",
                "addressLocality": "San Francisco",
                "addressRegion": "CA",
                "postalCode": "94105",
                "addressCountry": "US"
              },
              {
                "@type": "PostalAddress",
                "streetAddress": "456 Health Avenue",
                "addressLocality": "Austin",
                "addressRegion": "TX",
                "postalCode": "73301",
                "addressCountry": "US"
              },
              {
                "@type": "PostalAddress",
                "streetAddress": "789 Wellness Blvd",
                "addressLocality": "New York",
                "addressRegion": "NY",
                "postalCode": "10001",
                "addressCountry": "US"
              }
            ],
            "sameAs": [
              "https://twitter.com/lovable_dev",
              "https://facebook.com/lovable_dev",
              "https://instagram.com/lovable_dev"
            ]
          })}
        </script>
      </Helmet>
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-20 pb-16 px-4">
        <div className="container mx-auto text-center">
          <div className="space-y-6 animate-fade-in-up">
            <Badge className="gradient-primary text-primary-foreground">
              Get in Touch
            </Badge>
            <h1 className="hero-text max-w-4xl mx-auto">
              We're Here to Help
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Have questions about FitTrack? Need technical support? Want to share feedback? 
              Our dedicated team is ready to assist you on your fitness journey.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {contactMethods.map((method, index) => (
              <Card 
                key={index} 
                className="fitness-card group animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-6 text-center">
                  <div className={`${method.color} mb-4 group-hover:scale-110 transition-transform duration-300 flex justify-center`}>
                    {method.icon}
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{method.title}</h3>
                  <p className="text-muted-foreground text-sm mb-3">{method.description}</p>
                  <p className="font-medium">{method.contact}</p>
                  <p className="text-sm text-muted-foreground">{method.response}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="animate-fade-in">
              <Card className="fitness-card">
                <CardContent className="p-8">
                  <h2 className="text-2xl font-bold mb-6">Send us a Message</h2>
                  
                  <form className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="firstName">First Name</Label>
                        <Input id="firstName" placeholder="John" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName">Last Name</Label>
                        <Input id="lastName" placeholder="Doe" />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" type="email" placeholder="john@example.com" />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="subject">Subject</Label>
                      <Input id="subject" placeholder="How can we help you?" />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="message">Message</Label>
                      <Textarea 
                        id="message" 
                        placeholder="Tell us more about your question or feedback..."
                        className="min-h-[120px]"
                      />
                    </div>
                    
                    <Button className="w-full gradient-primary hover:opacity-90 transition-all duration-300 shadow-primary">
                      <Send className="w-4 h-4 mr-2" />
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Additional Info */}
            <div className="space-y-8 animate-fade-in" style={{ animationDelay: '200ms' }}>
              {/* Support Categories */}
              <Card className="fitness-card">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-4">What can we help you with?</h3>
                  <div className="space-y-4">
                    {supportCategories.map((category, index) => (
                      <div key={index} className="flex items-start space-x-3">
                        <div className="text-primary mt-1">
                          {category.icon}
                        </div>
                        <div>
                          <h4 className="font-medium">{category.title}</h4>
                          <p className="text-muted-foreground text-sm">{category.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Business Hours */}
              <Card className="fitness-card">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <Clock className="w-6 h-6 text-primary" />
                    <h3 className="text-xl font-bold">Business Hours</h3>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Monday - Friday</span>
                      <span>9:00 AM - 6:00 PM PST</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Saturday</span>
                      <span>10:00 AM - 4:00 PM PST</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Sunday</span>
                      <span>Closed</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Social Media */}
              <Card className="fitness-card">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-4">Follow Us</h3>
                  <div className="flex space-x-4">
                    <Button size="sm" variant="outline" className="w-10 h-10 p-0">
                      <Twitter className="w-4 h-4" />
                    </Button>
                    <Button size="sm" variant="outline" className="w-10 h-10 p-0">
                      <Facebook className="w-4 h-4" />
                    </Button>
                    <Button size="sm" variant="outline" className="w-10 h-10 p-0">
                      <Instagram className="w-4 h-4" />
                    </Button>
                    <Button size="sm" variant="outline" className="w-10 h-10 p-0">
                      <Youtube className="w-4 h-4" />
                    </Button>
                    <Button size="sm" variant="outline" className="w-10 h-10 p-0">
                      <Linkedin className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Office Locations */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl md:text-4xl font-bold">
              Our <span className="text-primary">Locations</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Visit us at one of our offices or reach out to your nearest location
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {officesLocation.map((office, index) => (
              <Card 
                key={index} 
                className="fitness-card animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-6">
                  <div className="flex items-center space-x-2 mb-4">
                    <MapPin className="w-5 h-5 text-primary" />
                    <h3 className="font-bold text-lg">{office.city}</h3>
                  </div>
                  
                  <div className="space-y-3 text-sm">
                    <p className="text-muted-foreground">{office.address}</p>
                    <div className="flex items-center space-x-2">
                      <Phone className="w-4 h-4 text-muted-foreground" />
                      <span>{office.phone}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Mail className="w-4 h-4 text-muted-foreground" />
                      <span>{office.email}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <Card className="fitness-card text-center gradient-hero text-white">
            <CardContent className="p-12">
              <div className="space-y-6 max-w-2xl mx-auto animate-fade-in">
                <h2 className="text-3xl md:text-4xl font-bold">
                  Still Have Questions?
                </h2>
                <p className="text-white/90 text-lg">
                  Check out our comprehensive help center or download the app to explore 
                  FitTrack's features with our interactive tutorials.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button size="lg" className="bg-white text-primary hover:bg-white/90 shadow-card">
                    Visit Help Center
                  </Button>
                  <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
                    Download App
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
