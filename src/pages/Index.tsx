import { useState } from "react";
import { Brain, Sparkles, TrendingUp, FileText, MessageSquare, Lightbulb } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import heroImage from "@/assets/hero-mental-wellness.jpg";

const Index = () => {
  const navigate = useNavigate();

  const cognitiveDistortions = [
    { name: "All-or-Nothing", description: "Viewing situations in extremes" },
    { name: "Overgeneralization", description: "Drawing broad conclusions from single events" },
    { name: "Mental Filter", description: "Focusing only on negative details" },
    { name: "Catastrophizing", description: "Expecting the worst possible outcome" },
    { name: "Emotional Reasoning", description: "Believing feelings reflect reality" },
    { name: "Should Statements", description: "Rigid rules about how things should be" },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border backdrop-blur-sm bg-background/80 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Brain className="w-8 h-8 text-primary" />
            <span className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">CDC</span>
          </div>
          <nav className="hidden md:flex gap-6">
            <button className="text-foreground/80 hover:text-foreground transition-colors">About</button>
            <button className="text-foreground/80 hover:text-foreground transition-colors">How it Works</button>
            <button className="text-foreground/80 hover:text-foreground transition-colors">Resources</button>
          </nav>
          <Button onClick={() => navigate("/journal")}>Get Started</Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero opacity-50" />
        <div className="absolute inset-0 opacity-20">
          <img src={heroImage} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="container mx-auto px-4 py-24 md:py-32 relative z-10">
          <div className="max-w-3xl mx-auto text-center space-y-6 animate-fade-in">
            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              Understand Your Thoughts,
              <span className="bg-gradient-primary bg-clip-text text-transparent"> Transform Your Mind</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground">
              AI-powered cognitive distortion analysis to help you identify and overcome negative thought patterns. 
              Journal your thoughts and gain insights into your mental patterns.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button size="lg" onClick={() => navigate("/journal")} className="gap-2">
                <Sparkles className="w-5 h-5" />
                Start Journaling
              </Button>
              <Button size="lg" variant="outline" onClick={() => navigate("/dashboard")}>
                View Demo Dashboard
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">How CDC Works</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Three simple steps to better understanding your thought patterns
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card className="p-6 space-y-4 border-none shadow-soft hover:shadow-medium transition-all">
              <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center">
                <FileText className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-semibold">Express Yourself</h3>
              <p className="text-muted-foreground">
                Write your thoughts freely through daily journals, quick notes, or guided reflections. No judgment, just you.
              </p>
            </Card>
            <Card className="p-6 space-y-4 border-none shadow-soft hover:shadow-medium transition-all">
              <div className="w-12 h-12 rounded-xl bg-gradient-secondary flex items-center justify-center">
                <Brain className="w-6 h-6 text-secondary-foreground" />
              </div>
              <h3 className="text-xl font-semibold">AI Analysis</h3>
              <p className="text-muted-foreground">
                Our AI identifies cognitive distortions in your writing, recognizing patterns that may be holding you back.
              </p>
            </Card>
            <Card className="p-6 space-y-4 border-none shadow-soft hover:shadow-medium transition-all">
              <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-semibold">Track Progress</h3>
              <p className="text-muted-foreground">
                Visualize your journey with charts and insights. See how your thinking patterns evolve over time.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Cognitive Distortions Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Common Cognitive Distortions We Detect</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Understanding these patterns is the first step to changing them
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {cognitiveDistortions.map((distortion, index) => (
              <Card key={index} className="p-5 border-l-4 border-l-primary hover:shadow-soft transition-all">
                <h3 className="font-semibold text-lg mb-2">{distortion.name}</h3>
                <p className="text-sm text-muted-foreground">{distortion.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-hero">
        <div className="container mx-auto px-4 text-center space-y-6">
          <Lightbulb className="w-16 h-16 mx-auto text-primary" />
          <h2 className="text-3xl md:text-4xl font-bold">Ready to Start Your Journey?</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Begin understanding your thoughts today. It takes less than a minute to get started.
          </p>
          <Button size="lg" onClick={() => navigate("/journal")} className="gap-2">
            <MessageSquare className="w-5 h-5" />
            Start Journaling Now
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8 bg-muted/20">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>© 2025 CDC. Your thoughts, your journey, your growth.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
