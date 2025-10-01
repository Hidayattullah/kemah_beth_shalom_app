'use client';
import { useState, useEffect } from 'react';
import { BarChart, Calendar, LineChart, Users } from 'lucide-react';
import { Bar, BarChart as BarChartComponent, CartesianGrid, Line, LineChart as LineChartComponent, Pie, PieChart as PieChartComponent, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

import { AppLayout } from '@/components/AppLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartContainer, ChartTooltipContent } from '@/components/ui/chart';
import { financialRecords, guests, residents, scheduledEvents } from '@/lib/data';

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
    color: "hsl(var(--primary))",
  },
  visitors: {
    label: "Visitors",
    color: "hsl(var(--accent))",
  },
};

export default function DashboardPage() {
  const [upcomingEventsCount, setUpcomingEventsCount] = useState(0);
  const [newGuestsCount, setNewGuestsCount] = useState(0);

  useEffect(() => {
    const now = new Date();
    setUpcomingEventsCount(scheduledEvents.filter(e => e.date > now).length);
    setNewGuestsCount(guests.filter(g => g.visitDate.getMonth() === now.getMonth()).length);
  }, []);


  return (
    <AppLayout title="Dashboard">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <span className="text-2xl text-primary">Rp</span>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalRevenue.toLocaleString('id-ID')}</div>
            <p className="text-xs text-muted-foreground">+20.1% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Residents</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{residents.length}</div>
            <p className="text-xs text-muted-foreground">All current residents</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Upcoming Events</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {upcomingEventsCount}
            </div>
            <p className="text-xs text-muted-foreground">In the next 30 days</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">New Guests This Month</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {newGuestsCount}
            </div>
            <p className="text-xs text-muted-foreground">Registered this month</p>
          </CardContent>
        </Card>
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
               <BarChartComponent data={visitorsChartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
                <YAxis tickLine={false} axisLine={false} tickMargin={8}/>
                <Tooltip cursor={false} content={<ChartTooltipContent indicator="dot" />} />
                <Bar dataKey="visitors" fill="var(--color-visitors)" radius={4} />
              </BarChartComponent>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
