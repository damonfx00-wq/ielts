import { useState } from 'react';
import { useTestStore } from '../store/useTestStore';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { OpenAIProvider } from '../providers/openai';
import { NvidiaProvider } from '../providers/nvidia';
import { Loader2 } from 'lucide-react';

export default function TestConfigForm() {
  const { targetBand, setTargetBand, topic, setTopic, startTest, apiKey, provider } = useTestStore();
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    setIsGenerating(true);
    setError(null);
    try {
      const llmProvider = provider === 'openai' ? new OpenAIProvider() : new NvidiaProvider();
      const test = await llmProvider.generateReadingTest(targetBand, topic, apiKey);
      startTest(test);
    } catch (err: any) {
      setError(err.message || 'Failed to generate test');
    } finally {
      setIsGenerating(false);
    }
  };

  const topics = [
    'Mixed', 'Science', 'Technology', 'History', 'Business', 
    'Environment', 'Medicine', 'Psychology', 'Education'
  ];

  return (
    <div className="flex items-center justify-center min-h-[80vh]">
      <Card className="w-full max-w-md shadow-2xl bg-card/50 backdrop-blur-xl border-white/10">
        <CardHeader>
          <CardTitle className="text-2xl font-bold">Configure Test</CardTitle>
          <CardDescription>Select your target band and preferred topic.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label>Target Band</Label>
            <Select value={targetBand.toString()} onValueChange={(v) => setTargetBand(parseFloat(v || '7'))}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select Band" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="5">Band 5.0</SelectItem>
                <SelectItem value="6">Band 6.0</SelectItem>
                <SelectItem value="7">Band 7.0</SelectItem>
                <SelectItem value="8">Band 8.0</SelectItem>
                <SelectItem value="9">Band 9.0</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Topic Area</Label>
            <Select value={topic} onValueChange={(v) => setTopic(v || 'Mixed')}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select Topic" />
              </SelectTrigger>
              <SelectContent>
                {topics.map(t => (
                  <SelectItem key={t} value={t}>{t}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {error && (
            <div className="p-3 bg-destructive/10 text-destructive text-sm rounded-md border border-destructive/20">
              {error}
            </div>
          )}
        </CardContent>
        <CardFooter>
          <Button 
            onClick={handleGenerate} 
            disabled={isGenerating}
            className="w-full h-12 text-lg font-semibold relative overflow-hidden"
          >
            {isGenerating ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Generating Test...
              </>
            ) : (
              'Generate Test'
            )}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
