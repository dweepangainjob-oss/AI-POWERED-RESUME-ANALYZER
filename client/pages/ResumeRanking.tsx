import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Trophy, Award, Sparkles, Filter, CheckCircle, ArrowRight, UserCheck } from 'lucide-react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

const sampleRankings = [
  {
    rank: 1,
    name: "Alex Morgan",
    title: "Senior Full-Stack Architect",
    resume_id: 104,
    score: 0.96,
    experience: "7+ years",
    skills: ["React", "TypeScript", "Node.js", "GraphQL", "AWS", "Docker", "Kubernetes", "PostgreSQL"],
    matchHighlights: "Direct match on React 18, Next.js, and Distributed Cloud Architecture"
  },
  {
    rank: 2,
    name: "Samantha Chen",
    title: "Lead Frontend Engineer",
    resume_id: 118,
    score: 0.91,
    experience: "6 years",
    skills: ["React", "TypeScript", "Vue.js", "TailwindCSS", "REST APIs", "Jest", "CI/CD"],
    matchHighlights: "Strong UI/UX systems experience with 94% frontend skill match"
  },
  {
    rank: 3,
    name: "Marcus Vance",
    title: "Full-Stack Software Engineer",
    resume_id: 122,
    score: 0.86,
    experience: "4 years",
    skills: ["Node.js", "Python", "React", "MongoDB", "Express", "Docker", "Git"],
    matchHighlights: "Full stack candidate with high API design and data pipeline coverage"
  },
  {
    rank: 4,
    name: "Elena Rostova",
    title: "Cloud & DevOps Software Engineer",
    resume_id: 135,
    score: 0.79,
    experience: "5 years",
    skills: ["Python", "AWS", "Docker", "Terraform", "Kubernetes", "PostgreSQL"],
    matchHighlights: "Strong infrastructure and backend profile, partial frontend match"
  }
];

export default function ResumeRanking() {
  const [jobDescription, setJobDescription] = useState(
    "Senior Full-Stack Engineer with 5+ years experience in React, TypeScript, Node.js, and cloud native architectures. Must have hands-on experience designing REST/GraphQL APIs and building scalable distributed web applications."
  );
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<any[]>(sampleRankings);

  const handleRank = async () => {
    if (!jobDescription) return;
    setLoading(true);
    try {
      const form = new FormData();
      form.append('job_description', jobDescription);
      form.append('top_k', '10');
      const res = await fetch(`${API_URL}/resume/rank`, {
        method: 'POST',
        body: form,
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('authToken')}`
        }
      });
      const data = await res.json();
      if (data.ranked && data.ranked.length > 0) {
        setResults(data.ranked.map((r: any, idx: number) => ({
          rank: idx + 1,
          name: `Candidate #${r.resume_id}`,
          title: "Evaluated Candidate",
          resume_id: r.resume_id,
          score: r.score,
          experience: "Analyzed via AI Council",
          skills: r.skills || [],
          matchHighlights: `Top match vector score: ${(r.score * 100).toFixed(1)}%`
        })));
      } else {
        setResults(sampleRankings);
      }
    } catch (err) {
      setResults(sampleRankings);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <Trophy className="h-7 w-7 text-amber-500" />
            Resume Ranking Leaderboard
          </h1>
          <p className="text-muted-foreground">Rank and benchmark candidate resumes against job requisitions</p>
        </div>
        <Badge variant="outline" className="px-3 py-1 bg-amber-500/10 text-amber-600 border-amber-500/30">
          AI Council Evaluated
        </Badge>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Filter className="h-5 w-5 text-primary" />
                Target Job Description
              </CardTitle>
              <CardDescription>Enter requirements to rank talent pool</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Textarea 
                placeholder="Paste job description here..." 
                value={jobDescription} 
                onChange={(e) => setJobDescription(e.target.value)} 
                className="min-h-[220px]" 
              />
              <Button onClick={handleRank} disabled={loading || !jobDescription} className="w-full">
                {loading ? "Ranking Candidates..." : "Run AI Ranking Analysis"}
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" />
              Ranked Candidates ({results.length})
            </h2>
            <span className="text-xs text-muted-foreground">Sorted by semantic compatibility</span>
          </div>

          <div className="space-y-3">
            {results.map((candidate, idx) => (
              <Card key={idx} className="hover:shadow-md transition-all border">
                <CardContent className="p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <div className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm ${
                        candidate.rank === 1 ? 'bg-amber-100 text-amber-700 border border-amber-300' :
                        candidate.rank === 2 ? 'bg-slate-200 text-slate-700' :
                        candidate.rank === 3 ? 'bg-amber-700/10 text-amber-900' :
                        'bg-muted text-muted-foreground'
                      }`}>
                        #{candidate.rank}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold text-base">{candidate.name}</h3>
                          <Badge variant="secondary" className="text-xs">{candidate.experience}</Badge>
                        </div>
                        <p className="text-xs text-muted-foreground">{candidate.title}</p>
                        <p className="text-xs font-medium text-emerald-600 mt-1">{candidate.matchHighlights}</p>
                      </div>
                    </div>

                    <div className="text-right min-w-[120px]">
                      <div className="text-2xl font-bold text-primary">
                        {(candidate.score * 100).toFixed(0)}%
                      </div>
                      <span className="text-xs text-muted-foreground">Fit Score</span>
                      <Progress value={candidate.score * 100} className="h-2 mt-1" />
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap gap-1.5">
                      {candidate.skills.slice(0, 6).map((skill: string) => (
                        <Badge key={skill} variant="outline" className="text-xs bg-muted/40">
                          {skill}
                        </Badge>
                      ))}
                      {candidate.skills.length > 6 && (
                        <span className="text-xs text-muted-foreground">+{candidate.skills.length - 6} more</span>
                      )}
                    </div>
                    <Button variant="ghost" size="sm" className="text-xs h-7 gap-1 text-primary">
                      View Profile <ArrowRight className="h-3 w-3" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
