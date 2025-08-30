import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { FundsDistributionChart } from '@/components/funds-distribution-chart';
import { FundsTimelineChart } from '@/components/funds-timeline-chart';
import { CircleDollarSign, HandCoins, Users } from 'lucide-react';
import { mockCampaigns } from '@/lib/mock-data';

export default function TransparencyPage() {
    const totalRaised = mockCampaigns.reduce((sum, c) => sum + c.raised, 0);
    const totalDonations = mockCampaigns.reduce((sum, c) => sum + c.donors, 0);
    const totalCampaigns = mockCampaigns.length;


  return (
    <div className="container mx-auto p-0">
      <h1 className="text-3xl font-bold tracking-tight mb-6 font-headline">
        Transparency Hub
      </h1>
        <p className="text-lg text-muted-foreground mb-8 max-w-3xl">
            A real-time, public view of all platform activity. Every donation and disbursement is recorded on-chain for full accountability.
        </p>

        <div className="grid gap-4 md:grid-cols-3 mb-8">
            <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Platform Total Raised</CardTitle>
                <CircleDollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">${totalRaised.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground">From {totalCampaigns} campaigns</p>
            </CardContent>
            </Card>
            <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Donations</CardTitle>
                <HandCoins className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">{totalDonations.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground">Across the entire platform</p>
            </CardContent>
            </Card>
             <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Unique Donors</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">{(totalDonations * 0.87).toLocaleString([], { maximumFractionDigits: 0 })}</div>
                <p className="text-xs text-muted-foreground">Estimated unique contributors</p>
            </CardContent>
            </Card>
        </div>


      <div className="grid gap-8 lg:grid-cols-5">
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>Funding Timeline</CardTitle>
            <CardDescription>
              Total funds raised across all campaigns over the last 12 months.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <FundsTimelineChart />
          </CardContent>
        </Card>
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Funds by Category</CardTitle>
            <CardDescription>
              Distribution of all-time raised funds across aid categories.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <FundsDistributionChart />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
