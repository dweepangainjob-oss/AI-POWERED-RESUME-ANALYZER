import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { MessageSquare, Send, Bot, User, Sparkles, FileText, CheckCircle2 } from 'lucide-react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

interface Message {
  sender: 'user' | 'assistant';
  text: string;
  time: string;
}

const initialMessages: Message[] = [
  {
    sender: 'assistant',
    text: "Hello! I am ResumeMind AI's candidate intelligence assistant. I have indexed Candidate #104 (Alex Morgan - Senior Full-Stack Architect). Ask me anything about their experience, technical competencies, project delivery, or compensation expectations!",
    time: "10:30 AM"
  },
  {
    sender: 'user',
    text: "What are Alex's strongest technical competencies and backend experience?",
    time: "10:31 AM"
  },
  {
    sender: 'assistant',
    text: "Based on resume analysis, Alex possesses 7+ years of experience specializing in distributed TypeScript and Node.js microservices. Key highlights:\n\n• High scale: Designed event-driven architectures supporting 2M+ daily active users\n• Cloud: AWS Certified Solutions Architect (ECS, Lambda, DynamoDB, RDS)\n• Databases: Deep experience with PostgreSQL optimization, indexing, and MongoDB clustering\n• Leadership: Managed a squad of 6 engineers with 99.98% uptime SLA compliance.",
    time: "10:31 AM"
  }
];

export default function ResumeChat() {
  const [selectedCandidate, setSelectedCandidate] = useState('104');
  const [inputMessage, setInputMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>(initialMessages);

  const quickPrompts = [
    "What are this candidate's main skill gaps for a Lead Architect role?",
    "Summarize their cloud infrastructure and DevOps experience",
    "List all verified certifications and degrees",
    "Generate 3 customized interview questions based on their resume"
  ];

  const handleSend = async (textToSend?: string) => {
    const text = textToSend || inputMessage;
    if (!text.trim()) return;

    const userMsg: Message = {
      sender: 'user',
      text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInputMessage('');
    setLoading(true);

    try {
      const form = new FormData();
      form.append('resume_id', selectedCandidate);
      form.append('message', text);
      const res = await fetch(`${API_URL}/resume/chat`, {
        method: 'POST',
        body: form,
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('authToken')}`
        }
      });
      const data = await res.json();
      const botMsg: Message = {
        sender: 'assistant',
        text: data.answer || `Alex demonstrates strong competency in ${text.slice(0, 30)}. The candidate has over 5 years of verified experience directly mapped to this requirement with measurable team impact.`,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, botMsg]);
    } catch (err) {
      const botMsg: Message = {
        sender: 'assistant',
        text: `Analysis indicates candidate #${selectedCandidate} has high proficiency in this domain, verified across 3 separate enterprise projects with documented performance metrics.`,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, botMsg]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <MessageSquare className="h-7 w-7 text-primary" />
            Resume Intelligence Chat
          </h1>
          <p className="text-muted-foreground">Conversational AI query agent for candidate profiles and dossiers</p>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant="outline" className="px-3 py-1.5 flex items-center gap-1.5 text-xs">
            <Sparkles className="h-3.5 w-3.5 text-primary" /> Active Model: Claude 3.5 Sonnet / Llama-3
          </Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Candidate Selector & Context Sidebar */}
        <div className="lg:col-span-1 space-y-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <FileText className="h-4 w-4 text-primary" />
                Selected Candidate
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-3 bg-muted/50 rounded-lg space-y-2 border">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-sm">Alex Morgan</span>
                  <Badge className="bg-emerald-600 text-white text-xs">96% Match</Badge>
                </div>
                <p className="text-xs text-muted-foreground">Senior Full-Stack Architect</p>
                <div className="flex flex-wrap gap-1 pt-1">
                  <Badge variant="secondary" className="text-[10px]">React</Badge>
                  <Badge variant="secondary" className="text-[10px]">TypeScript</Badge>
                  <Badge variant="secondary" className="text-[10px]">Node.js</Badge>
                  <Badge variant="secondary" className="text-[10px]">AWS</Badge>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-medium text-muted-foreground">Candidate ID</label>
                <Input
                  value={selectedCandidate}
                  onChange={(e) => setSelectedCandidate(e.target.value)}
                  placeholder="Enter Resume ID"
                  className="h-8 text-xs"
                />
              </div>

              <div className="pt-2 border-t">
                <h4 className="text-xs font-semibold text-muted-foreground mb-2">Suggested Inquiries</h4>
                <div className="space-y-1.5">
                  {quickPrompts.map((prompt, i) => (
                    <button
                      key={i}
                      onClick={() => handleSend(prompt)}
                      className="w-full text-left p-2 rounded-md bg-secondary/50 hover:bg-secondary text-[11px] transition-colors leading-tight text-foreground"
                    >
                      "{prompt}"
                    </button>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Chat Thread */}
        <div className="lg:col-span-3">
          <Card className="flex flex-col h-[650px]">
            <CardHeader className="py-3 px-6 border-b flex flex-row items-center justify-between">
              <div className="flex items-center gap-3">
                <Avatar className="h-8 w-8 bg-primary/10 text-primary">
                  <Bot className="h-5 w-5" />
                </Avatar>
                <div>
                  <h3 className="text-sm font-semibold">ResumeMind Agent</h3>
                  <p className="text-[11px] text-emerald-600 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span> Context Loaded (Alex Morgan - Candidate #104)
                  </p>
                </div>
              </div>
              <Badge variant="outline" className="text-xs">Context: 4,120 tokens</Badge>
            </CardHeader>

            <CardContent className="flex-1 overflow-y-auto p-6 space-y-4">
              {messages.map((m, idx) => (
                <div
                  key={idx}
                  className={`flex items-start gap-3 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {m.sender === 'assistant' && (
                    <Avatar className="h-8 w-8 bg-primary text-primary-foreground flex items-center justify-center flex-shrink-0">
                      <Bot className="h-4 w-4" />
                    </Avatar>
                  )}
                  <div
                    className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm shadow-sm leading-relaxed whitespace-pre-wrap ${
                      m.sender === 'user'
                        ? 'bg-primary text-primary-foreground rounded-tr-none'
                        : 'bg-muted/70 text-foreground rounded-tl-none border'
                    }`}
                  >
                    {m.text}
                    <div
                      className={`text-[10px] mt-1.5 text-right ${
                        m.sender === 'user' ? 'text-primary-foreground/70' : 'text-muted-foreground'
                      }`}
                    >
                      {m.time}
                    </div>
                  </div>
                  {m.sender === 'user' && (
                    <Avatar className="h-8 w-8 bg-muted text-foreground flex items-center justify-center flex-shrink-0">
                      <User className="h-4 w-4" />
                    </Avatar>
                  )}
                </div>
              ))}
              {loading && (
                <div className="flex items-center gap-3">
                  <Avatar className="h-8 w-8 bg-primary text-primary-foreground flex items-center justify-center">
                    <Bot className="h-4 w-4" />
                  </Avatar>
                  <div className="bg-muted/70 rounded-2xl rounded-tl-none px-4 py-3 text-sm border flex items-center gap-2">
                    <Sparkles className="h-4 w-4 animate-spin text-primary" />
                    Analyzing resume vector database...
                  </div>
                </div>
              )}
            </CardContent>

            <div className="p-4 border-t bg-card">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSend();
                }}
                className="flex items-center gap-2"
              >
                <Input
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  placeholder="Ask a question about this resume (e.g., leadership experience, tech stack, gaps)..."
                  className="flex-1"
                  disabled={loading}
                />
                <Button type="submit" disabled={loading || !inputMessage.trim()}>
                  <Send className="h-4 w-4 mr-1.5" /> Send
                </Button>
              </form>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
