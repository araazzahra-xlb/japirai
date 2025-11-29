import Link from 'next/link';
import { AIToolSuggestion } from '@/components/ai-tool-suggestion';
import { ToolCard } from '@/components/tool-card';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { tools, categories } from '@/lib/data';
import { ArrowRight, Bot, Code, Image as ImageIcon, Mic } from 'lucide-react';

export default function Home() {
  const featuredTools = tools.slice(0, 4);

  return (
    <div className="flex flex-col items-center">
      <section className="w-full text-center py-20 lg:py-32">
        <div className="container px-4 md:px-6">
          <h1 className="text-4xl md:text-6xl font-bold font-headline tracking-tighter mb-4">
            Find the Perfect AI Tool for Any Task
          </h1>
          <p className="max-w-3xl mx-auto text-muted-foreground md:text-xl mb-8">
            Our intelligent suggestion tool helps you discover the best AI solution. Just describe your need and let our AI do the rest.
          </p>
          <div className="max-w-2xl mx-auto">
            <AIToolSuggestion />
          </div>
        </div>
      </section>

      <section className="w-full bg-card/50 py-16 lg:py-24">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-headline tracking-tight">Featured AI Tools</h2>
            <p className="max-w-2xl text-muted-foreground mt-2">
              A curated selection of the most popular and powerful AI tools available.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredTools.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
              <Link href="/tools">
                Explore All Tools <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="w-full py-16 lg:py-24">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-headline tracking-tight">Explore by Category</h2>
            <p className="max-w-2xl text-muted-foreground mt-2">
              Find tools tailored to specific needs and industries.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {categories.map((category) => (
              <Link href={`/tools?category=${category.slug}`} key={category.slug}>
                <Card className="group hover:border-primary transition-colors">
                  <CardContent className="p-6 flex flex-col items-center text-center">
                    <div className="p-3 rounded-full bg-accent mb-4 group-hover:bg-primary transition-colors">
                      <category.icon className="h-6 w-6 text-accent-foreground group-hover:text-primary-foreground transition-colors" />
                    </div>
                    <h3 className="font-semibold">{category.name}</h3>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full bg-primary text-primary-foreground py-16 lg:py-24">
        <div className="container px-4 md:px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold font-headline tracking-tight mb-4">
            Join the AI Revolution
          </h2>
          <p className="max-w-2xl mx-auto text-primary-foreground/80 mb-8">
            Create an account to save your favorite tools, write reviews, and stay updated on the latest in AI.
          </p>
          <Button asChild size="lg" variant="secondary" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90">
            <Link href="/signup">
              Get Started for Free
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
