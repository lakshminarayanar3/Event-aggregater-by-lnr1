import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { Calendar, Users, Sparkles } from "lucide-react";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      <div className="container mx-auto px-4 py-16">
        {/* Hero Section */}
        <div className="text-center space-y-8 max-w-4xl mx-auto">
          <div className="flex justify-center">
            <div className="p-4 bg-primary/10 rounded-full">
              <Calendar className="h-16 w-16 text-primary" />
            </div>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold text-foreground">
            AIT Event Aggregator
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto">
            Your one-stop platform for managing and discovering college events
          </p>

          <div className="grid md:grid-cols-3 gap-6 mt-12">
            <div className="p-6 bg-card rounded-lg shadow-card border border-border">
              <Calendar className="h-8 w-8 text-primary mb-4 mx-auto" />
              <h3 className="font-semibold text-lg mb-2">Event Management</h3>
              <p className="text-sm text-muted-foreground">
                Seamlessly create and manage all college events in one place
              </p>
            </div>
            
            <div className="p-6 bg-card rounded-lg shadow-card border border-border">
              <Users className="h-8 w-8 text-primary mb-4 mx-auto" />
              <h3 className="font-semibold text-lg mb-2">Easy Registration</h3>
              <p className="text-sm text-muted-foreground">
                Students can browse and register for events with a single click
              </p>
            </div>
            
            <div className="p-6 bg-card rounded-lg shadow-card border border-border">
              <Sparkles className="h-8 w-8 text-primary mb-4 mx-auto" />
              <h3 className="font-semibold text-lg mb-2">Real-time Updates</h3>
              <p className="text-sm text-muted-foreground">
                Get instant notifications about new events and updates
              </p>
            </div>
          </div>

          {/* Login Options */}
          <div className="space-y-4 mt-12">
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="text-lg px-8 py-6"
                onClick={() => navigate("/admin/auth")}
              >
                Login as Admin
              </Button>
              
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 py-6"
                onClick={() => navigate("/student/auth")}
              >
                Login as Student
              </Button>
            </div>
            
            <p className="text-sm text-muted-foreground">
              New user? Select your role above to register
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;