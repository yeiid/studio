'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Terminal, Send, Bot, AlertTriangle, ChevronRight, CornerDownLeft, Loader2 } from 'lucide-react';
import type { TerminalMessage, LLMStatus } from '@/lib/types';
import { processCommand } from '@/app/actions';
import { cn } from '@/lib/utils';

const welcomeMessage: TerminalMessage = {
  id: 0,
  type: 'system',
  text: 'Welcome to Pocket LLM. Your local AI runtime is ready.\nType a prompt or a command (e.g., :status) to get started.',
};

interface TerminalViewProps {
  onStatusChange: (status: LLMStatus) => void;
  initialStatus: LLMStatus | null;
}

export default function TerminalView({ onStatusChange, initialStatus }: TerminalViewProps) {
  const [messages, setMessages] = useState<TerminalMessage[]>([welcomeMessage]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = useCallback(() => {
    setTimeout(() => {
        const viewport = scrollAreaRef.current?.querySelector('div[data-radix-scroll-area-viewport]');
        if (viewport) {
            viewport.scrollTop = viewport.scrollHeight;
        }
    }, 0);
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, scrollToBottom]);
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: TerminalMessage = {
      id: Date.now(),
      type: 'input',
      text: input,
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    const result = await processCommand(input);

    setMessages(prev => [...prev, result.message]);
    if (result.status) {
      onStatusChange(result.status);
    }
    setIsLoading(false);
  };

  const getIcon = (type: TerminalMessage['type']) => {
    switch (type) {
      case 'input':
        return <ChevronRight className="w-4 h-4 text-accent" />;
      case 'output':
        return <Bot className="w-4 h-4 text-primary" />;
      case 'system':
        return <Terminal className="w-4 h-4 text-muted-foreground" />;
      case 'error':
        return <AlertTriangle className="w-4 h-4 text-destructive" />;
      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col h-full bg-background p-4 md:p-6 lg:p-8">
      <ScrollArea className="flex-1 mb-4 pr-4" ref={scrollAreaRef}>
        <div className="space-y-6">
          {messages.map((msg) => (
            <div key={msg.id} className="flex items-start gap-3">
              <div className="flex-shrink-0 mt-1">{getIcon(msg.type)}</div>
              <pre
                className={cn('whitespace-pre-wrap font-mono text-sm leading-relaxed', {
                  'text-foreground/80': msg.type === 'input',
                  'text-foreground': msg.type === 'output',
                  'text-muted-foreground': msg.type === 'system',
                  'text-destructive': msg.type === 'error',
                })}
              >
                {msg.text}
              </pre>
            </div>
          ))}
          {isLoading && (
             <div className="flex items-start gap-3">
              <div className="flex-shrink-0 mt-1"><Loader2 className="w-4 h-4 text-primary animate-spin"/></div>
               <p className="font-mono text-sm text-muted-foreground">Processing...</p>
             </div>
          )}
        </div>
      </ScrollArea>
      <form onSubmit={handleSubmit} className="flex items-center gap-2">
        <div className="relative flex-1">
          <CornerDownLeft className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            type="text"
            value={input}
            onChange={handleInputChange}
            placeholder={initialStatus ? `Chat with ${initialStatus.model?.name.split('.')[0]}...` : 'Loading model...'}
            className="pl-9"
            disabled={isLoading}
          />
        </div>
        <Button type="submit" size="icon" disabled={isLoading}>
          <Send className="w-4 h-4" />
          <span className="sr-only">Send</span>
        </Button>
      </form>
    </div>
  );
}
