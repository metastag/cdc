import { useLocation, useNavigate } from "react-router-dom";
import { Brain, ArrowLeft, TrendingDown, AlertCircle, CheckCircle2, Lightbulb } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

const Results = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const text = location.state?.text || "";

  // Mock analysis results (replace with actual AI results)
  const analysis = {
    distortions: [
      {
        type: "All-or-Nothing Thinking",
        severity: "high",
        confidence: 85,
        excerpt: "I always fail at everything",
        explanation: "This statement shows extreme black-and-white thinking without acknowledging nuances or partial successes.",
        reframe: "I've had some setbacks, but I've also had successes. Not everything is a complete failure."
      },
      {
        type: "Overgeneralization",
        severity: "medium",
        confidence: 72,
        excerpt: "Nobody likes me",
        explanation: "Drawing a broad conclusion about all people based on limited experiences.",
        reframe: "Some people may not connect with me, but others do appreciate and enjoy my company."
      },
      {
        type: "Catastrophizing",
        severity: "high",
        confidence: 90,
        excerpt: "This will be a disaster",
        explanation: "Expecting the worst possible outcome without evidence.",
        reframe: "This situation might be challenging, but I can handle it step by step."
      }
    ],
    overallScore: 68,
    positivePatterns: [
      "Shows self-awareness about feelings",
      "Willingness to reflect on thoughts"
    ]
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high": return "destructive";
      case "medium": return "warning";
      case "low": return "success";
      default: return "default";
    }
  };

  if (!text) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="p-8 text-center space-y-4 max-w-md">
          <AlertCircle className="w-12 h-12 mx-auto text-muted-foreground" />
          <h2 className="text-xl font-semibold">No Analysis Available</h2>
          <p className="text-muted-foreground">Please submit your journal entry first.</p>
          <Button onClick={() => navigate("/journal")}>Go to Journal</Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border backdrop-blur-sm bg-background/80">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <button onClick={() => navigate("/")} className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <Brain className="w-8 h-8 text-primary" />
            <span className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">CDC</span>
          </button>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => navigate("/journal")}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Journal
            </Button>
            <Button onClick={() => navigate("/dashboard")}>
              View Dashboard
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto space-y-8 animate-fade-in">
          {/* Header */}
          <div className="text-center space-y-2">
            <h1 className="text-3xl md:text-4xl font-bold">Your Thought Analysis</h1>
            <p className="text-muted-foreground">
              We've identified patterns in your writing to help you understand your thoughts better
            </p>
          </div>

          {/* Overall Score */}
          <Card className="p-6 shadow-medium">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-semibold">Mental Clarity Score</h2>
                <span className="text-3xl font-bold text-primary">{analysis.overallScore}%</span>
              </div>
              <Progress value={analysis.overallScore} className="h-3" />
              <p className="text-sm text-muted-foreground">
                This score reflects the overall balance of your thinking patterns. Higher scores indicate more balanced, rational thinking.
              </p>
            </div>
          </Card>

          {/* Detected Distortions */}
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold flex items-center gap-2">
              <TrendingDown className="w-6 h-6 text-primary" />
              Detected Cognitive Distortions
            </h2>
            <div className="grid gap-4">
              {analysis.distortions.map((distortion, index) => (
                <Card key={index} className="p-6 space-y-4 hover:shadow-soft transition-all">
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-2 flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="text-xl font-semibold">{distortion.type}</h3>
                        <Badge variant={getSeverityColor(distortion.severity) as any}>
                          {distortion.severity} severity
                        </Badge>
                        <Badge variant="outline">
                          {distortion.confidence}% confidence
                        </Badge>
                      </div>
                      <div className="bg-muted/50 p-3 rounded-lg border-l-4 border-l-primary">
                        <p className="text-sm italic">"{distortion.excerpt}"</p>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {distortion.explanation}
                      </p>
                    </div>
                  </div>
                  <div className="bg-gradient-hero p-4 rounded-lg space-y-2">
                    <div className="flex items-center gap-2 text-sm font-medium">
                      <Lightbulb className="w-4 h-4 text-primary" />
                      Reframe Suggestion
                    </div>
                    <p className="text-sm">{distortion.reframe}</p>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Positive Patterns */}
          <Card className="p-6 bg-gradient-secondary/10 border-secondary">
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-success" />
              Positive Patterns Identified
            </h2>
            <ul className="space-y-2">
              {analysis.positivePatterns.map((pattern, index) => (
                <li key={index} className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-success mt-0.5 flex-shrink-0" />
                  <span className="text-sm">{pattern}</span>
                </li>
              ))}
            </ul>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button size="lg" onClick={() => navigate("/journal")}>
              Journal Another Entry
            </Button>
            <Button size="lg" variant="secondary" onClick={() => navigate("/dashboard")}>
              View Full Dashboard
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Results;
