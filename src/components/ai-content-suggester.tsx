'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { useState } from 'react';
import { Bot, Lightbulb, Loader2, Sparkles } from 'lucide-react';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { suggestTrendingContent } from '@/ai/flows/suggest-trending-content';
import { Card, CardContent } from './ui/card';
import { Separator } from './ui/separator';

const formSchema = z.object({
  currentTrends: z
    .string()
    .min(10, { message: 'Please describe current trends.' }),
  topCreators: z
    .string()
    .min(10, { message: 'Please list some top creators.' }),
  followerInterests: z
    .string()
    .min(10, { message: 'Please describe your followers interests.' }),
});

type FormValues = z.infer<typeof formSchema>;

type SuggestionResult = {
  contentSuggestions: string[];
};

export function AIContentSuggester() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<SuggestionResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      currentTrends: '',
      topCreators: '',
      followerInterests: '',
    },
  });

  const onSubmit = async (values: FormValues) => {
    setIsLoading(true);
    setResult(null);
    setError(null);
    try {
      const response = await suggestTrendingContent(values);
      setResult(response);
    } catch (e) {
      setError(
        'An error occurred while generating suggestions. Please try again.'
      );
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <FormField
            control={form.control}
            name="currentTrends"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Current Trends</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="e.g., AI-powered video editing, retro gaming revival, sustainable fashion..."
                    {...field}
                  />
                </FormControl>
                <FormDescription>
                  List some trending topics or hashtags in your niche.
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="topCreators"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Top Creators</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="e.g., Marques Brownlee (tech), MrBeast (entertainment)..."
                    {...field}
                  />
                </FormControl>
                <FormDescription>
                  Who are the leading voices in your field?
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="followerInterests"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Follower Interests</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="e.g., My followers love tutorials, behind-the-scenes content, and Q&A sessions."
                    {...field}
                  />
                </FormControl>
                <FormDescription>
                  What does your audience engage with the most?
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" disabled={isLoading} className="w-full">
            {isLoading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Bot className="mr-2 h-4 w-4" />
            )}
            Get Suggestions
          </Button>
        </form>
      </Form>
      <div className="flex flex-col">
        <h3 className="mb-2 font-medium text-sm">Suggestions</h3>
        <Card className="flex-grow">
          <CardContent className="p-6 h-full flex items-center justify-center">
            {isLoading && (
              <div className="text-center text-muted-foreground">
                <Loader2 className="mx-auto h-12 w-12 animate-spin" />
                <p className="mt-4">Our AI is brainstorming for you...</p>
              </div>
            )}
            {!isLoading && !result && !error && (
              <div className="text-center text-muted-foreground">
                <Sparkles className="mx-auto h-12 w-12" />
                <p className="mt-4">Content ideas will appear here.</p>
              </div>
            )}
            {error && <p className="text-destructive">{error}</p>}
            {result && (
              <div className="w-full space-y-4">
                <h4 className="font-headline font-semibold">
                  Here are some ideas for you:
                </h4>
                <ul className="space-y-4">
                  {result.contentSuggestions.map((suggestion, index) => (
                    <li key={index}>
                      <div className="flex items-start gap-3">
                        <div className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                          <Lightbulb className="h-4 w-4" />
                        </div>
                        <p className="flex-grow text-sm">{suggestion}</p>
                      </div>
                      {index < result.contentSuggestions.length - 1 && (
                        <Separator className="mt-4" />
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
