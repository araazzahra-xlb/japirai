"use client";

import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { StarRating } from './star-rating';
import type { Review } from '@/lib/data';
import { format, parseISO } from 'date-fns';

type ReviewCardProps = {
  review: Review;
};

export function ReviewCard({ review }: ReviewCardProps) {
  const authorInitial = review.author.charAt(0).toUpperCase();

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <div className="flex items-center gap-3">
          <Avatar>
            <AvatarImage src={review.avatarUrl} alt={review.author} />
            <AvatarFallback>{authorInitial}</AvatarFallback>
          </Avatar>
          <div>
            <p className="font-semibold">{review.author}</p>
            <p className="text-xs text-muted-foreground">
              {format(parseISO(review.date), 'MMMM d, yyyy')}
            </p>
          </div>
        </div>
        <StarRating rating={review.rating} />
      </CardHeader>
      <CardContent>
        <h4 className="font-semibold mb-1">{review.title}</h4>
        <p className="text-sm text-muted-foreground">{review.comment}</p>
      </CardContent>
    </Card>
  );
}
