import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Helmet } from 'react-helmet-async';
import { Star, Quote, Play, Download } from 'lucide-react';
import testimonialRunner from '@/assets/testimonial-runner.jpg';
import fitnessTeam from '@/assets/fitness-team.jpg';

const Testimonials = () => {
  const featuredTestimonials = [
    {
      name: "Sarah Johnson",
      role: "Marathon Runner",
      location: "San Francisco, CA",
      image: testimonialRunner,
      rating: 5,
      text: "FitTrack completely transformed my training approach. The detailed analytics helped me identify my weaknesses and improve my marathon time by 15 minutes. The heart rate monitoring and recovery insights are game-changers!",
      achievement: "Improved marathon time by 15 minutes",
      timeUsing: "18 months"
    },
    {
      name: "Mike Chen",
      role: "Personal Trainer",
      location: "Austin, TX",
      image: fitnessTeam,
      rating: 5,
      text: "As a personal trainer, I recommend FitTrack to all my clients. The social features keep them motivated, and the comprehensive tracking helps me design better programs. It's like having a fitness lab in your pocket.",
      achievement: "Helped 50+ clients reach their goals",
      timeUsing: "2 years"
    },
    {
      name: "Emma Davis",
      role: "Yoga Instructor & Wellness Coach",
      location: "Boulder, CO",
      image: testimonialRunner,
      rating: 5,
      text: "The holistic approach to health tracking is what sets FitTrack apart. Sleep tracking, stress monitoring, and nutrition insights help me maintain perfect balance. My students love the mindfulness features too.",
      achievement: "Achieved optimal work-life balance",
      timeUsing: "14 months"
    }
  ];

  const quickTestimonials = [
    {
      name: "David Kim",
      role: "Software Engineer",
      rating: 5,
      text: "Love the data visualizations and export features. Finally, a fitness app made for data nerds!"
    },
    {
      name: "Lisa Rodriguez",
      role: "Busy Mom",
      rating: 5,
      text: "Quick workouts and family challenges keep our whole household active. Game-changer!"
    },
    {
      name: "James Wilson",
      role: "Retired Athlete",
      rating: 5,
      text: "Helps me stay competitive even in retirement. The community features are fantastic."
    },
    {
      name: "Priya Patel",
      role: "Medical Student",
      rating: 5,
      text: "Evidence-based insights and health metrics help me maintain wellness during stressful studies."
    },
    {
      name: "Tom Anderson",
      role: "CrossFit Coach",
      rating: 5,
      text: "The workout tracking and performance analytics are incredibly detailed. Perfect for serious athletes."
    },
    {
      name: "Maria Gonzalez",
      role: "Dance Instructor",
      rating: 5,
      text: "Activity recognition works perfectly for dance classes. Love the music integration features!"
    }
  ];

  const stats = [
    { number: "1M+", label: "Happy Users" },
    { number: "4.9/5", label: "App Store Rating" },
    { number: "98%", label: "User Retention" },
    { number: "50M+", label: "Workouts Tracked" }
  ];

  const successStories = [
    {
      title: "Lost 50 lbs in 8 months",
      description: "Jennifer used FitTrack's comprehensive tracking to lose weight and maintain a healthy lifestyle.",
      results: ["Lost 50 pounds", "Improved cardio by 40%", "Built sustainable habits"]
    },
    {
      title: "Completed first triathlon",
      description: "Mark trained for his first triathlon using FitTrack's multi-sport tracking features.",
      results: ["Finished Ironman 70.3", "Improved swim technique", "Optimized training schedule"]
    },
    {
      title: "Overcame fitness plateau",
      description: "Rachel broke through her fitness plateau with FitTrack's advanced analytics and coaching.",
      results: ["Increased strength 30%", "Better sleep quality", "Reduced stress levels"]
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>FitTrack Testimonials | Real User Reviews & Success Stories</title>
        <meta name="description" content="Read real user testimonials about FitTrack. Discover how our fitness tracking app helped marathon runners, trainers, and wellness coaches achieve their goals with 4.9/5 ratings from 1M+ users." />
        <meta name="keywords" content="fitness app reviews, workout app testimonials, user success stories, health tracking reviews, fitness transformation stories" />
        <link rel="canonical" href="https://yourdomain.com/testimonials" />
        
        <meta property="og:title" content="FitTrack Testimonials | Real Results from Real Users" />
        <meta property="og:description" content="See how FitTrack transformed lives with detailed analytics, health monitoring, and community support. 4.9/5 from 1M+ users." />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://lovable.dev/opengraph-image-p98pqg.png" />
        <meta property="og:url" content="https://yourdomain.com/testimonials" />
        
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@lovable_dev" />
        <meta name="twitter:title" content="FitTrack Testimonials | Real Results from Real Users" />
        <meta name="twitter:description" content="See how FitTrack transformed lives with detailed analytics, health monitoring, and community support." />
        <meta name="twitter:image" content="https://lovable.dev/opengraph-image-p98pqg.png" />
        
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            "name": "FitTrack",
            "description": "Fitness tracking app loved by users worldwide for transformations and results.",
            "applicationCategory": "HealthApplication",
            "operatingSystem": "iOS, Android",
            "aggregateRating": {
              "@type": "AggregateRating",
              "ratingValue": "4.9",
              "reviewCount": "10000"
            },
            "review": [
              {
                "@type": "Review",
                "author": {
                  "@type": "Person",
                  "name": "Sarah Johnson"
                },
                "reviewRating": {
                  "@type": "Rating",
                  "ratingValue": "5"
                },
                "reviewBody": "FitTrack completely transformed my training approach. The detailed analytics helped me identify my weaknesses and improve my marathon time by 15 minutes."
              },
              {
                "@type": "Review",
                "author": {
                  "@type": "Person",
                  "name": "Mike Chen"
                },
                "reviewRating": {
                  "@type": "Rating",
                  "ratingValue": "5"
                },
                "reviewBody": "As a personal trainer, I recommend FitTrack to all my clients. The social features keep them motivated, and the comprehensive tracking helps me design better programs."
              },
              {
                "@type": "Review",
                "author": {
                  "@type": "Person",
                  "name": "Emma Davis"
                },
                "reviewRating": {
                  "@type": "Rating",
                  "ratingValue": "5"
                },
                "reviewBody": "The holistic approach to health tracking is what sets FitTrack apart. Sleep tracking, stress monitoring, and nutrition insights help me maintain perfect balance."
              }
            ],
            "url": "https://yourdomain.com/testimonials",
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
              User Stories
            </Badge>
            <h1 className="hero-text max-w-4xl mx-auto">
              Real People, Real Results
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Discover how FitTrack has transformed the lives of millions of users worldwide. 
              From beginners to professional athletes, everyone finds success with FitTrack.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16">
            {stats.map((stat, index) => (
              <div key={index} className="text-center animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">{stat.number}</div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Testimonials */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl md:text-4xl font-bold">
              Featured <span className="text-primary">Success Stories</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              In-depth stories from users who have achieved remarkable transformations with FitTrack
            </p>
          </div>

          <div className="space-y-12">
            {featuredTestimonials.map((testimonial, index) => (
              <Card 
                key={index} 
                className={`fitness-card animate-fade-in ${index % 2 === 1 ? 'bg-muted/30' : ''}`}
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <CardContent className="p-8">
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
                    <div className="text-center lg:text-left">
                      <img 
                        src={testimonial.image} 
                        alt={testimonial.name}
                        className="w-32 h-32 rounded-full object-cover mx-auto lg:mx-0 mb-4"
                      />
                      <h3 className="font-bold text-xl mb-1">{testimonial.name}</h3>
                      <p className="text-primary font-medium mb-1">{testimonial.role}</p>
                      <p className="text-muted-foreground text-sm mb-4">{testimonial.location}</p>
                      
                      <div className="flex items-center justify-center lg:justify-start space-x-1 mb-4">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 text-yellow-500 fill-current" />
                        ))}
                      </div>

                      <div className="space-y-2 text-sm">
                        <div className="flex items-center justify-center lg:justify-start space-x-2">
                          <Badge variant="outline" className="text-primary border-primary">
                            {testimonial.achievement}
                          </Badge>
                        </div>
                        <p className="text-muted-foreground">Using FitTrack for {testimonial.timeUsing}</p>
                      </div>
                    </div>

                    <div className="lg:col-span-2">
                      <div className="relative">
                        <Quote className="w-8 h-8 text-primary/20 absolute -top-2 -left-2" />
                        <blockquote className="text-lg leading-relaxed pl-6">
                          {testimonial.text}
                        </blockquote>
                      </div>
                      
                      <div className="mt-6 pt-6 border-t border-border">
                        <Button variant="outline" className="group">
                          <Play className="w-4 h-4 mr-2 group-hover:text-primary" />
                          Watch Video Story
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Testimonials Grid */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl md:text-4xl font-bold">
              What Our <span className="text-secondary">Community Says</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Quick thoughts from our amazing community of fitness enthusiasts
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {quickTestimonials.map((testimonial, index) => (
              <Card 
                key={index} 
                className="fitness-card animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-6">
                  <div className="flex items-center space-x-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-500 fill-current" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-4">"{testimonial.text}"</p>
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl md:text-4xl font-bold">
              Transformation <span className="text-accent">Success Stories</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Amazing transformations achieved with FitTrack's comprehensive tracking and guidance
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {successStories.map((story, index) => (
              <Card 
                key={index} 
                className="fitness-card animate-fade-in"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <CardContent className="p-6">
                  <h3 className="font-bold text-xl mb-3 text-primary">{story.title}</h3>
                  <p className="text-muted-foreground mb-6">{story.description}</p>
                  
                  <div className="space-y-2">
                    <h4 className="font-semibold text-sm">Key Results:</h4>
                    {story.results.map((result, resultIndex) => (
                      <div key={resultIndex} className="flex items-center space-x-2">
                        <div className="w-2 h-2 rounded-full bg-primary"></div>
                        <span className="text-sm">{result}</span>
                      </div>
                    ))}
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
                  Ready to Write Your Success Story?
                </h2>
                <p className="text-white/90 text-lg">
                  Join millions of users who have already transformed their lives with FitTrack. 
                  Your fitness journey starts with a single download.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button size="lg" className="bg-white text-primary hover:bg-white/90 shadow-card">
                    <Download className="w-5 h-5 mr-2" />
                    Start Your Journey
                  </Button>
                  <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
                    <Play className="w-5 h-5 mr-2" />
                    Watch More Stories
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

export default Testimonials;
