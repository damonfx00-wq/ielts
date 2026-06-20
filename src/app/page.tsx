"use client";

import { useEffect, useState } from 'react';
import { useTestStore } from '../store/useTestStore';
import ApiKeyForm from '../components/ApiKeyForm';
import TestConfigForm from '../components/TestConfigForm';
import ReadingPanel from '../components/ReadingPanel';
import QuestionPanel from '../components/QuestionPanel';
import Timer from '../components/Timer';
import ResultCard from '../components/ResultCard';
import { OpenAIProvider } from '../providers/openai';
import { NvidiaProvider } from '../providers/nvidia';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ThemeToggle } from '../components/ThemeToggle';
import { ClearDataButton } from '../components/ClearDataButton';

export default function Home() {
  const { 
    apiKey, 
    testStatus, 
    provider, 
    currentTest, 
    answers, 
    submitTest, 
    timeRemaining 
  } = useTestStore();
  
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Avoid hydration mismatch
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const handleEvaluate = async () => {
    if (!currentTest) return;
    setIsEvaluating(true);
    try {
      const llmProvider = provider === 'openai' ? new OpenAIProvider() : new NvidiaProvider();
      const result = await llmProvider.evaluateAnswers(currentTest, answers, apiKey);
      // Calculate time taken
      const totalTime = 60 * 60; // 60 minutes
      const timeTakenS = totalTime - timeRemaining;
      result.timeTakenMs = timeTakenS * 1000;
      submitTest(result);
    } catch (err) {
      console.error("Evaluation failed:", err);
      alert("Evaluation failed. Please check the console or try again.");
    } finally {
      setIsEvaluating(false);
    }
  };

  if (isEvaluating) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-background text-foreground space-y-6">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
        <h2 className="text-2xl font-bold tracking-tight animate-pulse">AI is evaluating your answers...</h2>
        <p className="text-muted-foreground">This may take a few seconds.</p>
      </div>
    );
  }

  if (!apiKey) {
    return (
      <main className="min-h-screen bg-background p-4 md:p-8 relative">
        <div className="absolute top-4 right-4 z-50 flex items-center gap-2">
          <ClearDataButton />
          <ThemeToggle />
        </div>
        <ApiKeyForm />
      </main>
    );
  }

  if (testStatus === 'idle') {
    return (
      <main className="min-h-screen bg-background p-4 md:p-8 relative">
        <div className="absolute top-4 right-4 z-50 flex items-center gap-2">
          <Button 
            variant="ghost" 
            onClick={() => useTestStore.getState().setApiKey('')}
          >
            Change API Key
          </Button>
          <ClearDataButton />
          <ThemeToggle />
        </div>
        <TestConfigForm />
      </main>
    );
  }

  if (testStatus === 'in_progress') {
    return (
      <main className="min-h-screen flex flex-col bg-background overflow-hidden">
        <header className="border-b bg-card/50 backdrop-blur p-4 flex items-center justify-between shrink-0 z-10">
          <div className="flex items-center gap-4">
            <div className="h-10 w-10 bg-primary rounded-xl flex items-center justify-center text-primary-foreground font-bold text-xl shadow-lg">
              I
            </div>
            <h1 className="text-xl font-bold hidden sm:block tracking-tight">IELTS Reading Trainer</h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-48 sm:w-64">
              <Timer onTimeUp={handleEvaluate} />
            </div>
            <div className="flex items-center gap-2">
              <ClearDataButton />
              <ThemeToggle />
            </div>
          </div>
        </header>

        {/* Desktop Split View */}
        <div className="hidden md:flex flex-1 overflow-hidden">
          <div className="w-1/2 overflow-hidden border-r shadow-xl">
            <ReadingPanel />
          </div>
          <div className="w-1/2 overflow-hidden relative">
            <QuestionPanel />
            <div className="absolute bottom-0 left-0 right-0 p-4 bg-background/80 backdrop-blur-md border-t flex justify-end">
               <Button size="lg" onClick={handleEvaluate} className="px-8 shadow-lg">Submit Test</Button>
            </div>
          </div>
        </div>

        {/* Mobile Tabs View */}
        <div className="md:hidden flex-1 flex flex-col overflow-hidden">
          <Tabs defaultValue="passage" className="flex-1 flex flex-col overflow-hidden">
            <TabsList className="w-full rounded-none border-b grid grid-cols-2 h-14">
              <TabsTrigger value="passage" className="text-base">Passage</TabsTrigger>
              <TabsTrigger value="questions" className="text-base">Questions</TabsTrigger>
            </TabsList>
            <TabsContent value="passage" className="flex-1 overflow-hidden m-0 data-[state=active]:flex">
              <ReadingPanel />
            </TabsContent>
            <TabsContent value="questions" className="flex-1 overflow-hidden m-0 relative data-[state=active]:flex flex-col">
              <div className="flex-1 overflow-hidden">
                <QuestionPanel />
              </div>
              <div className="p-4 bg-background border-t shrink-0">
                 <Button className="w-full" size="lg" onClick={handleEvaluate}>Submit Test</Button>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    );
  }

  if (testStatus === 'completed') {
    return (
      <main className="min-h-screen bg-background p-4 md:p-8 relative">
        <div className="absolute top-4 right-4 z-50 flex items-center gap-2">
          <ClearDataButton />
          <ThemeToggle />
        </div>
        <ResultCard />
      </main>
    );
  }

  return null;
}
