import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Helmet } from 'react-helmet-async';
import { 
  Activity, 
  Heart, 
  Target, 
  Users, 
  Smartphone, 
  BarChart3,
  Apple,
  PlayCircle,
  Star,
  Check,
  ArrowRight,
  Download
} from 'lucide-react';
import { Link } from 'react-router-dom';

// Import generated images
import heroPhoneMockup from '@/assets/hero-phone-mockup.jpg';
import fitnessTeam from '@/assets/fitness-team.jpg';
import appFeatures from '@/assets/app-features.jpg';
import testimonialRunner from '@/assets/testimonial-runner.jpg';

const Home = () => {
  const features = [
    {
      icon: <Activity className="w-8 h-8" />,
      title: "Activity Tracking",
      description: "Monitor steps, distance, calories burned, and active minutes throughout your day.",
      color: "text-primary"
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Health Monitoring",
      description: "Track heart rate, sleep patterns, and vital health metrics in real-time.",
      color: "text-secondary"
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "Goal Setting",
      description: "Set personalized fitness goals and track your progress with detailed analytics.",
      color: "text-accent"
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: "Progress Insights",
      description: "Get detailed reports and insights to understand your fitness journey.",
      color: "text-primary"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Social Features",
      description: "Connect with friends, share achievements, and stay motivated together.",
      color: "text-secondary"
    },
    {
      icon: <Smartphone className="w-8 h-8" />,
      title: "Wearable Integration",
      description: "Sync with popular fitness wearables and health devices seamlessly.",
      color: "text-accent"
    }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Marathon Runner",
      image: testimonialRunner,
      rating: 5,
      text: "FitTrack helped me prepare for my first marathon. The detailed analytics and goal tracking kept me motivated throughout my training."
    },
    {
      name: "Mike Chen",
      role: "Fitness Enthusiast",
      image: fitnessTeam,
      rating: 5,
      text: "Love the social features! Competing with friends makes working out so much more fun and engaging."
    },
    {
      name: "Emma Davis",
      role: "Yoga Instructor",
      image: testimonialRunner,
      rating: 5,
      text: "The app's comprehensive health monitoring helps me maintain balance in my fitness routine. Highly recommended!"
    }
  ];

  const pricingPlans = [
    {
      name: "Free",
      price: "$0",
      period: "forever",
      features: [
        "Basic activity tracking",
        "7-day data history",
        "Limited goal setting",
        "Community access"
      ],
      popular: false,
      buttonText: "Get Started",
      buttonVariant: "outline" as const
    },
    {
      name: "Pro",
      price: "$9.99",
      period: "per month",
      features: [
        "Advanced analytics",
        "Unlimited data history",
        "Custom workout plans",
        "Heart rate monitoring",
        "Premium support"
      ],
      popular: true,
      buttonText: "Start Free Trial",
      buttonVariant: "default" as const
    },
    {
      name: "Premium",
      price: "$19.99",
      period: "per month",
      features: [
        "Everything in Pro",
        "Personal trainer access",
        "Nutrition coaching",
        "Advanced health insights",
        "Priority support",
        "Family sharing (up to 6)"
      ],
      popular: false,
      buttonText: "Go Premium",
      buttonVariant: "outline" as const
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>FitTrack - Transform Your Fitness Journey | #1 Fitness Tracking App</title>
        <meta name="description" content="Track workouts, monitor health, and achieve fitness goals with FitTrack. Join 1M+ users with our comprehensive fitness tracking app. Download free today!" />
        <meta name="keywords" content="fitness tracker, workout app, health monitoring, activity tracking, fitness goals, mobile app" />
        <link rel="canonical" href="https://yourdomain.com/" />
        
        <meta property="og:title" content="FitTrack - Transform Your Fitness Journey" />
        <meta property="og:description" content="Track workouts, monitor health, and achieve fitness goals with our comprehensive fitness tracking app. Join 1M+ users today!" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://lovable.dev/opengraph-image-p98pqg.png" />
        <meta property="og:url" content="https://yourdomain.com/" />
        
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@lovable_dev" />
        <meta name="twitter:title" content="FitTrack - Transform Your Fitness Journey" />
        <meta name="twitter:description" content="Track workouts, monitor health, and achieve fitness goals with our comprehensive fitness tracking app." />
        <meta name="twitter:image" content="https://lovable.dev/opengraph-image-p98pqg.png" />
        
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            "name": "FitTrack",
            "description": "Comprehensive fitness tracking app for workouts, health monitoring, and goal achievement.",
            "applicationCategory": "HealthApplication",
            "operatingSystem": "iOS, Android",
            "offers": {
              "@type": "Offer",
              "price": "0",
              "priceCurrency": "USD"
            },
            "aggregateRating": {
              "@type": "AggregateRating",
              "ratingValue": "4.9",
              "reviewCount": "10000"
            },
            "featureList": [
              "Activity Tracking",
              "Health Monitoring",
              "Goal Setting",
              "Progress Insights",
              "Social Features",
              "Wearable Integration"
            ],
            "url": "https://yourdomain.com/",
            "image": "https://lovable.dev/opengraph-image-p98pqg.png"
          })}
        </script>
      </Helmet>
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-20 pb-16 px-4 bg-gradient-to-br from-primary/10 to-secondary/10">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-fade-in-up">
              <div className="space-y-4">
                <Badge className="gradient-primary text-primary-foreground">
                  #1 Fitness Tracking App
                </Badge>
                <h1 className="hero-text leading-tight">
                  Transform Your Fitness Journey
                </h1>
                <p className="text-xl text-muted-foreground max-w-lg">
                  Track your workouts, monitor your health, and achieve your fitness goals 
                  with our comprehensive mobile app designed for fitness enthusiasts.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="gradient-primary hover:opacity-90 transition-all duration-300 shadow-primary">
                  <Download className="w-5 h-5 mr-2" />
                  Download Free
                </Button>
                <Button size="lg" variant="outline" className="group">
                  <PlayCircle className="w-5 h-5 mr-2 group-hover:text-primary transition-colors" />
                  Watch Demo
                </Button>
              </div>

              <div className="flex items-center space-x-6 text-sm text-muted-foreground">
                <div className="flex items-center space-x-2">
                  <Apple className="w-5 h-5" />
                  <span>iOS & Android</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Star className="w-5 h-5 text-yellow-500" />
                  <span>4.9/5 Rating</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Users className="w-5 h-5" />
                  <span>1M+ Downloads</span>
                </div>
              </div>
            </div>

            <div className="relative animate-float">
              <img 
                src={heroPhoneMockup} 
                alt="FitTrack App Interface" 
                className="w-full max-w-md mx-auto drop-shadow-2xl"
              />
              <div className="absolute -top-4 -right-4 w-24 h-24 gradient-primary rounded-full opacity-20 animate-pulse-glow"></div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 gradient-secondary rounded-full opacity-20 animate-pulse-glow" style={{ animationDelay: '1s' }}></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-16 px-4 bg-gradient-to-b from-secondary/5 to-muted/30">
        <div className="container mx-auto">
          <div className="text-center space-y-4 mb-16">
            <Badge variant="outline" className="text-primary border-primary">Features</Badge>
            <h2 className="text-3xl md:text-4xl font-bold">
              Everything You Need to Stay <span className="text-primary">Fit</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our comprehensive fitness tracking app provides all the tools you need to monitor, 
              analyze, and improve your health and fitness journey.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="fitness-card group animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
                <CardContent className="p-6">
                  <div className={`${feature.color} mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    {feature.icon}
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/features">
              <Button variant="outline" className="group">
                View All Features
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-16 px-4 bg-gradient-to-r from-accent/5 to-background">
        <div className="container mx-auto">
          <div className="text-center space-y-4 mb-16">
            <Badge variant="outline" className="text-secondary border-secondary">Testimonials</Badge>
            <h2 className="text-3xl md:text-4xl font-bold">
              Loved by <span className="text-secondary">Fitness Enthusiasts</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Join thousands of users who have transformed their fitness journey with FitTrack.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="fitness-card animate-fade-in" style={{ animationDelay: `${index * 200}ms` }}>
                <CardContent className="p-6">
                  <div className="flex items-center space-x-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-500 fill-current" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-6">"{testimonial.text}"</p>
                  <div className="flex items-center space-x-3">
                    <img 
                      src={testimonial.image} 
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div>
                      <p className="font-semibold">{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/testimonials">
              <Button variant="outline" className="group">
                Read More Reviews
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-16 px-4 bg-gradient-to-b from-primary/5 to-muted/30">
        <div className="container mx-auto">
          <div className="text-center space-y-4 mb-16">
            <Badge variant="outline" className="text-accent border-accent">Pricing</Badge>
            <h2 className="text-3xl md:text-4xl font-bold">
              Choose Your <span className="text-accent">Plan</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Start your fitness journey today with our flexible pricing options. 
              Upgrade or cancel anytime.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricingPlans.map((plan, index) => (
              <Card 
                key={index} 
                className={`fitness-card relative animate-fade-in ${plan.popular ? 'ring-2 ring-primary shadow-primary' : ''}`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <Badge className="gradient-primary text-primary-foreground">
                      Most Popular
                    </Badge>
                  </div>
                )}
                <CardContent className="p-6">
                  <div className="text-center mb-6">
                    <h3 className="font-semibold text-xl mb-2">{plan.name}</h3>
                    <div className="mb-4">
                      <span className="text-3xl font-bold">{plan.price}</span>
                      <span className="text-muted-foreground text-sm">/{plan.period}</span>
                    </div>
                  </div>
                  
                  <div className="space-y-3 mb-6">
                    {plan.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center space-x-2">
                        <Check className="w-4 h-4 text-primary" />
                        <span className="text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <Button 
                    className={`w-full ${plan.popular ? 'gradient-primary hover:opacity-90 shadow-primary' : ''}`}
                    variant={plan.buttonVariant}
                  >
                    {plan.buttonText}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/pricing">
              <Button variant="outline" className="group">
                Compare All Plans
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-gradient-to-t from-primary/5 to-background">
        <div className="container mx-auto">
          <Card className="fitness-card text-center gradient-hero text-white">
            <CardContent className="p-12">
              <div className="space-y-6 max-w-2xl mx-auto animate-fade-in">
                <h2 className="text-3xl md:text-4xl font-bold">
                  Ready to Transform Your Fitness Journey?
                </h2>
                <p className="text-white/90 text-lg">
                  Join millions of users who have already started their transformation. 
                  Download FitTrack today and take the first step towards a healthier you.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button size="lg" className="bg-white text-primary hover:bg-white/90 shadow-card">
                    <Download className="w-5 h-5 mr-2" />
                    Download Free
                  </Button>
                  <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
                    Start Free Trial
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

export default Home;
