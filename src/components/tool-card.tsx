import Link from 'next/link';
import Image from 'next/image';
import type { Tool } from '@/lib/data';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { StarRating } from './star-rating';
import { ArrowRight } from 'lucide-react';

type ToolCardProps = {
  tool: Tool;
};

export function ToolCard({ tool }: ToolCardProps) {
  return (
    <Card className="flex flex-col h-full overflow-hidden transition-all hover:shadow-lg hover:-translate-y-1">
      <Link href={`/tools/${tool.slug}`} className="flex flex-col h-full">
        <div className="relative h-40 w-full">
          <Image
            src={tool.imageUrl}
            alt={tool.name}
            fill
            className="object-cover"
            data-ai-hint={tool.imageHint}
          />
        </div>
        <CardHeader>
          <div className="flex justify-between items-start">
            <CardTitle className="text-lg font-bold">{tool.name}</CardTitle>
            <Badge variant="secondary">{tool.category}</Badge>
          </div>
        </CardHeader>
        <CardContent className="flex-grow">
          <CardDescription>{tool.description}</CardDescription>
        </CardContent>
        <CardFooter className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <StarRating rating={tool.rating} />
            <span className="text-xs text-muted-foreground">({tool.reviewCount})</span>
          </div>
          <div className="flex items-center text-sm font-medium text-primary">
            View <ArrowRight className="h-4 w-4 ml-1" />
          </div>
        </CardFooter>
      </Link>
    </Card>
  );
}
