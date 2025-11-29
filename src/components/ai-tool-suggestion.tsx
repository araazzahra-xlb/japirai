"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Loader2, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ToolCard } from './tool-card';
import { tools } from '@/lib/data';

const FormSchema = z.object({
  prompt: z.string().min(10, {
    message: 'Please describe your need in at least 10 characters.',
  }),
});

export function AIToolSuggestion() {
  const [loading, setLoading] = useState(false);
  const [suggestion, setSuggestion] = useState(null);

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      prompt: '',
    },
  });

  function onSubmit(data: z.infer<typeof FormSchema>) {
    setLoading(true);
    setSuggestion(null);

    // Simulate AI processing
    setTimeout(() => {
      // In a real app, you would make an API call to your AI model here.
      // e.g., const result = await suggestTool(data.prompt);
      // For now, we'll just pick a random tool.
      const suggestedTool = tools.find(t => t.slug === 'jasper') || tools[0];
      setSuggestion(suggestedTool);
      setLoading(false);
    }, 2000);
  }

  return (
    <Card className="w-full shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-headline">
          <Sparkles className="h-6 w-6 text-primary" />
          AI Tool Suggester
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="prompt"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., 'I need to create a short animated video for a social media ad'"
                      className="resize-none"
                      rows={3}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Sparkles className="mr-2 h-4 w-4" />
              )}
              Get Suggestion
            </Button>
          </form>
        </Form>
        {loading && (
           <div className="mt-6 flex flex-col items-center justify-center text-center p-8 border-2 border-dashed rounded-lg">
              <Loader2 className="h-8 w-8 animate-spin text-muted-foreground mb-4" />
              <p className="font-semibold">Our AI is thinking...</p>
              <p className="text-sm text-muted-foreground">Finding the perfect tool for you.</p>
           </div>
        )}
        {suggestion && (
          <div className="mt-6">
            <h3 className="text-lg font-semibold mb-4 text-center">We recommend:</h3>
            <ToolCard tool={suggestion} />
          </div>
        )}
      </CardContent>
    </Card>
  );
}
