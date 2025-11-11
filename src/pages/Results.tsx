import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { Brain, ArrowLeft, TrendingDown, AlertCircle, CheckCircle2, Lightbulb, Loader2 } from "lucide-react";
import api, { Analysis } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";

const Results = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const text = location.state?.text || "";
  const initialAnalysis = location.state?.analysis as Analysis | undefined;
  const entryId = location.state?.entryId;

  const [analysis, setAnalysis] = useState<Analysis | null>(initialAnalysis ?? null);
  const [isLoading, setIsLoading] = useState(!initialAnalysis && !!text);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    async function load() {
      try {
        if (initialAnalysis) return;
        if (entryId) {
          // Try fetching stored analysis for entry
          const res = await api.getAnalysis(entryId);
          if (!mounted) return;
          if (res.status === 200) {
            setAnalysis(res.data as Analysis);
          } else if (res.status === 202) {
            setError("Analysis is pending. It will appear once processing completes.");
          } else {
            setError("No analysis available for this entry.");
          }
        } else if (text) {
          const res = await api.analyzeText(text);
          if (!mounted) return;
          setAnalysis(res as Analysis);
        }
      } catch (err: unknown) {
        console.error(err);
        if (!mounted) return;
        const msg = err && typeof err === 'object' && 'message' in err ? (err as any).message : String(err);
        setError(msg || "Failed to load analysis");
      } finally {
        if (mounted) setIsLoading(false);
      }
    }
    load();
    return () => { mounted = false; };
  }, [initialAnalysis, text, entryId]);

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high": return "destructive";
      case "medium": return "warning";
      case "low": return "success";
      default: return "default";
    }
  };

  if (!text && !analysis) {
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

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="p-8 text-center space-y-4 max-w-md">
          <Loader2 className="w-12 h-12 mx-auto animate-spin text-primary" />
          <h2 className="text-xl font-semibold">Analyzing...</h2>
          <p className="text-muted-foreground">This may take a few seconds.</p>
        </Card>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="p-8 text-center space-y-4 max-w-md">
          <AlertCircle className="w-12 h-12 mx-auto text-muted-foreground" />
          <h2 className="text-xl font-semibold">Analysis Unavailable</h2>
          <p className="text-muted-foreground">{error}</p>
          <Button onClick={() => navigate("/journal")}>Back to Journal</Button>
        </Card>
      </div>
    );
  }

  // Primary emotion and percent (fallback to overallScore if not available)
  const primaryEmotion = (analysis as any)?.model?.emotion_analysis?.primary_emotion ?? null;
  const primaryEmotionScore = (analysis as any)?.model?.emotion_analysis?.primary_emotion_score ?? null;
  const primaryPercent = primaryEmotionScore != null ? Math.round(primaryEmotionScore * 100) : (analysis?.overallScore ?? 0);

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

          {/* Primary Emotion (uses model primary_emotion_score for the bar) */}
          <Card className="p-6 shadow-medium">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-semibold">{primaryEmotion ? `Primary Emotion: ${primaryEmotion}` : "Primary Emotion"}</h2>
                <span className="text-3xl font-bold text-primary">{primaryPercent}%</span>
              </div>
              <Progress value={primaryPercent} className="h-3" />
              <p className="text-sm text-muted-foreground">
                {primaryEmotion ? (
                  <>This shows the model's most prominent emotion and its confidence.</>
                ) : (
                  <>No primary emotion detected — showing overall mental clarity score instead.</>
                )}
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

          {/* Detailed Model Breakdown (from API model) */}
          {analysis.model && (
            <Card className="p-6 shadow-medium">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-semibold">Detailed Model Breakdown</h2>
                </div>

                {/* Input text & flags */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <p className="text-sm font-medium">Input Text</p>
                    <div className="bg-muted/50 p-3 rounded-lg border-l-4 border-l-primary">
                      <p className="text-sm italic">"{(analysis.model as any).text ?? "-"}"</p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <p className="text-sm font-medium">Distortion Score</p>
                    <div className="flex items-center gap-3">
                      <span className="text-3xl font-bold text-primary">{((analysis.model as any).distortion_score ?? 0).toFixed(2)}</span>
                      <Badge variant={(analysis.model as any).is_distorted ? "destructive" : "secondary"}>
                        {(analysis.model as any).is_distorted ? "Distorted" : "Not Distorted"}
                      </Badge>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Emotion analysis */}
                {((analysis.model as any).emotion_analysis) && (
                  <div className="space-y-3">
                    <h3 className="text-lg font-semibold">Emotion Analysis</h3>
                    <div className="grid md:grid-cols-3 gap-4">
                      <div className="space-y-1">
                        <p className="text-sm font-medium">Primary Emotion</p>
                        <div className="flex items-center gap-3">
                          <span className="text-xl font-bold">{(analysis.model as any).emotion_analysis.primary_emotion}</span>
                          <Badge variant="outline">{(((analysis.model as any).emotion_analysis.primary_emotion_score ?? 0) * 100).toFixed(1)}%</Badge>
                        </div>
                        <p className="text-xs text-muted-foreground">Overall sentiment: {(analysis.model as any).emotion_analysis.overall_sentiment}</p>
                      </div>

                      <div className="md:col-span-2">
                        <p className="text-sm font-medium">Emotion Scores</p>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-2">
                          {Object.entries((analysis.model as any).emotion_analysis.emotions || {}).map(([k, v]) => {
                            const raw = Number(v) || 0;
                            const percent = raw * 100;
                            const pctRounded = Math.round(percent);
                            return (
                              <div key={k} className="bg-muted p-2 rounded-md text-sm">
                                <div className="flex items-center justify-between">
                                  <span className="capitalize">{k}</span>
                                  <span className="font-medium">{percent.toFixed(2)}%</span>
                                </div>
                                {/* Show a small progress bar only if percent >= 1% */}
                                {pctRounded >= 1 && (
                                  <div className="mt-2">
                                    <Progress value={pctRounded} className="h-2" />
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm font-medium">TextBlob Sentiment</p>
                        <div className="text-sm text-muted-foreground">
                          <div>Polarity: {((analysis.model as any).emotion_analysis.textblob_sentiment?.polarity ?? "-")}</div>
                          <div>Subjectivity: {((analysis.model as any).emotion_analysis.textblob_sentiment?.subjectivity ?? "-")}</div>
                        </div>
                      </div>
                      <div>
                        <p className="text-sm font-medium">Vader Sentiment</p>
                        <div className="text-sm text-muted-foreground">
                          <div>Compound: {((analysis.model as any).emotion_analysis.vader_sentiment?.compound ?? "-")}</div>
                          <div>Neg: {((analysis.model as any).emotion_analysis.vader_sentiment?.neg ?? "-")}</div>
                          <div>Neu: {((analysis.model as any).emotion_analysis.vader_sentiment?.neu ?? "-")}</div>
                          <div>Pos: {((analysis.model as any).emotion_analysis.vader_sentiment?.pos ?? "-")}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                <Separator />

                {/* distortions_detected object if present */}
                {((analysis.model as any).distortions_detected) && (
                  <>
                    <Separator />
                    <div className="space-y-2">
                      <h3 className="text-lg font-semibold">Distortions Detected (Model)</h3>
                      <div className="grid sm:grid-cols-2 gap-2 text-sm">
                        {Object.entries((analysis.model as any).distortions_detected || {}).map(([k, v]) => (
                          <div key={k} className="bg-muted p-2 rounded-md">
                            <div className="font-medium capitalize">{k}</div>
                            <div className="text-xs text-muted-foreground">
                              <pre className="whitespace-pre-wrap text-[13px] leading-snug bg-muted/30 p-2 rounded">
{JSON.stringify(v, null, 2)}
                              </pre>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </>
                )}
              </div>
            </Card>
          )}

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
