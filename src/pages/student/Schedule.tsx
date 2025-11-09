import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calendar } from "@/components/ui/calendar";
import { useToast } from "@/hooks/use-toast";
import { EventCard } from "@/components/EventCard";
import { format } from "date-fns";

type EventCategory = "hackathon" | "sports" | "co-curricular" | "cultural" | "technical" | "other";

interface Event {
  id: string;
  title: string;
  description: string;
  category: EventCategory;
  event_date: string;
  event_time: string;
  venue: string;
  deadline: string;
}

const Schedule = () => {
  const { profile } = useAuth();
  const { toast } = useToast();
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [events, setEvents] = useState<Event[]>([]);
  const [registeredEventIds, setRegisteredEventIds] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  useEffect(() => {
    fetchEvents();
    fetchRegistrations();
  }, []);

  const fetchEvents = async () => {
    try {
      const { data, error } = await supabase
        .from("events")
        .select("*")
        .order("event_date", { ascending: true });

      if (error) throw error;
      setEvents(data || []);
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to fetch events",
        variant: "destructive",
      });
    }
  };

  const fetchRegistrations = async () => {
    try {
      const { data, error } = await supabase
        .from("registrations")
        .select("event_id")
        .eq("student_id", profile?.id);

      if (error) throw error;
      setRegisteredEventIds(data?.map(r => r.event_id) || []);
    } catch (error: any) {
      console.error("Error fetching registrations:", error);
    }
  };

  const handleRegister = async (eventId: string) => {
    try {
      const { error } = await supabase
        .from("registrations")
        .insert({ event_id: eventId, student_id: profile?.id });

      if (error) throw error;

      toast({
        title: "Success",
        description: "Successfully registered for the event!",
      });
      fetchRegistrations();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  const handleUnregister = async (eventId: string) => {
    try {
      const { error } = await supabase
        .from("registrations")
        .delete()
        .eq("event_id", eventId)
        .eq("student_id", profile?.id);

      if (error) throw error;

      toast({
        title: "Success",
        description: "Successfully unregistered from the event",
      });
      fetchRegistrations();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  const eventsOnSelectedDate = selectedDate
    ? events.filter(e => {
        const eventDate = new Date(e.event_date).toDateString();
        return eventDate === selectedDate.toDateString();
      })
    : [];

  const filteredEvents = selectedCategory === "all"
    ? events
    : events.filter(e => e.category === selectedCategory);

  const eventDates = events.map(e => new Date(e.event_date));

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Schedule</h1>
        <p className="text-muted-foreground">Browse events by calendar or category</p>
      </div>

      <Tabs defaultValue="calendar" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="calendar">Calendar View</TabsTrigger>
          <TabsTrigger value="category">Category View</TabsTrigger>
        </TabsList>

        <TabsContent value="calendar" className="space-y-6">
          <div className="grid lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-1 shadow-card">
              <CardHeader>
                <CardTitle>Event Calendar</CardTitle>
                <CardDescription>Select a date to view events</CardDescription>
              </CardHeader>
              <CardContent className="flex justify-center">
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={setSelectedDate}
                  className="rounded-md border"
                  modifiers={{
                    hasEvent: eventDates,
                  }}
                  modifiersStyles={{
                    hasEvent: {
                      fontWeight: "bold",
                      backgroundColor: "hsl(var(--primary) / 0.1)",
                    },
                  }}
                />
              </CardContent>
            </Card>

            <Card className="lg:col-span-2 shadow-card">
              <CardHeader>
                <CardTitle>
                  Events on {selectedDate ? format(selectedDate, "MMMM dd, yyyy") : "Selected Date"}
                </CardTitle>
                <CardDescription>
                  {eventsOnSelectedDate.length} event(s) scheduled
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4">
                  {eventsOnSelectedDate.length === 0 ? (
                    <p className="text-center text-muted-foreground py-8">
                      No events scheduled on this date
                    </p>
                  ) : (
                    eventsOnSelectedDate.map(event => (
                      <EventCard
                        key={event.id}
                        event={event}
                        isRegistered={registeredEventIds.includes(event.id)}
                        onRegister={handleRegister}
                        onUnregister={handleUnregister}
                      />
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="category" className="space-y-6">
          <Tabs value={selectedCategory} onValueChange={setSelectedCategory}>
            <TabsList className="grid w-full grid-cols-7">
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="hackathon">Hackathon</TabsTrigger>
              <TabsTrigger value="sports">Sports</TabsTrigger>
              <TabsTrigger value="co-curricular">Co-curricular</TabsTrigger>
              <TabsTrigger value="cultural">Cultural</TabsTrigger>
              <TabsTrigger value="technical">Technical</TabsTrigger>
              <TabsTrigger value="other">Other</TabsTrigger>
            </TabsList>
          </Tabs>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredEvents.length === 0 ? (
              <p className="col-span-full text-center text-muted-foreground py-8">
                No events in this category
              </p>
            ) : (
              filteredEvents.map(event => (
                <EventCard
                  key={event.id}
                  event={event}
                  isRegistered={registeredEventIds.includes(event.id)}
                  onRegister={handleRegister}
                  onUnregister={handleUnregister}
                />
              ))
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Schedule;