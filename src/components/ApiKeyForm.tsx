import { useState } from 'react';
import { useTestStore } from '../store/useTestStore';
import { ProviderType } from '../types/test';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';

export default function ApiKeyForm() {
  const { provider, setProvider, setApiKey } = useTestStore();
  const [localKey, setLocalKey] = useState('');
  const [localProvider, setLocalProvider] = useState<ProviderType>(provider);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (localKey.trim()) {
      setProvider(localProvider);
      setApiKey(localKey.trim());
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[80vh]">
      <Card className="w-full max-w-md shadow-2xl bg-card/50 backdrop-blur-xl border-white/10">
        <CardHeader className="space-y-1">
          <CardTitle className="text-3xl font-bold tracking-tight text-center">Welcome</CardTitle>
          <CardDescription className="text-center">
            Enter your API key to start training for IELTS Reading.
          </CardDescription>
        </CardHeader>
        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-6">
            <div className="space-y-3">
              <Label>Select AI Provider</Label>
              <RadioGroup 
                value={localProvider} 
                onValueChange={(v) => setLocalProvider(v as ProviderType)}
                className="grid grid-cols-2 gap-4"
              >
                <div>
                  <RadioGroupItem value="openai" id="openai" className="peer sr-only" />
                  <Label
                    htmlFor="openai"
                    className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer transition-all"
                  >
                    OpenAI
                  </Label>
                </div>
                <div>
                  <RadioGroupItem value="nvidia" id="nvidia" className="peer sr-only" />
                  <Label
                    htmlFor="nvidia"
                    className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer transition-all"
                  >
                    NVIDIA
                  </Label>
                </div>
              </RadioGroup>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="apiKey">API Key</Label>
              <Input
                id="apiKey"
                type="password"
                placeholder="sk-..."
                value={localKey}
                onChange={(e) => setLocalKey(e.target.value)}
                required
                className="bg-background/50"
              />
              <p className="text-xs text-muted-foreground">
                Your key is stored locally in your browser and never sent to our servers.
              </p>
            </div>
          </CardContent>
          <CardFooter>
            <Button type="submit" className="w-full h-12 text-lg font-semibold shadow-lg hover:shadow-xl transition-all">
              Continue
            </Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
