import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, MapPin, CheckCircle2, XCircle } from "lucide-react";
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

interface EventCardProps {
  event: Event;
  isRegistered: boolean;
  onRegister: (eventId: string) => void;
  onUnregister: (eventId: string) => void;
}

const categoryColors: Record<EventCategory, string> = {
  hackathon: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
  sports: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  "co-curricular": "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
  cultural: "bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200",
  technical: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200",
  other: "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200",
};

export function EventCard({ event, isRegistered, onRegister, onUnregister }: EventCardProps) {
  const isPastDeadline = new Date(event.deadline) < new Date();

  return (
    <Card className="shadow-card hover:shadow-hover transition-shadow">
      <CardHeader>
        <div className="flex justify-between items-start">
          <CardTitle className="text-xl">{event.title}</CardTitle>
          <Badge className={categoryColors[event.category]}>
            {event.category}
          </Badge>
        </div>
        <CardDescription className="line-clamp-2">{event.description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Calendar className="h-4 w-4" />
            <span>{format(new Date(event.event_date), "MMM dd, yyyy")}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Clock className="h-4 w-4" />
            <span>{event.event_time}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <MapPin className="h-4 w-4" />
            <span>{event.venue}</span>
          </div>
        </div>

        {isRegistered ? (
          <Button
            variant="outline"
            className="w-full"
            onClick={() => onUnregister(event.id)}
          >
            <XCircle className="mr-2 h-4 w-4" />
            Unregister
          </Button>
        ) : (
          <Button
            className="w-full"
            onClick={() => onRegister(event.id)}
            disabled={isPastDeadline}
          >
            {isPastDeadline ? (
              "Registration Closed"
            ) : (
              <>
                <CheckCircle2 className="mr-2 h-4 w-4" />
                Register
              </>
            )}
          </Button>
        )}
      </CardContent>
    </Card>
  );
}