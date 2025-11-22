'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { useState } from 'react';
import Image from 'next/image';
import { Bot, ImageIcon, Loader2, FileText, Sparkles } from 'lucide-react';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { generateDigitalAsset } from '@/ai/flows/generate-digital-asset';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Skeleton } from './ui/skeleton';

const formSchema = z.object({
  description: z
    .string()
    .min(10, { message: 'Please provide a more detailed description.' }),
  assetType: z.enum(['image', 'text']),
});

type FormValues = z.infer<typeof formSchema>;

type GenerationResult = {
  assetDataUri: string;
  assetDescription: string;
  assetType: 'image' | 'text';
};

export function AIAssetGenerator() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<GenerationResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      description: '',
      assetType: 'image',
    },
  });

  const onSubmit = async (values: FormValues) => {
    setIsLoading(true);
    setResult(null);
    setError(null);
    try {
      const response = await generateDigitalAsset(values);
      setResult({ ...response, assetType: values.assetType });
    } catch (e) {
      setError('An error occurred during asset generation. Please try again.');
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  const decodeTextDataUri = (dataUri: string) => {
    try {
      const base64Content = dataUri.split(',')[1];
      return Buffer.from(base64Content, 'base64').toString('utf-8');
    } catch {
      return 'Could not decode text content.';
    }
  };


  return (
    <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <FormField
            control={form.control}
            name="assetType"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Asset Type</FormLabel>
                <Select
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                >
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select an asset type" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="image">
                      <div className="flex items-center gap-2">
                        <ImageIcon className="h-4 w-4" />
                        <span>Image</span>
                      </div>
                    </SelectItem>
                    <SelectItem value="text">
                      <div className="flex items-center gap-2">
                        <FileText className="h-4 w-4" />
                        <span>Text Snippet</span>
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="description"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Asset Description</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="e.g., A futuristic synthwave landscape with a retro car driving into the sunset"
                    className="min-h-[120px]"
                    {...field}
                  />
                </FormControl>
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
            Generate Asset
          </Button>
        </form>
      </Form>
      <div className="flex flex-col">
        <h3 className="mb-2 font-medium text-sm">Generated Asset</h3>
        <Card className="flex-grow">
          <CardContent className="p-4 h-full flex items-center justify-center">
            {isLoading && (
               <div className="w-full space-y-4">
                  <Skeleton className="h-48 w-full" />
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
               </div>
            )}
            {!isLoading && !result && !error && (
              <div className="text-center text-muted-foreground">
                <Sparkles className="mx-auto h-12 w-12" />
                <p className="mt-4">Your AI-generated asset will appear here.</p>
              </div>
            )}
            {error && <p className="text-destructive">{error}</p>}
            {result && (
              <div className="w-full space-y-4">
                 <div className="relative aspect-video w-full overflow-hidden rounded-lg border">
                    {result.assetType === 'image' ? (
                        <Image
                            src={result.assetDataUri}
                            alt={result.assetDescription}
                            fill
                            className="object-contain"
                        />
                    ) : (
                        <div className="p-4 text-sm bg-muted h-full overflow-auto">
                            <pre className="whitespace-pre-wrap font-code">{decodeTextDataUri(result.assetDataUri)}</pre>
                        </div>
                    )}
                 </div>
                 <p className="text-sm text-muted-foreground">{result.assetDescription}</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
