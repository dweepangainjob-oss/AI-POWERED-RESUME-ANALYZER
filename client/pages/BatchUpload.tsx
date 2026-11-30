import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Upload, 
  FileText, 
  Loader2, 
  XCircle, 
  CheckCircle2, 
  AlertCircle, 
  Clock, 
  Layers, 
  Sparkles,
  Play,
  RotateCcw
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface BatchItem {
  id: string;
  name: string;
  size: string;
  progress: number;
  status: 'completed' | 'processing' | 'queued' | 'error';
  stage: string;
  skillsFound: number;
  matchScore?: number;
}

const initialBatchItems: BatchItem[] = [
  {
    id: "batch-1",
    name: "Alex_Morgan_Resume_2026.pdf",
    size: "1.4 MB",
    progress: 100,
    status: 'completed',
    stage: 'Analysis Complete (Role: Senior Full-Stack)',
    skillsFound: 24,
    matchScore: 96
  },
  {
    id: "batch-2",
    name: "Samantha_Chen_Lead_Frontend.pdf",
    size: "2.1 MB",
    progress: 100,
    status: 'completed',
    stage: 'Analysis Complete (Role: Frontend Lead)',
    skillsFound: 19,
    matchScore: 91
  },
  {
    id: "batch-3",
    name: "Marcus_Vance_Software_Eng.docx",
    size: "820 KB",
    progress: 74,
    status: 'processing',
    stage: 'Extracting semantic skills & Council evaluation...',
    skillsFound: 14,
    matchScore: 86
  },
  {
    id: "batch-4",
    name: "Elena_Rostova_CloudDevOps.pdf",
    size: "1.8 MB",
    progress: 35,
    status: 'processing',
    stage: 'Parsing PDF text & OCR fallbacks...',
    skillsFound: 8
  },
  {
    id: "batch-5",
    name: "David_Kim_Backend_Architect.pdf",
    size: "1.2 MB",
    progress: 0,
    status: 'queued',
    stage: 'Queued in Celery worker pipeline',
    skillsFound: 0
  }
];

export default function BatchUpload() {
  const [batchList, setBatchList] = useState<BatchItem[]>(initialBatchItems);
  const [jobDescription, setJobDescription] = useState("Target Role: Senior Full-Stack Cloud Engineer");
  const [uploading, setUploading] = useState(false);
  const [activeTab, setActiveTab] = useState("upload");
  const { toast } = useToast();

  const completedCount = batchList.filter(b => b.status === 'completed').length;
  const overallProgress = Math.round(
    batchList.reduce((acc, curr) => acc + curr.progress, 0) / (batchList.length || 1)
  );

  const handleSimulate = () => {
    setUploading(true);
    toast({ title: "Batch Processing Started", description: "Worker queue is processing 5 resumes" });
    setTimeout(() => {
      setBatchList(prev => prev.map(item => ({
        ...item,
        progress: 100,
        status: 'completed',
        stage: 'Vector embedding & AI council consensus finished',
        matchScore: item.matchScore || Math.floor(Math.random() * 20 + 80)
      })));
      setUploading(false);
      toast({ title: "Batch Complete!", description: "All 5 resumes parsed and indexed" });
    }, 2000);
  };

  const handleReset = () => {
    setBatchList(initialBatchItems);
    toast({ title: "Queue Reset", description: "Showing batch progression state" });
  };

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <Layers className="h-7 w-7 text-primary" />
            Batch Resume Processing Engine
          </h1>
          <p className="text-muted-foreground">High-throughput bulk ingestion with real-time OCR and AI council analysis</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={handleReset} className="gap-1.5">
            <RotateCcw className="h-4 w-4" /> Reset Demo
          </Button>
          <Button size="sm" onClick={handleSimulate} disabled={uploading} className="gap-1.5">
            {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Play className="h-4 w-4" />}
            {uploading ? "Processing Batch..." : "Run Active Batch"}
          </Button>
        </div>
      </div>

      {/* Batch Overview Progress Banner */}
      <Card className="bg-gradient-to-r from-primary/5 via-card to-background border">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-3">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-semibold text-lg">Current Batch: 2026-Q3-Engineering-Pool</span>
                <Badge variant="secondary" className="text-xs">
                  {completedCount} / {batchList.length} Processed
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground mt-0.5">
                Parallel OCR, spaCy tokenization, HuggingFace embeddings & multi-agent scoring
              </p>
            </div>
            <div className="text-right">
              <span className="text-2xl font-bold text-primary">{overallProgress}%</span>
              <p className="text-xs text-muted-foreground">Overall Batch Completion</p>
            </div>
          </div>
          <Progress value={overallProgress} className="h-3" />
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Upload Dropzone and Config */}
        <div className="lg:col-span-1 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Upload className="h-5 w-5 text-primary" />
                Upload New Batch
              </CardTitle>
              <CardDescription>Drop zip, folder, or multiple PDF/DOCX files</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="border-2 border-dashed border-muted rounded-xl p-6 text-center hover:border-primary/50 transition-colors">
                <Upload className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
                <p className="text-sm font-medium">Drag & drop candidate files here</p>
                <p className="text-xs text-muted-foreground mt-1">Supports bulk upload up to 100 documents</p>
                <Input
                  type="file"
                  multiple
                  accept=".pdf,.doc,.docx"
                  className="mt-4"
                  onChange={(e) => {
                    const files = Array.from(e.target.files || []);
                    if (files.length > 0) {
                      const newItems: BatchItem[] = files.map((f, i) => ({
                        id: `upload-${Date.now()}-${i}`,
                        name: f.name,
                        size: `${(f.size / (1024 * 1024)).toFixed(1)} MB`,
                        progress: 0,
                        status: 'queued',
                        stage: 'Pending worker ingestion',
                        skillsFound: 0
                      }));
                      setBatchList(prev => [...newItems, ...prev]);
                      toast({ title: "Files queued", description: `Added ${files.length} file(s) to pipeline` });
                    }
                  }}
                />
              </div>

              <div>
                <Label htmlFor="job-spec" className="text-xs">Benchmark Job Requisition (Optional)</Label>
                <Textarea
                  id="job-spec"
                  value={jobDescription}
                  onChange={(e) => setJobDescription(e.target.value)}
                  placeholder="Paste job description to score each resume in the batch against..."
                  className="mt-1.5 min-h-[90px] text-xs"
                />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Live Processing Queue with Individual Progress */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold flex items-center gap-2">
              <Clock className="h-5 w-5 text-primary" />
              Ingestion Queue & Progress ({batchList.length} Files)
            </h2>
            <Badge variant="outline" className="text-xs font-normal">
              Async Celery / Redis Workers Active
            </Badge>
          </div>

          <div className="space-y-3">
            {batchList.map((item) => (
              <Card key={item.id} className="border transition-all hover:shadow-sm">
                <CardContent className="p-4 space-y-2.5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <div className="p-2 rounded-lg bg-primary/10 text-primary mt-0.5">
                        <FileText className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-semibold text-sm truncate max-w-[280px] sm:max-w-md">{item.name}</h4>
                          <span className="text-xs text-muted-foreground">({item.size})</span>
                        </div>
                        <p className="text-xs text-muted-foreground flex items-center gap-1.5 mt-0.5">
                          {item.status === 'completed' && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />}
                          {item.status === 'processing' && <Loader2 className="h-3.5 w-3.5 animate-spin text-primary" />}
                          {item.status === 'queued' && <Clock className="h-3.5 w-3.5 text-muted-foreground" />}
                          {item.stage}
                        </p>
                      </div>
                    </div>

                    <div className="text-right flex-shrink-0">
                      {item.status === 'completed' && item.matchScore && (
                        <div className="flex items-center gap-2">
                          <Badge className="bg-emerald-600 text-white font-bold">{item.matchScore}% Match</Badge>
                          <Badge variant="outline" className="text-xs">{item.skillsFound} skills</Badge>
                        </div>
                      )}
                      {item.status === 'processing' && (
                        <span className="text-sm font-semibold text-primary">{item.progress}%</span>
                      )}
                      {item.status === 'queued' && (
                        <Badge variant="secondary" className="text-xs">Queued</Badge>
                      )}
                    </div>
                  </div>

                  <Progress
                    value={item.progress}
                    className={`h-1.5 ${item.status === 'completed' ? '[&>div]:bg-emerald-500' : ''}`}
                  />
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}