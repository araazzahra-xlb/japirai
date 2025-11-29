"use client";

import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';

type StarRatingProps = {
  rating: number;
  totalStars?: number;
  size?: number;
  className?: string;
  onRate?: (rating: number) => void;
  isEditable?: boolean;
};

export function StarRating({
  rating,
  totalStars = 5,
  size = 16,
  className,
  onRate,
  isEditable = false,
}: StarRatingProps) {
  const stars = Array.from({ length: totalStars }, (_, i) => i + 1);

  const handleStarClick = (starValue: number) => {
    if (isEditable && onRate) {
      onRate(starValue);
    }
  };

  return (
    <div className={cn('flex items-center gap-1', className)}>
      {stars.map((starValue) => (
        <Star
          key={starValue}
          size={size}
          className={cn(
            'transition-colors',
            starValue <= rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300',
            isEditable ? 'cursor-pointer hover:text-yellow-300' : ''
          )}
          onClick={() => handleStarClick(starValue)}
        />
      ))}
    </div>
  );
}
