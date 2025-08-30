'use client';

import Image from 'next/image';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import type { Campaign } from '@/lib/types';
import {
  ArrowRight,
  Heart,
  Target,
  Users,
} from 'lucide-react';
import Link from 'next/link';

interface CampaignCardProps {
  campaign: Campaign;
}

export function CampaignCard({ campaign }: CampaignCardProps) {
  const progress = (campaign.raised / campaign.goal) * 100;

  const categoryIcons = {
    Food: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300',
    Shelter: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300',
    Medical: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300',
    Water: 'bg-cyan-100 text-cyan-800 dark:bg-cyan-900 dark:text-cyan-300',
    Education: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300',
  };

  return (
    <Card className="flex flex-col h-full overflow-hidden transition-all hover:shadow-lg hover:-translate-y-1">
      <CardHeader className="p-0 relative">
        <Image
          src={campaign.image}
          alt={campaign.title}
          width={600}
          height={400}
          data-ai-hint="charity donation"
          className="w-full h-48 object-cover"
        />
        <Badge
          className={`absolute top-2 right-2 ${
            categoryIcons[campaign.category]
          }`}
        >
          {campaign.category}
        </Badge>
      </CardHeader>
      <CardContent className="p-4 flex-grow">
        <CardTitle className="text-lg font-bold mb-2 h-14 line-clamp-2">
          {campaign.title}
        </CardTitle>
        <p className="text-sm text-muted-foreground h-10 line-clamp-2">
          {campaign.description}
        </p>

        <div className="mt-4">
          <div className="flex justify-between items-center mb-1 text-sm">
            <span className="font-medium text-primary">
              ${campaign.raised.toLocaleString()}
            </span>
            <span className="text-muted-foreground">
              ${campaign.goal.toLocaleString()}
            </span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>
      </CardContent>
      <CardFooter className="p-4 bg-secondary/30 flex justify-between items-center">
         <Button variant="accent">
          Donate <Heart className="ml-2 h-4 w-4" />
        </Button>
        <Button variant="ghost" asChild>
           <Link href="#">
             Details <ArrowRight className="ml-2 h-4 w-4" />
           </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
