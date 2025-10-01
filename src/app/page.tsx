'use client';
import { useState, useEffect } from 'react';
import { ArrowRight, Calendar, Users } from 'lucide-react';
import { Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import Image from 'next/image';

import { AppLayout } from '@/components/AppLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { financialRecords, guests, residents, scheduledEvents } from '@/lib/data';
import { Button } from '@/components/ui/button';

const totalRevenue = financialRecords.filter(r => r.type === 'income').reduce((acc, r) => acc + r.amount, 0);

const revenueData = financialRecords
  .filter(r => r.type === 'income')
  .sort((a,b) => a.date.getTime() - b.date.getTime())
  .map(r => ({ date: r.date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }), revenue: r.amount }));

const visitorsByMonth = scheduledEvents.reduce((acc, event) => {
    const month = event.date.toLocaleString('default', { month: 'short' });
    acc[month] = (acc[month] || 0) + 1;
    return acc;
}, {} as Record<string, number>);

const visitorsChartData = Object.keys(visitorsByMonth).map(month => ({
  month,
  visitors: visitorsByMonth[month],
}));

const chartConfig = {
  revenue: {
    label: "Revenue",
    color: "hsl(var(--chart-1))",
  },
  visitors: {
    label: "Visitors",
    color: "hsl(var(--chart-2))",
  },
};

export default function DashboardPage() {
  const [upcomingEventsCount, setUpcomingEventsCount] = useState(0);
  const [newGuestsCount, setNewGuestsCount] = useState(0);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    const now = new Date();
    setUpcomingEventsCount(scheduledEvents.filter(e => e.date > now).length);
    setNewGuestsCount(guests.filter(g => g.visitDate.getMonth() === now.getMonth()).length);
  }, []);

  if (!isClient) {
    return null;
  }

  return (
    <AppLayout title="Do something Great To Help Others">
      <Button className="w-full md:w-auto rounded-full text-lg py-6 px-8 mb-8 bg-primary hover:bg-primary/90 text-primary-foreground">
        Donate <ArrowRight className="ml-2"/>
      </Button>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        <Card className="col-span-1 bg-secondary rounded-2xl">
          <CardContent className="p-4">
            <h3 className="font-bold text-lg">300+</h3>
            <p className="text-sm">Successful Campaigns</p>
            <p className="text-xs mt-2">Upcoming Campaign <ArrowRight className="inline h-3 w-3"/></p>
          </CardContent>
        </Card>
        <Image src="https://picsum.photos/seed/child1/200/200" alt="child photo" width={200} height={200} className="rounded-2xl w-full h-full object-cover" data-ai-hint="poor child" />

        <Card className="col-span-1 bg-accent rounded-2xl">
          <CardContent className="p-4">
            <h3 className="font-bold text-lg">2000+</h3>
            <p className="text-sm">Monthly Donors</p>
          </CardContent>
        </Card>
        
        <Card className="col-span-1 bg-secondary rounded-2xl">
          <CardContent className="p-4 flex flex-col items-center justify-center h-full">
            <p>Education</p>
            <p>Health</p>
            <p>Water</p>
            <p>Support</p>
          </CardContent>
        </Card>

        <Card className="col-span-1 bg-secondary/80 rounded-2xl">
           <CardContent className="p-4">
            <h3 className="font-bold text-lg">Become a Donor</h3>
             <ArrowRight className="inline h-4 w-4 mt-2"/>
          </CardContent>
        </Card>
        
        <Card className="col-span-1 bg-accent rounded-2xl">
          <CardContent className="p-4">
            <h3 className="font-bold text-lg">Hear from our children</h3>
            <ArrowRight className="inline h-4 w-4 mt-2"/>
          </CardContent>
        </Card>

        <Card className="col-span-1 bg-secondary rounded-2xl">
          <CardContent className="p-4">
            <h3 className="font-bold text-lg">500+</h3>
            <p className="text-sm">Incredible Volunteers</p>
             <ArrowRight className="inline h-4 w-4 mt-2"/>
          </CardContent>
        </Card>

        <Image src="https://picsum.photos/seed/child2/200/200" alt="child photo 2" width={200} height={200} className="rounded-2xl w-full h-full object-cover" data-ai-hint="smiling children" />

      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Revenue Trend</CardTitle>
          </CardHeader>
          <CardContent>
             <ChartContainer config={chartConfig} className="h-[250px] w-full">
              <LineChart data={revenueData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="date" tickLine={false} axisLine={false} tickMargin={8} />
                <YAxis tickLine={false} axisLine={false} tickMargin={8} />
                <Tooltip content={<ChartTooltipContent />} />
                <Line type="monotone" dataKey="revenue" stroke="var(--color-revenue)" strokeWidth={2} dot={false} />
              </LineChart>
            </ChartContainer>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Visitors by Month</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[250px] w-full">
               <BarChart data={visitorsChartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
                <YAxis tickLine={false} axisLine={false} tickMargin={8}/>
                <Tooltip cursor={false} content={<ChartTooltipContent indicator="dot" />} />
                <Bar dataKey="visitors" fill="var(--color-visitors)" radius={4} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
