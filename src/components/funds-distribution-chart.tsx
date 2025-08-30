'use client';

import { TrendingUp } from 'lucide-react';
import { Pie, PieChart, Cell } from 'recharts';

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { mockCampaigns } from '@/lib/mock-data';

const chartConfig = {
  raised: {
    label: 'Raised (USD)',
  },
  Food: {
    label: 'Food',
    color: 'hsl(var(--chart-1))',
  },
  Shelter: {
    label: 'Shelter',
    color: 'hsl(var(--chart-2))',
  },
  Medical: {
    label: 'Medical',
    color: 'hsl(var(--chart-3))',
  },
  Water: {
    label: 'Water',
    color: 'hsl(var(--chart-4))',
  },
  Education: {
    label: 'Education',
    color: 'hsl(var(--chart-5))',
  },
};

export function FundsDistributionChart() {
  const dataByCategory = mockCampaigns.reduce((acc, campaign) => {
    if (!acc[campaign.category]) {
      acc[campaign.category] = 0;
    }
    acc[campaign.category] += campaign.raised;
    return acc;
  }, {} as Record<string, number>);

  const chartData = Object.entries(dataByCategory).map(([category, raised]) => ({
    category,
    raised,
    fill: chartConfig[category as keyof typeof chartConfig]?.color,
  }));

  const totalRaised = chartData.reduce((acc, curr) => acc + curr.raised, 0);

  return (
    <ChartContainer
      config={chartConfig}
      className="mx-auto aspect-square h-[300px]"
    >
      <PieChart>
        <ChartTooltip
          cursor={false}
          content={<ChartTooltipContent hideLabel />}
        />
        <Pie
          data={chartData}
          dataKey="raised"
          nameKey="category"
          innerRadius={60}
          strokeWidth={5}
        >
          {chartData.map((entry) => (
            <Cell key={`cell-${entry.category}`} fill={entry.fill} />
          ))}
        </Pie>
         <text
          x="50%"
          y="50%"
          textAnchor="middle"
          dominantBaseline="middle"
          className="fill-foreground text-center"
        >
          <tspan
            x="50%"
            y="45%"
            className="text-2xl font-bold"
          >
            ${(totalRaised / 1000).toFixed(1)}k
          </tspan>
          <tspan
            x="50%"
            y="58%"
            className="text-sm text-muted-foreground"
          >
            Total Raised
          </tspan>
        </text>
      </PieChart>
    </ChartContainer>
  );
}
