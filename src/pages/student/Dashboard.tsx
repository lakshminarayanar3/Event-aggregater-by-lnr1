import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { EventCard } from "@/components/EventCard";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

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
  created_at: string;
}

const Dashboard = () => {
  const { profile } = useAuth();
  const { toast } = useToast();
  const [events, setEvents] = useState<Event[]>([]);
  const [registeredEventIds, setRegisteredEventIds] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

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
    } finally {
      setLoading(false);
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

  const upcomingEvents = events.filter(e => new Date(e.event_date) >= new Date());
  const ongoingEvents = events.filter(e => {
    const eventDate = new Date(e.event_date).toDateString();
    const today = new Date().toDateString();
    return eventDate === today;
  });
  const registeredEvents = events.filter(e => registeredEventIds.includes(e.id));

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back, {profile?.full_name}!</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <Card className="shadow-card">
          <CardHeader className="pb-3">
            <CardDescription>Total Events</CardDescription>
            <CardTitle className="text-3xl">{events.length}</CardTitle>
          </CardHeader>
        </Card>
        <Card className="shadow-card">
          <CardHeader className="pb-3">
            <CardDescription>Registered Events</CardDescription>
            <CardTitle className="text-3xl">{registeredEvents.length}</CardTitle>
          </CardHeader>
        </Card>
        <Card className="shadow-card">
          <CardHeader className="pb-3">
            <CardDescription>Upcoming Events</CardDescription>
            <CardTitle className="text-3xl">{upcomingEvents.length}</CardTitle>
          </CardHeader>
        </Card>
      </div>

      <Tabs defaultValue="upcoming" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
          <TabsTrigger value="ongoing">Ongoing</TabsTrigger>
          <TabsTrigger value="registered">Registered</TabsTrigger>
        </TabsList>

        <TabsContent value="upcoming" className="space-y-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {upcomingEvents.length === 0 ? (
              <p className="col-span-full text-center text-muted-foreground py-8">
                No upcoming events at the moment
              </p>
            ) : (
              upcomingEvents.map(event => (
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

        <TabsContent value="ongoing" className="space-y-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {ongoingEvents.length === 0 ? (
              <p className="col-span-full text-center text-muted-foreground py-8">
                No ongoing events today
              </p>
            ) : (
              ongoingEvents.map(event => (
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

        <TabsContent value="registered" className="space-y-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {registeredEvents.length === 0 ? (
              <p className="col-span-full text-center text-muted-foreground py-8">
                You haven't registered for any events yet
              </p>
            ) : (
              registeredEvents.map(event => (
                <EventCard
                  key={event.id}
                  event={event}
                  isRegistered={true}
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

export default Dashboard;