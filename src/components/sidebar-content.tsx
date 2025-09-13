import type { LLMStatus } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { Cpu, HardDrive, FileText, Power, ServerCrash } from 'lucide-react';
import { availableModels } from '@/data/models';

interface SidebarContentProps {
  status: LLMStatus | null;
}

const StatusIndicator = ({ status }: { status: LLMStatus['status'] }) => {
  const statusConfig = {
    ready: {
      Icon: Power,
      color: 'bg-green-500',
      text: 'Ready',
    },
    loading: {
      Icon: Cpu,
      color: 'bg-yellow-500 animate-pulse',
      text: 'Loading...',
    },
    stopped: {
      Icon: Power,
      color: 'bg-gray-500',
      text: 'Stopped',
    },
    error: {
      Icon: ServerCrash,
      color: 'bg-red-500',
      text: 'Error',
    },
  };

  const { Icon, color, text } = statusConfig[status];

  return (
    <div className="flex items-center space-x-2">
      <div className={`w-3 h-3 rounded-full ${color}`} />
      <span className="text-sm font-medium text-foreground/80">{text}</span>
    </div>
  );
};

export default function SidebarContent({ status }: SidebarContentProps) {
  return (
    <div className="flex flex-col h-full p-4 space-y-6 bg-card text-card-foreground overflow-y-auto">
      <header>
        <h1 className="text-2xl font-bold text-primary">Pocket LLM</h1>
        <p className="text-sm text-muted-foreground">Local Runtime Status</p>
      </header>

      <Separator />

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-lg">Current Status</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {status && status.model ? (
            <>
              <StatusIndicator status={status.status} />
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-primary" />
                  <span className="font-semibold truncate">{status.model.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <HardDrive className="w-4 h-4 text-primary" />
                  <span>{status.model.size}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-primary" />
                  <span>~{status.model.ram} RAM</span>
                </div>
              </div>
            </>
          ) : (
            <div className="text-sm text-muted-foreground">No model loaded.</div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-lg">Available Models</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3">
            {availableModels.map((model) => (
              <li key={model.id} className="text-xs p-2 rounded-md bg-background">
                <p className="font-semibold truncate">{model.name}</p>
                <div className="flex justify-between text-muted-foreground mt-1">
                  <span>{model.size}</span>
                  <span>{model.ram}</span>
                </div>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
      
      <div className="text-xs text-muted-foreground p-2">
        <p className="font-semibold">Commands:</p>
        <p><code className="bg-background p-1 rounded">:status</code> - Check runtime status.</p>
        <p><code className="bg-background p-1 rounded">:reload [path]</code> - Reload a model.</p>
      </div>
    </div>
  );
}
