import { useTestStore } from '../store/useTestStore';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { CheckCircle2, XCircle, Clock, Trophy, Target } from 'lucide-react';

export default function ResultCard() {
  const { testResult, resetTest } = useTestStore();

  if (!testResult) return null;

  const m = Math.floor((testResult.timeTakenMs / 1000) / 60);
  const s = Math.floor((testResult.timeTakenMs / 1000) % 60);
  const timeTakenStr = `${m}m ${s}s`;

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 pt-8">
        <Card className="bg-primary text-primary-foreground border-none shadow-xl">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium opacity-80">Estimated Band</CardTitle>
          </CardHeader>
          <CardContent className="flex items-center gap-4">
            <Trophy className="h-8 w-8 opacity-80" />
            <span className="text-4xl font-bold">{testResult.estimatedBand.toFixed(1)}</span>
          </CardContent>
        </Card>
        
        <Card className="bg-card shadow-lg">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Score</CardTitle>
          </CardHeader>
          <CardContent className="flex items-center gap-4">
            <Target className="h-8 w-8 text-blue-500" />
            <span className="text-4xl font-bold">{testResult.score}/{testResult.totalQuestions}</span>
          </CardContent>
        </Card>

        <Card className="bg-card shadow-lg">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Accuracy</CardTitle>
          </CardHeader>
          <CardContent className="flex items-center gap-4">
            <CheckCircle2 className="h-8 w-8 text-green-500" />
            <span className="text-4xl font-bold">{testResult.accuracy.toFixed(0)}%</span>
          </CardContent>
        </Card>

        <Card className="bg-card shadow-lg">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Time Taken</CardTitle>
          </CardHeader>
          <CardContent className="flex items-center gap-4">
            <Clock className="h-8 w-8 text-orange-500" />
            <span className="text-3xl font-bold">{timeTakenStr}</span>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-4">
        <h2 className="text-2xl font-bold tracking-tight px-2">Detailed Feedback</h2>
        <ScrollArea className="h-[500px] rounded-xl border bg-card/50 shadow-sm p-4">
          <div className="space-y-4">
            {testResult.feedback.map((f, i) => (
              <Card key={f.questionId} className={`overflow-hidden border-l-4 ${f.isCorrect ? 'border-l-green-500' : 'border-l-destructive'}`}>
                <div className="p-4 flex gap-4">
                  <div className="shrink-0 mt-1">
                    {f.isCorrect ? (
                      <CheckCircle2 className="h-6 w-6 text-green-500" />
                    ) : (
                      <XCircle className="h-6 w-6 text-destructive" />
                    )}
                  </div>
                  <div className="space-y-2 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold">Q{i + 1}</span>
                      <span className={f.isCorrect ? "text-green-600 dark:text-green-400 font-medium" : "text-destructive font-medium"}>
                        {f.isCorrect ? "Correct" : "Incorrect"}
                      </span>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm mt-2 p-3 bg-muted/50 rounded-md">
                      <div>
                        <span className="text-muted-foreground block mb-1">Your Answer:</span>
                        <span className="font-medium">{f.userAnswer || <span className="italic text-muted-foreground">No answer provided</span>}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground block mb-1">Correct Answer:</span>
                        <span className="font-medium text-green-600 dark:text-green-400">{f.correctAnswer}</span>
                      </div>
                    </div>
                    
                    <div className="mt-4 text-sm text-foreground/80 bg-primary/5 p-4 rounded-md">
                      <strong className="block mb-1 text-primary">Explanation:</strong>
                      {f.explanation}
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </ScrollArea>
      </div>

      <div className="flex justify-center pt-6">
        <Button size="lg" onClick={resetTest} className="px-8 h-14 text-lg font-semibold shadow-xl hover:scale-105 transition-transform">
          Generate New Test
        </Button>
      </div>
    </div>
  );
}
