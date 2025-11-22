import { DashboardLayout } from '@/components/dashboard-layout';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { AIContentSuggester } from '@/components/ai-content-suggester';

export default function SuggestionsPage() {
  return (
    <DashboardLayout>
      <div className="flex flex-col gap-8 p-4 md:p-8">
        <header>
          <h1 className="font-headline text-3xl font-bold tracking-tight">
            AI Content Suggestions
          </h1>
          <p className="text-muted-foreground">
            Stuck on what to create next? Let our AI be your creative partner.
          </p>
        </header>

        <Card>
          <CardHeader>
            <CardTitle className="font-headline">
              Generate Content Ideas
            </CardTitle>
            <CardDescription>
              Provide some context about your niche, and our AI will suggest
              trending content ideas for you.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <AIContentSuggester />
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
