'use client';
import { AppLayout } from '@/components/AppLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { sales } from '@/lib/data';
import { format } from 'date-fns';
import { DollarSign, ShoppingBag } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { ChartContainer, ChartTooltipContent } from '@/components/ui/chart';

const totalSales = sales.reduce((acc, sale) => acc + sale.amount, 0);

const salesChartData = sales
  .sort((a,b) => a.date.getTime() - b.date.getTime())
  .map(sale => ({
  date: format(sale.date, 'MMM d'),
  amount: sale.amount,
}));

const chartConfig = {
  amount: {
    label: "Sales (Rp)",
    color: "hsl(var(--primary))",
  },
};

export default function SalesPage() {
  return (
    <AppLayout title="Sales Management">
        <div className="p-4 sm:p-6">
      <div className="grid gap-6 md:grid-cols-2">
         <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Sales</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Rp{totalSales.toLocaleString('id-ID')}</div>
            <p className="text-xs text-muted-foreground">Across all sales channels</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Top Product</CardTitle>
            <ShoppingBag className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Hand-made Crafts</div>
            <p className="text-xs text-muted-foreground">Most popular item this month</p>
          </CardContent>
        </Card>
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle className="font-headline">Sales Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[250px] w-full">
              <LineChart data={salesChartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="date" tickLine={false} axisLine={false} tickMargin={8} />
                <YAxis tickLine={false} axisLine={false} tickMargin={8} tickFormatter={(value) => `Rp${(Number(value) / 1000).toLocaleString()}k`} />
                <Tooltip content={<ChartTooltipContent formatter={(value) => `Rp${Number(value).toLocaleString('id-ID')}`} />} />
                <Line type="monotone" dataKey="amount" stroke="var(--color-amount)" strokeWidth={2} dot={{ r: 4, fill: "var(--color-amount)" }} />
              </LineChart>
            </ChartContainer>
          </CardContent>
        </Card>
        
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle className="font-headline">Recent Transactions</CardTitle>
            <CardDescription>Latest sales from various channels.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Product/Service</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sales.map((sale) => (
                  <TableRow key={sale.id}>
                    <TableCell className="font-medium">{sale.product}</TableCell>
                    <TableCell>{sale.customer}</TableCell>
                    <TableCell>{format(sale.date, 'PPP')}</TableCell>
                    <TableCell className="text-right">Rp{sale.amount.toLocaleString('id-ID')}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
      </div>
    </AppLayout>
  );
}
