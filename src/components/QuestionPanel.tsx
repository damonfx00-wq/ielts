import { useTestStore } from '../store/useTestStore';
import { ScrollArea } from '@/components/ui/scroll-area';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function QuestionPanel() {
  const { currentTest, answers, setAnswer } = useTestStore();

  if (!currentTest) return null;

  const renderQuestion = (q: any, index: number) => {
    switch (q.type) {
      case 'multiple_choice':
        return (
          <div key={q.id} className="space-y-4 p-4 bg-muted/30 rounded-xl border">
            <h3 className="font-semibold text-lg">{index + 1}. {q.questionText}</h3>
            <RadioGroup 
              value={answers[q.id] || ''} 
              onValueChange={(v) => setAnswer(q.id, v)}
              className="space-y-2"
            >
              {q.options?.map((opt: string, i: number) => (
                <div key={i} className="flex items-center space-x-3">
                  <RadioGroupItem value={opt} id={`${q.id}-${i}`} />
                  <Label htmlFor={`${q.id}-${i}`} className="text-base cursor-pointer">{opt}</Label>
                </div>
              ))}
            </RadioGroup>
          </div>
        );
      
      case 'true_false_not_given':
        return (
          <div key={q.id} className="space-y-4 p-4 bg-muted/30 rounded-xl border">
            <h3 className="font-semibold text-lg">{index + 1}. {q.questionText}</h3>
            <RadioGroup 
              value={answers[q.id] || ''} 
              onValueChange={(v) => setAnswer(q.id, v)}
              className="flex space-x-4"
            >
              {['True', 'False', 'Not Given'].map(opt => (
                <div key={opt} className="flex items-center space-x-2">
                  <RadioGroupItem value={opt} id={`${q.id}-${opt}`} />
                  <Label htmlFor={`${q.id}-${opt}`} className="cursor-pointer">{opt}</Label>
                </div>
              ))}
            </RadioGroup>
          </div>
        );

      case 'fill_in_the_blanks':
        return (
          <div key={q.id} className="space-y-4 p-4 bg-muted/30 rounded-xl border">
            <h3 className="font-semibold text-lg">{index + 1}. {q.questionText}</h3>
            <Input 
              placeholder="Type your answer here..."
              value={answers[q.id] || ''}
              onChange={(e) => setAnswer(q.id, e.target.value)}
              className="max-w-xs"
            />
          </div>
        );

      case 'matching_headings':
        // For matching headings, a select dropdown is usually best
        return (
          <div key={q.id} className="space-y-4 p-4 bg-muted/30 rounded-xl border">
            <h3 className="font-semibold text-lg">{index + 1}. {q.questionText}</h3>
            <Select value={answers[q.id] || ''} onValueChange={(v) => setAnswer(q.id, v || '')}>
              <SelectTrigger className="max-w-md">
                <SelectValue placeholder="Select heading" />
              </SelectTrigger>
              <SelectContent>
                {/* Normally options would be provided, but if not we assume they are in the question text or a global list.
                    Since LLM gives options if needed, let's render them if available. */}
                {q.options ? q.options.map((opt: string) => (
                  <SelectItem key={opt} value={opt}>{opt}</SelectItem>
                )) : (
                  // Fallback if the LLM forgot to provide options in a specific format
                  <SelectItem value={answers[q.id] || 'Selected'}>{answers[q.id] || 'Type manually if needed'}</SelectItem>
                )}
              </SelectContent>
            </Select>
            {!q.options && (
               <Input 
                 placeholder="Type the matching heading..."
                 value={answers[q.id] || ''}
                 onChange={(e) => setAnswer(q.id, e.target.value)}
                 className="mt-2"
               />
            )}
          </div>
        );

      default:
        return (
          <div key={q.id} className="p-4 bg-destructive/10 text-destructive rounded-xl">
            Unsupported question type: {q.type}
          </div>
        );
    }
  };

  return (
    <ScrollArea className="h-full px-6 py-8 bg-background">
      <div className="max-w-2xl mx-auto space-y-8 pb-20">
        <div className="mb-6">
          <h2 className="text-2xl font-bold tracking-tight mb-2">Questions</h2>
          <p className="text-muted-foreground">Answer all {currentTest.questions.length} questions.</p>
        </div>
        <div className="space-y-6">
          {currentTest.questions.map((q, index) => renderQuestion(q, index))}
        </div>
      </div>
    </ScrollArea>
  );
}
