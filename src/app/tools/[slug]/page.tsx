import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { getToolBySlug, getReviewsByToolId, Tool } from '@/lib/data';
import { StarRating } from '@/components/star-rating';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ExternalLink } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { ReviewCard } from '@/components/review-card';
import { ReviewForm } from '@/components/review-form';

type ToolDetailPageProps = {
  params: {
    slug: string;
  };
};

export async function generateStaticParams() {
  const { tools } = await import('@/lib/data');
  return tools.map((tool: Tool) => ({
    slug: tool.slug,
  }));
}

export default function ToolDetailPage({ params }: ToolDetailPageProps) {
  const tool = getToolBySlug(params.slug);
  if (!tool) {
    notFound();
  }
  const reviews = getReviewsByToolId(tool.id);
  const averageRating = reviews.length > 0 
    ? reviews.reduce((acc, review) => acc + review.rating, 0) / reviews.length 
    : tool.rating;

  return (
    <div className="container py-12 px-4 md:px-6">
      <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
        <div className="md:col-span-1">
          <div className="sticky top-24">
            <div className="relative aspect-video rounded-lg overflow-hidden border mb-4">
              <Image src={tool.imageUrl} alt={tool.name} fill className="object-cover" data-ai-hint={tool.imageHint} />
            </div>
            <h1 className="text-3xl font-bold font-headline mb-2">{tool.name}</h1>
            <div className="flex items-center gap-4 mb-4">
              <Link href={`/tools?category=${tool.categorySlug}`}>
                <Badge variant="secondary">{tool.category}</Badge>
              </Link>
              <div className="flex items-center gap-2">
                <StarRating rating={averageRating} />
                <span className="text-sm text-muted-foreground">({reviews.length} reviews)</span>
              </div>
            </div>
            <Button asChild className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
              <a href={tool.link} target="_blank" rel="noopener noreferrer">
                Visit Website <ExternalLink className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>

        <div className="md:col-span-2">
          <h2 className="text-2xl font-bold font-headline mb-4">About {tool.name}</h2>
          <p className="text-muted-foreground leading-relaxed">{tool.longDescription}</p>

          <Separator className="my-8" />
          
          <div>
            <h2 className="text-2xl font-bold font-headline mb-4">Reviews</h2>
            <div className="space-y-6">
              {reviews.length > 0 ? (
                reviews.map(review => <ReviewCard key={review.id} review={review} />)
              ) : (
                <div className="text-center py-8 border-2 border-dashed rounded-lg">
                  <p className="font-semibold">No reviews yet</p>
                  <p className="text-sm text-muted-foreground">Be the first to share your experience!</p>
                </div>
              )}
            </div>
            
            <Separator className="my-8" />

            <ReviewForm toolName={tool.name}/>
          </div>
        </div>
      </div>
    </div>
  );
}
