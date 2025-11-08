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
  Bell,
  Shield,
  Zap,
  Trophy,
  Clock,
  MapPin,
  Camera,
  Music,
  Moon,
  Utensils
} from 'lucide-react';
import appFeatures from '@/assets/app-features.jpg';

const Features = () => {
  const mainFeatures = [
    {
      icon: <Activity className="w-8 h-8" />,
      title: "Activity Tracking",
      description: "Comprehensive monitoring of steps, distance, calories burned, and active minutes with real-time updates.",
      color: "text-primary",
      benefits: ["24/7 automatic tracking", "Multi-sport recognition", "Indoor/outdoor activities", "Custom workout logging"]
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Health Monitoring",
      description: "Advanced health metrics tracking including heart rate, sleep patterns, and stress levels.",
      color: "text-secondary",
      benefits: ["Heart rate zones", "Sleep quality analysis", "Stress level monitoring", "Recovery recommendations"]
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "Goal Setting & Achievement",
      description: "Set personalized fitness goals and track your progress with detailed analytics and milestone celebrations.",
      color: "text-accent",
      benefits: ["Smart goal suggestions", "Progress tracking", "Achievement badges", "Milestone celebrations"]
    }
  ];

  const additionalFeatures = [
    { icon: <BarChart3 className="w-6 h-6" />, title: "Advanced Analytics", description: "Detailed insights and trends" },
    { icon: <Users className="w-6 h-6" />, title: "Social Features", description: "Connect with fitness community" },
    { icon: <Smartphone className="w-6 h-6" />, title: "Wearable Integration", description: "Sync with popular devices" },
    { icon: <Bell className="w-6 h-6" />, title: "Smart Notifications", description: "Personalized reminders" },
    { icon: <Shield className="w-6 h-6" />, title: "Data Privacy", description: "Secure & encrypted data" },
    { icon: <Zap className="w-6 h-6" />, title: "Real-time Sync", description: "Instant data synchronization" },
    { icon: <Trophy className="w-6 h-6" />, title: "Challenges", description: "Weekly fitness challenges" },
    { icon: <Clock className="w-6 h-6" />, title: "Workout Timer", description: "Built-in interval timers" },
    { icon: <MapPin className="w-6 h-6" />, title: "GPS Tracking", description: "Route mapping & elevation" },
    { icon: <Camera className="w-6 h-6" />, title: "Progress Photos", description: "Visual transformation tracking" },
    { icon: <Music className="w-6 h-6" />, title: "Music Integration", description: "Spotify & Apple Music sync" },
    { icon: <Moon className="w-6 h-6" />, title: "Sleep Analysis", description: "Deep sleep insights" },
    { icon: <Utensils className="w-6 h-6" />, title: "Nutrition Tracking", description: "Meal logging & analysis" }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>FitTrack Features | Advanced Fitness Tracking Tools & Health Monitoring</title>
        <meta name="description" content="Discover FitTrack's powerful features: activity tracking, health monitoring, goal setting, advanced analytics, and wearable integration. Transform your fitness journey." />
        <meta name="keywords" content="fitness app features, workout tracking, health monitoring app, fitness goals, wearable integration, activity tracker" />
        <link rel="canonical" href="https://yourdomain.com/features" />
        
        <meta property="og:title" content="FitTrack Features | Advanced Fitness Tracking Tools" />
        <meta property="og:description" content="Explore comprehensive features for tracking workouts, monitoring health, and achieving fitness goals with FitTrack." />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://lovable.dev/opengraph-image-p98pqg.png" />
        <meta property="og:url" content="https://yourdomain.com/features" />
        
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@lovable_dev" />
        <meta name="twitter:title" content="FitTrack Features | Advanced Fitness Tracking Tools" />
        <meta name="twitter:description" content="Explore comprehensive features for tracking workouts, monitoring health, and achieving fitness goals." />
        <meta name="twitter:image" content="https://lovable.dev/opengraph-image-p98pqg.png" />
        
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            "name": "FitTrack",
            "description": "Advanced fitness tracking app with comprehensive features for health and workout monitoring.",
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
              "Goal Setting & Achievement",
              "Advanced Analytics",
              "Social Features",
              "Wearable Integration",
              "Smart Notifications",
              "Data Privacy",
              "Real-time Sync",
              "Challenges",
              "Workout Timer",
              "GPS Tracking",
              "Progress Photos",
              "Music Integration",
              "Sleep Analysis",
              "Nutrition Tracking"
            ],
            "url": "https://yourdomain.com/features",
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
              Comprehensive Features
            </Badge>
            <h1 className="hero-text max-w-4xl mx-auto">
              Everything You Need for Your Fitness Journey
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Discover powerful features designed to help you track, analyze, and improve your fitness 
              performance with cutting-edge technology and intuitive design.
            </p>
          </div>
        </div>
      </section>

      {/* Main Features */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="space-y-20">
            {mainFeatures.map((feature, index) => (
              <div 
                key={index} 
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center animate-fade-in ${
                  index % 2 === 1 ? 'lg:grid-cols-2' : ''
                }`}
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className={`space-y-8 ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <div className="space-y-4">
                    <div className={`${feature.color} mb-4`}>
                      {feature.icon}
                    </div>
                    <h2 className="text-3xl font-bold">{feature.title}</h2>
                    <p className="text-muted-foreground text-lg">{feature.description}</p>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {feature.benefits.map((benefit, benefitIndex) => (
                      <div key={benefitIndex} className="flex items-center space-x-2">
                        <div className={`w-2 h-2 rounded-full ${feature.color.replace('text-', 'bg-')}`}></div>
                        <span className="text-sm font-medium">{benefit}</span>
                      </div>
                    ))}
                  </div>

                  <Button className="gradient-primary hover:opacity-90 transition-all duration-300 shadow-primary">
                    Try This Feature
                  </Button>
                </div>

                <div className={`${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <Card className="fitness-card overflow-hidden">
                    <CardContent className="p-0">
                      <img 
                        src={appFeatures} 
                        alt={feature.title}
                        className="w-full h-64 object-cover"
                      />
                    </CardContent>
                  </Card>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Features Grid */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl md:text-4xl font-bold">
              Plus Many More <span className="text-primary">Powerful Features</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Explore our comprehensive suite of features designed to enhance every aspect 
              of your fitness and health journey.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {additionalFeatures.map((feature, index) => (
              <Card 
                key={index} 
                className="fitness-card group animate-fade-in"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <CardContent className="p-6">
                  <div className="text-primary mb-3 group-hover:scale-110 transition-transform duration-300">
                    {feature.icon}
                  </div>
                  <h3 className="font-semibold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm">{feature.description}</p>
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
                  Ready to Experience All Features?
                </h2>
                <p className="text-white/90 text-lg">
                  Download FitTrack today and unlock the full potential of your fitness journey 
                  with our comprehensive feature set.
                </p>
                <Button size="lg" className="bg-white text-primary hover:bg-white/90 shadow-card">
                  Download Free App
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Features;
