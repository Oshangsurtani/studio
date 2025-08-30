'use client';

import { Area, AreaChart, CartesianGrid, XAxis } from 'recharts';

import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';

const chartData = [
  { month: 'January', raised: 18600 },
  { month: 'February', raised: 30500 },
  { month: 'March', raised: 23700 },
  { month: 'April', raised: 7300 },
  { month: 'May', raised: 20900 },
  { month: 'June', raised: 21400 },
  { month: 'July', raised: 28000 },
  { month: 'August', raised: 19000 },
  { month: 'September', raised: 32000 },
  { month: 'October', raised: 38000 },
  { month: 'November', raised: 45000 },
  { month: 'December', raised: 51000 },
];

const chartConfig = {
  raised: {
    label: 'Raised',
    color: 'hsl(var(--chart-1))',
  },
} satisfies ChartConfig;

export function FundsTimelineChart() {
  return (
    <ChartContainer config={chartConfig} className="h-[300px] w-full">
      <AreaChart
        accessibilityLayer
        data={chartData}
        margin={{
          left: 12,
          right: 12,
        }}
      >
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="month"
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          tickFormatter={(value) => value.slice(0, 3)}
        />
        <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
        <defs>
          <linearGradient id="fillRaised" x1="0" y1="0" x2="0" y2="1">
            <stop
              offset="5%"
              stopColor="var(--color-raised)"
              stopOpacity={0.8}
            />
            <stop
              offset="95%"
              stopColor="var(--color-raised)"
              stopOpacity={0.1}
            />
          </linearGradient>
        </defs>
        <Area
          dataKey="raised"
          type="natural"
          fill="url(#fillRaised)"
          fillOpacity={0.4}
          stroke="var(--color-raised)"
          stackId="a"
        />
      </AreaChart>
    </ChartContainer>
  );
}
