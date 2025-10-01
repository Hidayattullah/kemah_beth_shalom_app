'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Calendar as CalendarIcon, Loader2, Sparkles } from 'lucide-react';
import { format } from 'date-fns';

import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { guests, scheduledEvents } from '@/lib/data';
import { cn } from '@/lib/utils';
import { summarizeVisitorInstructions } from '@/ai/flows/summarize-visitor-instructions';
import { useToast } from '@/hooks/use-toast';

const scheduleSchema = z.object({
  visitorName: z.string().min(1, 'Visitor name is required'),
  date: z.date({ required_error: 'A date is required.' }),
  purpose: z.string().min(1, 'Purpose of visit is required'),
  notes: z.string().optional(),
});

type ScheduleFormValues = z.infer<typeof scheduleSchema>;

export function GuestManagement() {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>();
  const [summary, setSummary] = useState('');
  const [isLoadingSummary, setIsLoadingSummary] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    setSelectedDate(new Date());
  }, []);

  const form = useForm<ScheduleFormValues>({
    resolver: zodResolver(scheduleSchema),
  });

  const onSubmit = (data: ScheduleFormValues) => {
    console.log(data);
    toast({
      title: 'Event Scheduled!',
      description: `${data.visitorName}'s visit on ${format(data.date, 'PPP')} has been scheduled.`,
    });
    form.reset();
  };
  
  const handleSummarize = async (notes: string) => {
    if (!notes) {
      setSummary('No special instructions provided.');
      return;
    }
    setIsLoadingSummary(true);
    setSummary('');
    try {
      const result = await summarizeVisitorInstructions({ instructions: notes });
      setSummary(result.summary);
    } catch (error) {
      console.error(error);
      setSummary('Could not generate summary.');
    } finally {
      setIsLoadingSummary(false);
    }
  };

  const eventsForSelectedDay = selectedDate ? scheduledEvents.filter(event => format(event.date, 'yyyy-MM-dd') === format(selectedDate, 'yyyy-MM-dd')) : [];

  return (
    <Tabs defaultValue="list">
      <TabsList className="grid w-full grid-cols-3">
        <TabsTrigger value="list">Guest List</TabsTrigger>
        <TabsTrigger value="schedule">Schedule Event</TabsTrigger>
        <TabsTrigger value="calendar">Calendar</TabsTrigger>
      </TabsList>
      <TabsContent value="list">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Visitor History</CardTitle>
            <CardDescription>A log of all past and upcoming visitors.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Date of Visit</TableHead>
                  <TableHead>Purpose</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {guests.map((guest) => (
                  <TableRow key={guest.id}>
                    <TableCell className="font-medium">{guest.name}</TableCell>
                    <TableCell>{format(guest.visitDate, 'PPP')}</TableCell>
                    <TableCell>{guest.purpose}</TableCell>
                    <TableCell className="text-right">
                      {guest.notes && (
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button variant="ghost" size="sm" onClick={() => handleSummarize(guest.notes || '')}>
                              <Sparkles className="mr-2 h-4 w-4" />
                              Memo
                            </Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle className="font-headline">Visit Memo Summary</DialogTitle>
                            </DialogHeader>
                            {isLoadingSummary ? (
                               <div className="flex items-center gap-2">
                                <Loader2 className="h-4 w-4 animate-spin" />
                                <span>Generating summary...</span>
                               </div>
                            ) : (
                              <p className="text-sm text-muted-foreground">{summary}</p>
                            )}
                          </DialogContent>
                        </Dialog>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="schedule">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Schedule a New Visit</CardTitle>
            <CardDescription>Fill out the form to add a new event to the calendar.</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="visitorName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Visitor Name</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., John Doe" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="date"
                  render={({ field }) => (
                    <FormItem className="flex flex-col">
                      <FormLabel>Date of Visit</FormLabel>
                      <Popover>
                        <PopoverTrigger asChild>
                          <FormControl>
                            <Button
                              variant={'outline'}
                              className={cn(
                                'w-full pl-3 text-left font-normal',
                                !field.value && 'text-muted-foreground'
                              )}
                            >
                              {field.value ? format(field.value, 'PPP') : <span>Pick a date</span>}
                              <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                            </Button>
                          </FormControl>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar
                            mode="single"
                            selected={field.value}
                            onSelect={field.onChange}
                            initialFocus
                          />
                        </PopoverContent>
                      </Popover>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="purpose"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Purpose of Visit</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Donation, Family Visit" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="notes"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Special Instructions / Memo</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Any special requests or notes..." {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit">Schedule Visit</Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="calendar">
        <div className="grid gap-6 md:grid-cols-2">
            <Card className="flex justify-center">
                 <Calendar
                    mode="single"
                    selected={selectedDate}
                    onSelect={setSelectedDate}
                    className="p-4"
                />
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">
                       Events for {selectedDate ? format(selectedDate, 'PPP') : 'Today'}
                    </CardTitle>
                </CardHeader>
                <CardContent>
                   {eventsForSelectedDay.length > 0 ? (
                        <ul className="space-y-4">
                            {eventsForSelectedDay.map(event => (
                                <li key={event.id} className="p-4 rounded-lg border bg-card">
                                    <h4 className="font-semibold">{event.title}</h4>
                                    <p className="text-sm text-muted-foreground">{event.purpose}</p>
                                    {event.notes && <p className="text-xs text-muted-foreground mt-2 italic">Note: {event.notes}</p>}
                                </li>
                            ))}
                        </ul>
                   ): (
                    <p className="text-sm text-muted-foreground text-center py-10">No events scheduled for this day.</p>
                   )}
                </CardContent>
            </Card>
        </div>
      </TabsContent>
    </Tabs>
  );
}
