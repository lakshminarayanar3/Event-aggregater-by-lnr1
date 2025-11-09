import { useAuth } from "@/contexts/AuthContext";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, User, IdCard } from "lucide-react";

const Profile = () => {
  const { profile } = useAuth();

  return (
    <div className="container mx-auto p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Profile</h1>
        <p className="text-muted-foreground">Your account information</p>
      </div>

      <Card className="max-w-2xl shadow-card">
        <CardHeader>
          <CardTitle className="text-2xl">Student Profile</CardTitle>
          <CardDescription>Your personal details</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center gap-3 p-4 bg-muted/50 rounded-lg">
            <User className="h-5 w-5 text-primary" />
            <div>
              <p className="text-sm text-muted-foreground">Full Name</p>
              <p className="font-semibold">{profile?.full_name}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-4 bg-muted/50 rounded-lg">
            <Mail className="h-5 w-5 text-primary" />
            <div>
              <p className="text-sm text-muted-foreground">College Email</p>
              <p className="font-semibold">{profile?.email}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-4 bg-muted/50 rounded-lg">
            <IdCard className="h-5 w-5 text-primary" />
            <div>
              <p className="text-sm text-muted-foreground">College ID</p>
              <p className="font-semibold">{profile?.college_id || "N/A"}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-4 bg-primary/10 rounded-lg">
            <div className="px-3 py-1 bg-primary text-primary-foreground rounded-full text-sm font-medium">
              Student
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Profile;