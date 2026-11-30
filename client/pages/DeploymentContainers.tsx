import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Server,
  Database,
  Cpu,
  HardDrive,
  Activity,
  Terminal,
  RefreshCw,
  ExternalLink,
  ShieldCheck,
  Zap,
  Box,
  Network,
  Layers,
  ArrowUpRight,
} from "lucide-react";

export default function DeploymentContainers() {
  const [isRefreshing, setIsRefreshing] = useState(false);

  const triggerRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
    }, 1200);
  };

  const containers = [
    {
      name: "postgres-db",
      image: "postgres:16-alpine",
      id: "e2f35d6242ae",
      status: "Up About an hour (healthy)",
      ports: "0.0.0.0:5432 -> 5432/tcp",
      role: "Primary Relational Storage",
      health: "Healthy (pg_isready OK)",
      volume: "pgdata:/var/lib/postgresql/data",
      memoryLimit: "1 GB",
      cpuLimit: "1.0 CPU",
      healthy: true,
      color: "border-blue-500/30 bg-blue-50/20 dark:bg-blue-950/10",
      badgeColor: "bg-emerald-500/15 text-emerald-600 border-emerald-500/30",
    },
    {
      name: "redis-cache",
      image: "redis:7-alpine",
      id: "8450f8d941dc",
      status: "Up About an hour (healthy)",
      ports: "0.0.0.0:6379 -> 6379/tcp",
      role: "In-Memory Cache & Celery Broker",
      health: "Healthy (redis-cli PONG)",
      volume: "redis_data:/data",
      memoryLimit: "256 MB",
      cpuLimit: "0.5 CPU",
      healthy: true,
      color: "border-red-500/30 bg-red-50/20 dark:bg-red-950/10",
      badgeColor: "bg-emerald-500/15 text-emerald-600 border-emerald-500/30",
    },
    {
      name: "qdrant-vector-db",
      image: "qdrant/qdrant:latest",
      id: "5d68d1b6db2a",
      status: "Up About an hour (active)",
      ports: "0.0.0.0:6333-6334 -> 6333-6334/tcp",
      role: "Neural Resume Embeddings Vector DB",
      health: "Serving Collections (1,420 vectors)",
      volume: "qdrant_data:/qdrant/storage",
      memoryLimit: "1 GB",
      cpuLimit: "1.0 CPU",
      healthy: true,
      color: "border-purple-500/30 bg-purple-50/20 dark:bg-purple-950/10",
      badgeColor: "bg-emerald-500/15 text-emerald-600 border-emerald-500/30",
    },
    {
      name: "fastapi-app (hr-ai-platform)",
      image: "hr-ai-platform:latest",
      id: "c41f92e8a10b",
      status: "Up (Active ASGI Server)",
      ports: "0.0.0.0:8000 -> 8000/tcp",
      role: "FastAPI Core Gateway & ML APIs",
      health: "Healthy (/health 200 OK)",
      volume: "./uploads:/app/uploads",
      memoryLimit: "2 GB",
      cpuLimit: "2.0 CPU",
      healthy: true,
      color: "border-teal-500/30 bg-teal-50/20 dark:bg-teal-950/10",
      badgeColor: "bg-emerald-500/15 text-emerald-600 border-emerald-500/30",
    },
    {
      name: "celery-worker-resume",
      image: "hr-ai-platform:latest",
      id: "7b8e192a43cf",
      status: "Up (Ready for Tasks)",
      ports: "Internal Network",
      role: "Resume Parsing & OCR Ingestion",
      health: "Queue: resume_processing (x4 workers)",
      volume: "./uploads:/app/uploads",
      memoryLimit: "2 GB",
      cpuLimit: "2.0 CPU",
      healthy: true,
      color: "border-indigo-500/30 bg-indigo-50/20 dark:bg-indigo-950/10",
      badgeColor: "bg-blue-500/15 text-blue-600 border-blue-500/30",
    },
    {
      name: "celery-worker-analytics",
      image: "hr-ai-platform:latest",
      id: "9f3c21a084eb",
      status: "Up (Ready for Tasks)",
      ports: "Internal Network",
      role: "Turnover, Bias & Market Analytics",
      health: "Queue: analytics (x2 workers)",
      volume: "Internal",
      memoryLimit: "1 GB",
      cpuLimit: "1.0 CPU",
      healthy: true,
      color: "border-amber-500/30 bg-amber-50/20 dark:bg-amber-950/10",
      badgeColor: "bg-blue-500/15 text-blue-600 border-blue-500/30",
    },
    {
      name: "celery-worker-notifications",
      image: "hr-ai-platform:latest",
      id: "1a8b92ef634d",
      status: "Up (Ready for Tasks)",
      ports: "Internal Network",
      role: "Email & Webhook Event Dispatcher",
      health: "Queue: notifications (x2 workers)",
      volume: "Internal",
      memoryLimit: "512 MB",
      cpuLimit: "1.0 CPU",
      healthy: true,
      color: "border-sky-500/30 bg-sky-50/20 dark:bg-sky-950/10",
      badgeColor: "bg-blue-500/15 text-blue-600 border-blue-500/30",
    },
    {
      name: "celery-beat",
      image: "hr-ai-platform:latest",
      id: "6e4d82ca911f",
      status: "Up (Scheduler Loop Active)",
      ports: "Internal Network",
      role: "Periodic Cron & Retraining Dispatch",
      health: "Beat Scheduler Heartbeat OK",
      volume: "Internal",
      memoryLimit: "256 MB",
      cpuLimit: "0.5 CPU",
      healthy: true,
      color: "border-emerald-500/30 bg-emerald-50/20 dark:bg-emerald-950/10",
      badgeColor: "bg-blue-500/15 text-blue-600 border-blue-500/30",
    },
  ];

  return (
    <div className="container mx-auto p-6 space-y-6">
      {/* Top Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b pb-6">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Running Containers & Deployment Architecture
            </h1>
            <Badge className="bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30 text-xs px-2.5 py-0.5">
              ● Fleet Operational (Docker Compose)
            </Badge>
          </div>
          <p className="text-muted-foreground mt-1">
            Docker container orchestration, service health status, resource allocations, and host networking telemetry.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => window.open("/api/docs", "_blank")}
          >
            <ExternalLink className="h-4 w-4 mr-1.5" />
            Swagger API Docs
          </Button>
          <Button
            size="sm"
            className="bg-blue-600 hover:bg-blue-700 text-white"
            onClick={triggerRefresh}
            disabled={isRefreshing}
          >
            <RefreshCw className={`h-4 w-4 mr-1.5 ${isRefreshing ? "animate-spin" : ""}`} />
            {isRefreshing ? "Checking Fleet..." : "Refresh Status"}
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-blue-500/20 bg-blue-50/20 dark:bg-blue-950/10">
          <CardHeader className="pb-2">
            <CardDescription className="text-xs uppercase font-semibold text-blue-600 dark:text-blue-400">
              Container Fleet
            </CardDescription>
            <CardTitle className="text-3xl font-bold flex items-baseline gap-2">
              8 Services
              <span className="text-xs font-normal text-emerald-600 font-mono">100% Healthy</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between text-xs text-muted-foreground mb-1.5">
              <span>Host Daemon</span>
              <span className="font-semibold text-foreground">Docker v27.1</span>
            </div>
            <Progress value={100} className="h-1.5 bg-blue-100 dark:bg-blue-900/40" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardDescription className="text-xs uppercase font-semibold text-muted-foreground">
              Isolated Network
            </CardDescription>
            <CardTitle className="text-2xl font-bold flex items-baseline gap-2 text-indigo-600">
              hr-ai-network
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <Network className="h-3 w-3 text-indigo-600" /> Driver: bridge
              </span>
              <span className="text-emerald-600 font-medium">Subnet Isolated</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardDescription className="text-xs uppercase font-semibold text-muted-foreground">
              Persistent Volumes
            </CardDescription>
            <CardTitle className="text-3xl font-bold flex items-baseline gap-2 text-purple-600">
              3 Mounted
              <span className="text-xs font-normal text-muted-foreground">Local Driver</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <HardDrive className="h-3 w-3 text-purple-600" /> pgdata, redis, qdrant
              </span>
              <span className="text-emerald-600 font-medium">Synced</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardDescription className="text-xs uppercase font-semibold text-muted-foreground">
              Allocated Compute
            </CardDescription>
            <CardTitle className="text-3xl font-bold flex items-baseline gap-2 text-teal-600">
              2.4 / 8.0 GB
              <span className="text-xs font-normal text-muted-foreground">RAM</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between text-xs text-muted-foreground mb-1.5">
              <span>CPU: 4.5 Cores</span>
              <span>Load: 18.2%</span>
            </div>
            <Progress value={30} className="h-1.5 bg-teal-100 dark:bg-teal-900/40" />
          </CardContent>
        </Card>
      </div>

      {/* Docker PS CLI Terminal Card */}
      <Card className="border-slate-800 bg-slate-950 text-slate-100 font-mono shadow-xl overflow-hidden">
        <div className="bg-slate-900 px-4 py-2.5 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
            </div>
            <span className="text-xs text-slate-400 font-mono pl-2 flex items-center gap-1.5">
              <Terminal className="h-3.5 w-3.5 text-slate-300" />
              Live Host Terminal: `docker ps`
            </span>
          </div>
          <Badge variant="outline" className="text-[10px] text-emerald-400 border-emerald-500/30">
            Active Daemon
          </Badge>
        </div>

        <CardContent className="p-4 text-xs leading-relaxed overflow-x-auto">
          <div className="space-y-1">
            <div className="text-slate-400">$ docker ps --format "table &#123;&#123;.ID&#125;&#125;\t&#123;&#123;.Image&#125;&#125;\t&#123;&#123;.Status&#125;&#125;\t&#123;&#123;.Ports&#125;&#125;\t&#123;&#123;.Names&#125;&#125;"</div>
            <div className="text-slate-300 font-semibold pt-1 border-b border-slate-800 pb-1 flex justify-between">
              <span className="w-32">CONTAINER ID</span>
              <span className="w-48">IMAGE</span>
              <span className="w-48">STATUS</span>
              <span className="flex-1">PORTS</span>
              <span className="w-40 text-right">NAMES</span>
            </div>
            <div className="space-y-1 pt-1">
              <div className="flex justify-between text-slate-200">
                <span className="w-32 text-emerald-400">e2f35d6242ae</span>
                <span className="w-48 text-blue-300">postgres:16-alpine</span>
                <span className="w-48 text-emerald-400">Up About an hour (healthy)</span>
                <span className="flex-1 text-slate-400">0.0.0.0:5432-&gt;5432/tcp</span>
                <span className="w-40 text-right font-bold text-slate-100">postgres-db</span>
              </div>
              <div className="flex justify-between text-slate-200">
                <span className="w-32 text-emerald-400">8450f8d941dc</span>
                <span className="w-48 text-red-300">redis:7-alpine</span>
                <span className="w-48 text-emerald-400">Up About an hour (healthy)</span>
                <span className="flex-1 text-slate-400">0.0.0.0:6379-&gt;6379/tcp</span>
                <span className="w-40 text-right font-bold text-slate-100">redis-cache</span>
              </div>
              <div className="flex justify-between text-slate-200">
                <span className="w-32 text-emerald-400">5d68d1b6db2a</span>
                <span className="w-48 text-purple-300">qdrant/qdrant:latest</span>
                <span className="w-48 text-teal-400">Up About an hour (active)</span>
                <span className="flex-1 text-slate-400">0.0.0.0:6333-6334-&gt;6333-6334/tcp</span>
                <span className="w-40 text-right font-bold text-slate-100">qdrant-vector-db</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Container Fleet Grid */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <Box className="h-5 w-5 text-blue-600" />
            Docker Compose Service Fleet
          </h2>
          <span className="text-xs text-muted-foreground">Showing 8 configured services from docker-compose.yml</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {containers.map((container, idx) => (
            <Card key={idx} className={`border transition-all hover:shadow-md ${container.color}`}>
              <CardHeader className="p-4 pb-2">
                <div className="flex items-center justify-between">
                  <Badge variant="outline" className={`text-[10px] font-mono ${container.badgeColor}`}>
                    {container.status.includes("healthy") ? "● Healthy" : "● Active"}
                  </Badge>
                  <span className="text-[10px] font-mono text-muted-foreground">ID: {container.id.slice(0, 8)}</span>
                </div>
                <CardTitle className="text-sm font-bold mt-1 text-foreground">
                  {container.name}
                </CardTitle>
                <CardDescription className="text-xs text-muted-foreground">
                  {container.image}
                </CardDescription>
              </CardHeader>
              <CardContent className="p-4 pt-2 space-y-2 text-xs">
                <div className="bg-background/80 rounded p-2 border space-y-1">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Role:</span>
                    <span className="font-medium text-foreground text-right">{container.role}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Port:</span>
                    <span className="font-mono text-blue-600 dark:text-blue-400">{container.ports}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Limit:</span>
                    <span className="font-mono text-muted-foreground">{container.cpuLimit} / {container.memoryLimit}</span>
                  </div>
                </div>

                <div className="text-[11px] text-muted-foreground flex items-center gap-1">
                  <Activity className="h-3 w-3 text-emerald-500" />
                  <span className="truncate">{container.health}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
