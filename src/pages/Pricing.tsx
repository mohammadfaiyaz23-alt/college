import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Helmet } from 'react-helmet-async';
import { Check, X, Star, Users, Crown, Shield } from 'lucide-react';

const Pricing = () => {
  const pricingPlans = [
    {
      name: "Free",
      price: "$0",
      period: "forever",
      description: "Perfect for getting started with basic fitness tracking",
      icon: <Users className="w-8 h-8" />,
      features: [
        { name: "Basic activity tracking", included: true },
        { name: "7-day data history", included: true },
        { name: "3 custom goals", included: true },
        { name: "Community access", included: true },
        { name: "Basic workout library", included: true },
        { name: "Advanced analytics", included: false },
        { name: "Heart rate monitoring", included: false },
        { name: "Sleep tracking", included: false },
        { name: "Nutrition tracking", included: false },
        { name: "Premium support", included: false },
        { name: "Wearable integration", included: false },
        { name: "Personal trainer access", included: false }
      ],
      popular: false,
      buttonText: "Get Started Free",
      buttonVariant: "outline" as const,
      color: "border-muted"
    },
    {
      name: "Pro",
      price: "$9.99",
      period: "per month",
      description: "Everything you need for serious fitness tracking and analysis",
      icon: <Star className="w-8 h-8" />,
      features: [
        { name: "Everything in Free", included: true },
        { name: "Unlimited data history", included: true },
        { name: "Advanced analytics & insights", included: true },
        { name: "Heart rate monitoring", included: true },
        { name: "Sleep tracking & analysis", included: true },
        { name: "Nutrition tracking", included: true },
        { name: "Wearable integration", included: true },
        { name: "Custom workout plans", included: true },
        { name: "Progress photo storage", included: true },
        { name: "Premium support", included: true },
        { name: "Personal trainer access", included: false },
        { name: "Family sharing", included: false }
      ],
      popular: true,
      buttonText: "Start 7-Day Free Trial",
      buttonVariant: "default" as const,
      color: "border-primary ring-2 ring-primary shadow-primary"
    },
    {
      name: "Premium",
      price: "$19.99",
      period: "per month",
      description: "The ultimate fitness experience with personal coaching",
      icon: <Crown className="w-8 h-8" />,
      features: [
        { name: "Everything in Pro", included: true },
        { name: "Personal trainer access", included: true },
        { name: "1-on-1 nutrition coaching", included: true },
        { name: "Advanced health insights", included: true },
        { name: "Meal planning & recipes", included: true },
        { name: "Priority support", included: true },
        { name: "Family sharing (up to 6)", included: true },
        { name: "Custom challenges", included: true },
        { name: "Video consultations", included: true },
        { name: "Supplement recommendations", included: true },
        { name: "Early access to features", included: true },
        { name: "White-glove onboarding", included: true }
      ],
      popular: false,
      buttonText: "Go Premium",
      buttonVariant: "outline" as const,
      color: "border-accent"
    }
  ];

  const faqs = [
    {
      question: "Can I switch plans anytime?",
      answer: "Yes! You can upgrade, downgrade, or cancel your subscription at any time. Changes take effect at the next billing cycle."
    },
    {
      question: "Is there a free trial?",
      answer: "Pro and Premium plans come with a 7-day free trial. You won't be charged until the trial ends, and you can cancel anytime."
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept all major credit cards, PayPal, Apple Pay, and Google Pay for your convenience."
    },
    {
      question: "Is my data secure?",
      answer: "Absolutely. We use enterprise-grade encryption and never share your personal data with third parties."
    },
    {
      question: "Can I use the app offline?",
      answer: "Yes! The app works offline and syncs your data once you're back online. Perfect for outdoor workouts."
    },
    {
      question: "Do you offer refunds?",
      answer: "We offer a 30-day money-back guarantee if you're not satisfied with your subscription."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>FitTrack Pricing | Free, Pro & Premium Fitness App Plans</title>
        <meta name="description" content="Choose from Free, Pro ($9.99/mo), or Premium ($19.99/mo) plans. Start with basic tracking or unlock advanced features, analytics, and personal coaching with FitTrack." />
        <meta name="keywords" content="fitness app pricing, workout app subscription, fitness tracker plans, premium fitness app, health monitoring subscription" />
        <link rel="canonical" href="https://yourdomain.com/pricing" />
        
        <meta property="og:title" content="FitTrack Pricing | Flexible Plans for Every Fitness Goal" />
        <meta property="og:description" content="Discover affordable pricing plans starting at $0. Free trial available for Pro and Premium. Cancel anytime." />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://lovable.dev/opengraph-image-p98pqg.png" />
        <meta property="og:url" content="https://yourdomain.com/pricing" />
        
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@lovable_dev" />
        <meta name="twitter:title" content="FitTrack Pricing | Flexible Plans for Every Fitness Goal" />
        <meta name="twitter:description" content="Discover affordable pricing plans starting at $0. Free trial available for Pro and Premium." />
        <meta name="twitter:image" content="https://lovable.dev/opengraph-image-p98pqg.png" />
        
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            "name": "FitTrack",
            "description": "Fitness tracking app with flexible pricing plans for all levels.",
            "applicationCategory": "HealthApplication",
            "operatingSystem": "iOS, Android",
            "aggregateRating": {
              "@type": "AggregateRating",
              "ratingValue": "4.9",
              "reviewCount": "10000"
            },
            "offers": [
              {
                "@type": "Offer",
                "name": "Free Plan",
                "price": "0",
                "priceCurrency": "USD",
                "description": "Basic fitness tracking features",
                "availability": "https://schema.org/InStock"
              },
              {
                "@type": "Offer",
                "name": "Pro Plan",
                "price": "9.99",
                "priceCurrency": "USD",
                "priceValidUntil": "2025-12-31",
                "description": "Advanced analytics and health monitoring",
                "availability": "https://schema.org/InStock"
              },
              {
                "@type": "Offer",
                "name": "Premium Plan",
                "price": "19.99",
                "priceCurrency": "USD",
                "priceValidUntil": "2025-12-31",
                "description": "Personal coaching and family sharing",
                "availability": "https://schema.org/InStock"
              }
            ],
            "url": "https://yourdomain.com/pricing",
            "image": "https://lovable.dev/opengraph-image-p98pqg.png"
          })}
        </script>
      </Helmet>
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-20 pb-16 px-4">
        <div className="container mx-auto text-center">
          <div className="space-y-6 animate-fade-in-up">
            <Badge className="gradient-primary text-primary-foreground">
              Simple Pricing
            </Badge>
            <h1 className="hero-text max-w-4xl mx-auto">
              Choose the Perfect Plan for Your Fitness Goals
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Start your fitness journey with our Free plan, or unlock advanced features 
              with Pro and Premium subscriptions. No hidden fees, cancel anytime.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {pricingPlans.map((plan, index) => (
              <Card 
                key={index} 
                className={`fitness-card relative animate-fade-in ${plan.color}`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <Badge className="gradient-primary text-primary-foreground">
                      Most Popular
                    </Badge>
                  </div>
                )}
                
                <CardContent className="p-8">
                  <div className="text-center mb-8">
                    <div className={`${plan.popular ? 'text-primary' : 'text-muted-foreground'} mb-4 flex justify-center`}>
                      {plan.icon}
                    </div>
                    <h3 className="font-bold text-2xl mb-2">{plan.name}</h3>
                    <div className="mb-4">
                      <span className="text-4xl font-bold">{plan.price}</span>
                      <span className="text-muted-foreground">/{plan.period}</span>
                    </div>
                    <p className="text-muted-foreground text-sm">{plan.description}</p>
                  </div>
                  
                  <div className="space-y-4 mb-8">
                    {plan.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center space-x-3">
                        {feature.included ? (
                          <Check className="w-5 h-5 text-primary flex-shrink-0" />
                        ) : (
                          <X className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                        )}
                        <span className={`text-sm ${feature.included ? 'text-foreground' : 'text-muted-foreground'}`}>
                          {feature.name}
                        </span>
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
        </div>
      </section>

      {/* Features Comparison */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl md:text-4xl font-bold">
              Why Choose <span className="text-primary">FitTrack?</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Join millions of users who trust FitTrack for their fitness journey
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="fitness-card text-center">
              <CardContent className="p-8">
                <Shield className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="font-semibold text-xl mb-2">Privacy First</h3>
                <p className="text-muted-foreground">
                  Your data is encrypted and never shared. Complete control over your privacy settings.
                </p>
              </CardContent>
            </Card>

            <Card className="fitness-card text-center">
              <CardContent className="p-8">
                <Users className="w-12 h-12 text-secondary mx-auto mb-4" />
                <h3 className="font-semibold text-xl mb-2">Community Driven</h3>
                <p className="text-muted-foreground">
                  Join a supportive community of fitness enthusiasts and share your journey.
                </p>
              </CardContent>
            </Card>

            <Card className="fitness-card text-center">
              <CardContent className="p-8">
                <Star className="w-12 h-12 text-accent mx-auto mb-4" />
                <h3 className="font-semibold text-xl mb-2">Award Winning</h3>
                <p className="text-muted-foreground">
                  Recognized as the #1 fitness app with 4.9/5 rating from over 1 million users.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl md:text-4xl font-bold">
              Frequently Asked <span className="text-primary">Questions</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Have questions? We have answers. Contact us if you need more help.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {faqs.map((faq, index) => (
              <Card key={index} className="fitness-card animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
                <CardContent className="p-6">
                  <h3 className="font-semibold text-lg mb-3">{faq.question}</h3>
                  <p className="text-muted-foreground">{faq.answer}</p>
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
                  Start Your Fitness Journey Today
                </h2>
                <p className="text-white/90 text-lg">
                  Join over 1 million users who have transformed their lives with FitTrack. 
                  Try Pro free for 7 days - no commitment required.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button size="lg" className="bg-white text-primary hover:bg-white/90 shadow-card">
                    Start Free Trial
                  </Button>
                  <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
                    Download Free App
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

export default Pricing;
