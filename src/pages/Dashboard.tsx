import { Brain, TrendingUp, Calendar, Award } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

const Dashboard = () => {
  const navigate = useNavigate();

  // Mock data for charts
  const weeklyProgress = [
    { day: "Mon", score: 65 },
    { day: "Tue", score: 70 },
    { day: "Wed", score: 68 },
    { day: "Thu", score: 75 },
    { day: "Fri", score: 72 },
    { day: "Sat", score: 78 },
    { day: "Sun", score: 80 },
  ];

  const distortionFrequency = [
    { name: "All-or-Nothing", count: 12 },
    { name: "Overgeneralization", count: 8 },
    { name: "Catastrophizing", count: 15 },
    { name: "Mental Filter", count: 6 },
    { name: "Emotional Reasoning", count: 10 },
  ];

  const distortionDistribution = [
    { name: "All-or-Nothing", value: 25, color: "hsl(270, 60%, 65%)" },
    { name: "Catastrophizing", value: 30, color: "hsl(280, 70%, 70%)" },
    { name: "Overgeneralization", value: 15, color: "hsl(180, 60%, 55%)" },
    { name: "Mental Filter", value: 12, color: "hsl(190, 65%, 60%)" },
    { name: "Others", value: 18, color: "hsl(250, 30%, 75%)" },
  ];

  const stats = [
    { label: "Journal Entries", value: "42", icon: Calendar, trend: "+5 this week" },
    { label: "Current Score", value: "78%", icon: Award, trend: "+12% improvement" },
    { label: "Insights Gained", value: "156", icon: Brain, trend: "3.7 per entry" },
    { label: "Weekly Streak", value: "7 days", icon: TrendingUp, trend: "Keep it up!" },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border backdrop-blur-sm bg-background/80">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <button onClick={() => navigate("/")} className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <Brain className="w-8 h-8 text-primary" />
            <span className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">CDC</span>
          </button>
          <Button onClick={() => navigate("/journal")}>
            New Journal Entry
          </Button>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="space-y-8 animate-fade-in">
          {/* Header */}
          <div className="space-y-2">
            <h1 className="text-3xl md:text-4xl font-bold">Your Mental Clarity Dashboard</h1>
            <p className="text-muted-foreground">
              Track your progress and understand your thought patterns over time
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat, index) => (
              <Card key={index} className="p-6 space-y-2 shadow-soft hover:shadow-medium transition-all">
                <div className="flex items-center justify-between">
                  <stat.icon className="w-8 h-8 text-primary" />
                  <Badge variant="outline" className="text-xs">{stat.trend}</Badge>
                </div>
                <div className="space-y-1">
                  <p className="text-3xl font-bold">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              </Card>
            ))}
          </div>

          {/* Charts Row 1 */}
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Weekly Progress */}
            <Card className="p-6 shadow-medium">
              <h2 className="text-xl font-semibold mb-4">Weekly Clarity Score</h2>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={weeklyProgress}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="day" stroke="hsl(var(--muted-foreground))" />
                  <YAxis stroke="hsl(var(--muted-foreground))" domain={[0, 100]} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "0.5rem"
                    }}
                  />
                  <Legend />
                  <Line 
                    type="monotone" 
                    dataKey="score" 
                    stroke="hsl(270, 60%, 65%)" 
                    strokeWidth={3}
                    name="Clarity Score"
                    dot={{ fill: "hsl(270, 60%, 65%)", r: 5 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </Card>

            {/* Distortion Distribution */}
            <Card className="p-6 shadow-medium">
              <h2 className="text-xl font-semibold mb-4">Distortion Distribution</h2>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={distortionDistribution}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {distortionDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "0.5rem"
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </Card>
          </div>

          {/* Distortion Frequency Chart */}
          <Card className="p-6 shadow-medium">
            <h2 className="text-xl font-semibold mb-4">Distortion Frequency (Last 30 Days)</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={distortionFrequency}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "0.5rem"
                  }}
                />
                <Legend />
                <Bar 
                  dataKey="count" 
                  fill="hsl(180, 60%, 55%)" 
                  name="Occurrences"
                  radius={[8, 8, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </Card>

          {/* Recent Insights */}
          <Card className="p-6 shadow-medium">
            <h2 className="text-xl font-semibold mb-4">Recent Insights</h2>
            <div className="space-y-3">
              <div className="p-4 bg-gradient-hero rounded-lg border-l-4 border-l-primary">
                <p className="text-sm font-medium mb-1">3 days ago</p>
                <p className="text-sm">Your catastrophizing patterns decreased by 40% this week. Great progress!</p>
              </div>
              <div className="p-4 bg-gradient-hero rounded-lg border-l-4 border-l-secondary">
                <p className="text-sm font-medium mb-1">5 days ago</p>
                <p className="text-sm">You're showing more balanced thinking in challenging situations. Keep practicing those reframes.</p>
              </div>
              <div className="p-4 bg-gradient-hero rounded-lg border-l-4 border-l-accent">
                <p className="text-sm font-medium mb-1">1 week ago</p>
                <p className="text-sm">Your consistency in journaling is paying off. Your self-awareness has notably improved.</p>
              </div>
            </div>
          </Card>

          {/* CTA */}
          <Card className="p-8 text-center space-y-4 bg-gradient-hero">
            <h2 className="text-2xl font-bold">Keep Building Your Mental Clarity</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Regular journaling helps identify and change negative thought patterns. The more you practice, the clearer your mind becomes.
            </p>
            <Button size="lg" onClick={() => navigate("/journal")}>
              Write Today's Entry
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
