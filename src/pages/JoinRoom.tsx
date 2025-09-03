import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Shield, ArrowLeft, Users, Share2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useNavigate } from "react-router-dom";

const JoinRoom = () => {
  const [roomId, setRoomId] = useState("");
  const [isJoining, setIsJoining] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleJoinRoom = async () => {
    if (!roomId.trim()) {
      toast({
        title: "Room ID required",
        description: "Please enter a valid room ID to join.",
        variant: "danger"
      });
      return;
    }

    setIsJoining(true);
    
    // Simulate joining room logic
    setTimeout(() => {
      navigate(`/room/${roomId}`);

      toast({
        title: "Joined room successfully!",
        description: `Connected to room: ${roomId}`,
        variant: "success"
      });
      setIsJoining(false);
      // In real implementation, navigate to the room page
      // navigate(`/room/${roomId}`);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-gradient-hero">
      {/* Header */}
      <header className="border-b border-border/50 bg-background/80 backdrop-blur-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
                <Shield className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                SecureShare
              </span>
            </div>
            
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => navigate("/dashboard")}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Dashboard
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-6 shadow-glow">
            <Users className="w-10 h-10 text-primary-foreground" />
          </div>
          <h1 className="text-3xl font-bold mb-2">
            Join a <span className="bg-gradient-primary bg-clip-text text-transparent">Sharing Room</span>
          </h1>
          <p className="text-muted-foreground text-lg">
            Enter the room ID to connect securely with other participants
          </p>
        </div>

        <Card className="bg-card/50 border-border/50 shadow-glow">
          <CardHeader className="text-center">
            <CardTitle className="flex items-center justify-center">
              <Share2 className="w-5 h-5 mr-2 text-primary" />
              Room Connection
            </CardTitle>
            <CardDescription>
              Ask the room creator for the room ID or use the shared link
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="roomId">Room ID</Label>
              <Input  
                id="roomId"
                placeholder="Enter room ID (e.g., ABC123)"
                value={roomId}
                onChange={(e) => setRoomId(e.target.value)}
                className="text-center text-lg font-mono"
                maxLength={10}
              />
            </div>

            <Button 
              onClick={handleJoinRoom}
              disabled={isJoining || !roomId.trim()}
              className="w-full bg-gradient-primary text-primary-foreground hover:opacity-90 shadow-primary"
              size="lg"
            >
              {isJoining ? (
                <>
                  <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin mr-2" />
                  Joining Room...
                </>
              ) : (
                <>
                  <Users className="w-5 h-5 mr-2" />
                  Join Room
                </>
              )}
            </Button>

            <div className="bg-secondary/50 rounded-lg p-4 border border-border/50">
              <h3 className="font-medium mb-2 flex items-center">
                <Shield className="w-4 h-4 mr-2 text-success" />
                Security Features
              </h3>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• End-to-end encrypted file transfer</li>
                <li>• Direct peer-to-peer connection</li>
                <li>• No files stored on servers</li>
                <li>• Blockchain audit trail</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        <div className="text-center mt-8">
          <p className="text-muted-foreground text-sm">
            Don't have a room ID?{" "}
            <Button 
              variant="link" 
              className="p-0 h-auto text-primary hover:text-primary/80"
              onClick={() => navigate("/dashboard")}
            >
              Create a new room
            </Button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default JoinRoom;