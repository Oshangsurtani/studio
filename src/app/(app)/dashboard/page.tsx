import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { CircleDollarSign, HeartHandshake, Users } from 'lucide-react';
import { CampaignCard } from '@/components/campaign-card';
import { mockCampaigns } from '@/lib/mock-data';

export default function DashboardPage() {
  const activeCampaigns = mockCampaigns.filter(
    (c) => c.status === 'active'
  );
  const completedCampaigns = mockCampaigns.filter(
    (c) => c.status === 'completed'
  );

  const totalRaised = mockCampaigns.reduce((sum, c) => sum + c.raised, 0);
  const totalDonors = mockCampaigns.reduce((sum, c) => sum + c.donors, 0);

  return (
    <div className="container mx-auto p-0">
      <h1 className="text-3xl font-bold tracking-tight mb-6 font-headline">
        Dashboard
      </h1>

      <div className="grid gap-4 md:grid-cols-3 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Raised</CardTitle>
            <CircleDollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ${totalRaised.toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">Across all campaigns</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Active Campaigns
            </CardTitle>
            <HeartHandshake className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeCampaigns.length}</div>
            <p className="text-xs text-muted-foreground">
              Currently accepting donations
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Donors</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {totalDonors.toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">
              Unique contributors
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="active">
        <TabsList>
          <TabsTrigger value="active">Active Campaigns</TabsTrigger>
          <TabsTrigger value="completed">Completed Campaigns</TabsTrigger>
        </TabsList>
        <TabsContent value="active">
          <div className="grid gap-4 md:gap-6 lg:grid-cols-2 xl:grid-cols-3 mt-4">
            {activeCampaigns.map((campaign) => (
              <CampaignCard key={campaign.id} campaign={campaign} />
            ))}
          </div>
        </TabsContent>
        <TabsContent value="completed">
          <div className="grid gap-4 md:gap-6 lg:grid-cols-2 xl:grid-cols-3 mt-4">
            {completedCampaigns.map((campaign) => (
              <CampaignCard key={campaign.id} campaign={campaign} />
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
