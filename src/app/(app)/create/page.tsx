'use client';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { CircleDollarSign, Info } from 'lucide-react';

export default function CreateCampaignPage() {
  return (
    <div className="container mx-auto p-0">
      <h1 className="text-3xl font-bold tracking-tight mb-6 font-headline">
        Create a New Campaign
      </h1>
      <div className="grid gap-8 max-w-4xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle>Campaign Details</CardTitle>
            <CardDescription>
              Provide the essential information about your campaign. This will be
              publicly visible.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4">
            <div className="space-y-2">
              <Label htmlFor="title">Campaign Title</Label>
              <Input
                id="title"
                placeholder="e.g., Emergency Food Aid for..."
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Short Description</Label>
              <Textarea
                id="description"
                placeholder="A brief summary of your campaign's goal (1-2 sentences)."
              />
            </div>
             <div className="space-y-2">
              <Label htmlFor="long-description">Full Description</Label>
              <Textarea
                id="long-description"
                placeholder="Describe the problem, your solution, and the impact of donations in detail."
                className="min-h-[120px]"
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                <Select>
                  <SelectTrigger id="category">
                    <SelectValue placeholder="Select a category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="food">Food</SelectItem>
                    <SelectItem value="shelter">Shelter</SelectItem>
                    <SelectItem value="medical">Medical</SelectItem>
                    <SelectItem value="water">Water</SelectItem>
                    <SelectItem value="education">Education</SelectItem>
                  </SelectContent>
                </Select>
              </div>
                <div className="space-y-2">
                    <Label htmlFor="image">Cover Image URL</Label>
                    <Input id="image" placeholder="https://picsum.photos/600/400" />
                </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Funding Goal</CardTitle>
            <CardDescription>
              Set the amount you need to raise for this campaign.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <Label htmlFor="goal">Goal Amount (USDC)</Label>
              <div className="relative">
                <CircleDollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input id="goal" type="number" placeholder="50000" className="pl-9" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Disbursement Rules</CardTitle>
            <CardDescription>
              Define the conditions for releasing funds. This is powered by
              an automated agent.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
             <div className="space-y-2">
              <Label htmlFor="rules">Rule Builder</Label>
               <div className="p-4 bg-secondary/50 rounded-lg text-sm text-muted-foreground flex gap-3">
                <Info className="w-5 h-5 flex-shrink-0" />
                <span>
                    This is a placeholder for a visual rule builder. Here you would connect oracles (e.g., weather data, government alerts) and set conditions (e.g., "Release 10% of funds if hurricane reaches Category 4").
                </span>
               </div>
              <Textarea
                id="rules"
                placeholder="Example: WHEN oracle:disaster-api reports severity=high AND location=zone-a, RELEASE 25% to beneficiary-list-1"
                className="min-h-[120px] font-code text-sm"
              />
            </div>
          </CardContent>
           <CardFooter>
             <Button variant="outline">Compile Rules</Button>
           </CardFooter>
        </Card>

        <div className="flex justify-end gap-2">
            <Button variant="ghost">Save as Draft</Button>
            <Button>Publish Campaign</Button>
        </div>
      </div>
    </div>
  );
}
