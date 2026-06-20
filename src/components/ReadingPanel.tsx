import { useTestStore } from '../store/useTestStore';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';

export default function ReadingPanel() {
  const { currentTest } = useTestStore();

  if (!currentTest) return null;

  // We can render markdown passages nicely. For MVP, we split by newlines.
  const paragraphs = currentTest.passage.split('\n\n');

  return (
    <div className="flex flex-col h-full bg-card/40 border-r backdrop-blur-md">
      <div className="p-6 border-b bg-card/60 shrink-0">
        <h1 className="text-3xl font-bold font-serif mb-2">{currentTest.title}</h1>
        <div className="flex gap-4 text-sm text-muted-foreground">
          <span>Words: {currentTest.wordCount}</span>
          <span>Target Band: {currentTest.difficulty}</span>
        </div>
      </div>
      <ScrollArea className="flex-1 p-8 text-lg leading-relaxed text-foreground/90 font-serif">
        <div className="max-w-3xl mx-auto space-y-6 pb-12">
          {paragraphs.map((p, i) => (
            <p key={i} className="text-justify">{p}</p>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}
