import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Download, PlusCircle } from 'lucide-react';
import { availableModels } from '@/data/models';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { ScrollArea } from './ui/scroll-area';

export default function ModelManager() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  // In a real app, this would be fetched from a remote source like Ollama Hub
  const downloadableModels = [
    { name: 'llama3:8b', size: '4.7 GB' },
    { name: 'phi3:mini', size: '2.3 GB' },
    { name: 'gemma:7b', size: '4.8 GB' },
    { name: 'codegemma', size: '4.8 GB' },
    { name: 'mistral:latest', size: '4.1 GB' },
  ];

  const handleDownload = (modelName: string) => {
    // This is a placeholder for the actual download logic.
    console.log(`Downloading ${modelName}...`);
    // You would typically show a progress indicator here.
    setIsDialogOpen(false);
  };

  return (
    <>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-lg">Model Manager</CardTitle>
          <Button variant="ghost" size="icon" onClick={() => setIsDialogOpen(true)}>
            <PlusCircle className="h-5 w-5" />
            <span className="sr-only">Download new model</span>
          </Button>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground mb-4">
            Manage your locally available models.
          </p>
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
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Download New Model</DialogTitle>
            <DialogDescription>
              Search for and download models from Ollama.
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <Input placeholder="Search models (e.g., 'llama3')" />
            <ScrollArea className="h-72 mt-4">
              <div className="space-y-2 pr-4">
                {downloadableModels.map((model) => (
                  <div key={model.name} className="flex justify-between items-center p-2 rounded-md bg-muted/50">
                    <div>
                      <p className="font-semibold">{model.name}</p>
                      <p className="text-xs text-muted-foreground">{model.size}</p>
                    </div>
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => handleDownload(model.name)}
                    >
                      <Download className="h-4 w-4" />
                      <span className="sr-only">Download {model.name}</span>
                    </Button>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              Cancel
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
