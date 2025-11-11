import { useState } from "react";
import { Brain, Send, Loader2, Sparkles, BookOpen, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import api from "@/lib/api";

const Journal = () => {
  const navigate = useNavigate();
  const [inputText, setInputText] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [activeTab, setActiveTab] = useState("free");

  const guidedPrompts = [
    "What's been on your mind today?",
    "Describe a situation that troubled you recently.",
    "What thoughts keep coming back to you?",
    "How did you feel about your day today?",
    "What's something you wish you could change about yourself?",
  ];

  const handleAnalyze = async () => {
    if (!inputText.trim()) {
      toast.error("Please write something first");
      return;
    }

    setIsAnalyzing(true);
    try {
      // Call immediate analysis endpoint
      const analysis = await api.analyzeText(inputText);
      toast.success("Analysis complete!");

      // Fire-and-forget: persist the entry (backend will run background analysis if needed)
      api.createEntry(inputText).catch((err) => {
        // Non-fatal: just log
        // eslint-disable-next-line no-console
        console.warn("Failed to persist entry:", err);
      });

      // Navigate to results and pass analysis (so Results can render immediately)
      navigate("/results", { state: { text: inputText, analysis } });
    } catch (err: unknown) {
      console.error(err);
      const msg = err && typeof err === 'object' && 'message' in err ? (err as any).message : String(err);
      toast.error(msg || "Failed to analyze text");
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border backdrop-blur-sm bg-background/80">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <button onClick={() => navigate("/")} className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <Brain className="w-8 h-8 text-primary" />
            <span className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">CDC</span>
          </button>
          <Button variant="outline" onClick={() => navigate("/dashboard")}>
            View Dashboard
          </Button>
        </div>
      </header>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
          <div className="text-center space-y-2">
            <h1 className="text-3xl md:text-4xl font-bold">Your Thought Journal</h1>
            <p className="text-muted-foreground">
              Express yourself freely. Our AI will help identify patterns in your thinking.
            </p>
          </div>

          <Card className="p-6 shadow-medium">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-3 mb-6">
                <TabsTrigger value="free" className="gap-2">
                  <MessageCircle className="w-4 h-4" />
                  Free Write
                </TabsTrigger>
                <TabsTrigger value="daily" className="gap-2">
                  <BookOpen className="w-4 h-4" />
                  Daily Journal
                </TabsTrigger>
                <TabsTrigger value="guided" className="gap-2">
                  <Sparkles className="w-4 h-4" />
                  Guided
                </TabsTrigger>
              </TabsList>

              <TabsContent value="free" className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">What's on your mind?</label>
                  <Textarea
                    placeholder="Start writing your thoughts here... There's no right or wrong way to express yourself."
                    className="min-h-[300px] text-base"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                  />
                  <p className="text-xs text-muted-foreground">
                    {inputText.length} characters
                  </p>
                </div>
              </TabsContent>

              <TabsContent value="daily" className="space-y-4">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">How was your day?</label>
                    <Textarea
                      placeholder="Describe your day, the highs and lows, what you learned..."
                      className="min-h-[200px] text-base"
                      value={inputText}
                      onChange={(e) => setInputText(e.target.value)}
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <Button variant="outline" size="sm" onClick={() => setInputText(prev => prev + "\n\nMood: 😊")}>
                      😊 Good
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => setInputText(prev => prev + "\n\nMood: 😐")}>
                      😐 Okay
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => setInputText(prev => prev + "\n\nMood: 😔")}>
                      😔 Difficult
                    </Button>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="guided" className="space-y-4">
                <div className="space-y-3">
                  <label className="text-sm font-medium">Choose a prompt to get started:</label>
                  <div className="grid gap-2">
                    {guidedPrompts.map((prompt, index) => (
                      <Button
                        key={index}
                        variant="outline"
                        className="justify-start text-left h-auto py-3 px-4"
                        onClick={() => setInputText(prompt + "\n\n")}
                      >
                        {prompt}
                      </Button>
                    ))}
                  </div>
                  <Textarea
                    placeholder="Your response will appear here..."
                    className="min-h-[200px] text-base mt-4"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                  />
                </div>
              </TabsContent>
            </Tabs>

            <div className="flex justify-between items-center mt-6 pt-6 border-t border-border">
              <div className="text-sm text-muted-foreground">
                <Sparkles className="w-4 h-4 inline mr-1" />
                AI-powered analysis ready
              </div>
              <Button
                size="lg"
                onClick={handleAnalyze}
                disabled={isAnalyzing || !inputText.trim()}
                className="gap-2"
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Analyze My Thoughts
                  </>
                )}
              </Button>
            </div>
          </Card>

          <Card className="p-4 bg-gradient-hero border-none">
            <div className="flex items-start gap-3">
              <Brain className="w-5 h-5 text-primary mt-0.5" />
              <div className="space-y-1">
                <p className="text-sm font-medium">Privacy Note</p>
                <p className="text-xs text-muted-foreground">
                  Your journal entries are private and secure. We use them only to provide you with insights and never share them with anyone.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Journal;
