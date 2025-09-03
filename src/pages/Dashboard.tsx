// import { useState } from "react";
// import { Button } from "@/components/ui/button";
// import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
// import { Plus, Share2, Clock, Shield, Users, Download, Upload, Settings, LogOut } from "lucide-react";
// import { useToast } from "@/hooks/use-toast";
// import { useNavigate } from "react-router-dom";

// const Dashboard = () => {
//   const navigate = useNavigate();
//   const [rooms] = useState([
//     {
//       id: "room-1",
//       name: "Project Documents",
//       createdAt: "2024-01-15",
//       status: "active",
//       files: 3,
//       participants: 2
//     },
//     {
//       id: "room-2", 
//       name: "Team Photos",
//       createdAt: "2024-01-14",
//       status: "completed",
//       files: 15,
//       participants: 5
//     }
//   ]);

//   const { toast } = useToast();

//   const createRoom = () => {

//     const room = Math.random().toString(36).slice(2, 8);
//     navigate(`/room/${room}`);

//     toast({
//       title: "Room created!",
//       description: "Your secure sharing room is ready.",
//     });
//   };

//   const stats = [
//     {
//       icon: Upload,
//       title: "Files Shared",
//       value: "47",
//       change: "+12%",
//       color: "text-primary"
//     },
//     {
//       icon: Download,
//       title: "Files Received", 
//       value: "23",
//       change: "+8%",
//       color: "text-accent"
//     },
//     {
//       icon: Shield,
//       title: "Secure Transfers",
//       value: "100%",
//       change: "Always",
//       color: "text-success"
//     },
//     {
//       icon: Users,
//       title: "Active Rooms",
//       value: "3",
//       change: "+1",
//       color: "text-warning"
//     }
//   ];

//   return (
//     <div className="min-h-screen bg-gradient-hero">
//       {/* Header */}
//       <header className="border-b border-border/50 bg-background/80 backdrop-blur-lg">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="flex items-center justify-between h-16">
//             <div className="flex items-center space-x-2">
//               <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
//                 <Shield className="w-5 h-5 text-primary-foreground" />
//               </div>
//               <span className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">
//                 SecureShare
//               </span>
//             </div>

//             <div className="flex items-center space-x-4">
//               <Button variant="outline" size="sm">
//                 <Settings className="w-4 h-4 mr-2" />
//                 Settings
//               </Button>
//               <Button variant="outline" size="sm">
//                 <LogOut className="w-4 h-4 mr-2" />
//                 Sign Out
//               </Button>
//             </div>
//           </div>
//         </div>
//       </header>

//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
//         {/* Welcome Section */}
//         <div className="mb-8">
//           <h1 className="text-3xl font-bold mb-2">
//             Welcome back, <span className="bg-gradient-primary bg-clip-text text-transparent">John</span>
//           </h1>
//           <p className="text-muted-foreground">
//             Manage your secure file sharing rooms and track your transfers
//           </p>
//         </div>

//         {/* Stats Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
//           {stats.map((stat, index) => (
//             <Card key={index} className="bg-card/50 border-border/50 hover:shadow-glow transition-all duration-300">
//               <CardContent className="p-6">
//                 <div className="flex items-center justify-between">
//                   <div>
//                     <p className="text-muted-foreground text-sm">{stat.title}</p>
//                     <p className="text-2xl font-bold">{stat.value}</p>
//                     <p className={`text-sm ${stat.color}`}>{stat.change}</p>
//                   </div>
//                   <div className={`w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center shadow-glow`}>
//                     <stat.icon className="w-6 h-6 text-primary-foreground" />
//                   </div>
//                 </div>
//               </CardContent>
//             </Card>
//           ))}
//         </div>

//         <div className="grid lg:grid-cols-3 gap-8">
//           {/* Quick Actions */}
//           <div className="lg:col-span-1">
//             <Card className="bg-card/50 border-border/50 mb-6">
//               <CardHeader>
//                 <CardTitle>Quick Actions</CardTitle>
//                 <CardDescription>
//                   Start sharing files securely in seconds
//                 </CardDescription>
//               </CardHeader>
//               <CardContent className="space-y-4">
//                 <Button 
//                   onClick={createRoom}
//                   className="w-full bg-gradient-primary text-primary-foreground hover:opacity-90 shadow-primary"
//                 >
//                   <Plus className="w-5 h-5 mr-2" />
//                   Create New Room
//                 </Button>
//                 <Button variant="outline" className="w-full">
//                   <Share2 className="w-5 h-5 mr-2" />
//                   Join Room
//                 </Button>
//               </CardContent>
//             </Card>

//             {/* Security Status */}
//             <Card className="bg-card/50 border-border/50">
//               <CardHeader>
//                 <CardTitle className="flex items-center">
//                   <Shield className="w-5 h-5 mr-2 text-success" />
//                   Security Status
//                 </CardTitle>
//               </CardHeader>
//               <CardContent>
//                 <div className="space-y-3">
//                   <div className="flex items-center justify-between">
//                     <span className="text-sm">Encryption</span>
//                     <span className="text-success text-sm font-medium">Active</span>
//                   </div>
//                   <div className="flex items-center justify-between">
//                     <span className="text-sm">Blockchain Logging</span>
//                     <span className="text-success text-sm font-medium">Enabled</span>
//                   </div>
//                   <div className="flex items-center justify-between">
//                     <span className="text-sm">P2P Connection</span>
//                     <span className="text-success text-sm font-medium">Secure</span>
//                   </div>
//                 </div>
//               </CardContent>
//             </Card>
//           </div>

//           {/* Recent Rooms */}
//           <div className="lg:col-span-2">
//             <Card className="bg-card/50 border-border/50">
//               <CardHeader>
//                 <CardTitle>Recent Sharing Rooms</CardTitle>
//                 <CardDescription>
//                   Your latest file sharing activities
//                 </CardDescription>
//               </CardHeader>
//               <CardContent>
//                 <div className="space-y-4">
//                   {rooms.map((room) => (
//                     <div key={room.id} className="flex items-center justify-between p-4 bg-secondary/50 rounded-lg border border-border/50">
//                       <div className="flex items-center space-x-4">
//                         <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
//                           <Share2 className="w-5 h-5 text-primary-foreground" />
//                         </div>
//                         <div>
//                           <h4 className="font-medium">{room.name}</h4>
//                           <div className="flex items-center space-x-4 text-sm text-muted-foreground">
//                             <span className="flex items-center">
//                               <Clock className="w-4 h-4 mr-1" />
//                               {room.createdAt}
//                             </span>
//                             <span>{room.files} files</span>
//                             <span>{room.participants} participants</span>
//                           </div>
//                         </div>
//                       </div>
//                       <div className="flex items-center space-x-2">
//                         <span className={`px-2 py-1 rounded-full text-xs font-medium ${
//                           room.status === 'active' 
//                             ? 'bg-success/20 text-success' 
//                             : 'bg-muted text-muted-foreground'
//                         }`}>
//                           {room.status}
//                         </span>
//                         <Button variant="outline" size="sm">
//                           Open
//                         </Button>
//                       </div>
//                     </div>
//                   ))}
//                 </div>

//                 {rooms.length === 0 && (
//                   <div className="text-center py-12">
//                     <Share2 className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
//                     <h3 className="text-lg font-medium mb-2">No rooms yet</h3>
//                     <p className="text-muted-foreground mb-4">
//                       Create your first sharing room to get started
//                     </p>
//                     <Button onClick={createRoom} className="bg-gradient-primary text-primary-foreground hover:opacity-90">
//                       <Plus className="w-5 h-5 mr-2" />
//                       Create Room
//                     </Button>
//                   </div>
//                 )}
//               </CardContent>
//             </Card>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Dashboard;
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Plus, Share2, Shield, Users, Download, Upload, Settings, LogOut, Clock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Link } from "react-router-dom";
import LogoutConfirmDialog from "@/components/LogoutConfirmDialog";

const Dashboard = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const { logout, user, isLoading } = useAuth();
  const [showLogoutDialog, setShowLogoutDialog] = useState(false);

  const [rooms] = useState([
    {
      id: "room-1",
      name: "Project Documents",
      createdAt: "2024-01-15",
      status: "active",
      size: 3,
      participants: 2
    },
    {
      id: "room-2",
      name: "Team Photos",
      createdAt: "2024-01-14",
      status: "completed",
      size: 15,
      participants: 5
    }
  ]);

  const handleLogout = async () => {
    try {
      await logout();
      setShowLogoutDialog(false);
      navigate("/");
      toast({
        title: "Logged out successfully",
        description: "You have been signed out of your account",
        variant: "success"
      });
    } catch (error) {
      toast({
        title: "Logout failed",
        description: "There was an error signing you out. Please try again.",
        variant: "danger",
      });
    }
  };

  const handleCreateRoom = () => {
    // Generate a random room ID
    const roomId = Math.random().toString(36).substring(2, 8).toUpperCase();
    navigate(`/room/${roomId}`);
  };

  const createRoom = () => {
    toast({
      title: "Room created!",
      description: "Your secure sharing room is ready.",
      variant: "success"
    });
  };

  const stats = [
    {
      icon: Upload,
      title: "Files Shared",
      value: "47",
      change: "+12%",
      color: "text-primary"
    },
    {
      icon: Download,
      title: "Files Received",
      value: "23",
      change: "+8%",
      color: "text-accent"
    },
    {
      icon: Shield,
      title: "Secure Transfers",
      value: "100%",
      change: "Always",
      color: "text-success"
    },
    {
      icon: Users,
      title: "Active Rooms",
      value: "3",
      change: "+1",
      color: "text-warning"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-hero">
      {/* Header */}
      <header className="border-b border-border/50 bg-background/80 backdrop-blur-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center space-x-2 hover:opacity-80 transition-opacity">
              <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
                <Shield className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                SecureShare
              </span>
            </Link>

            <div className="flex items-center space-x-4">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowLogoutDialog(true)}
                disabled={isLoading}
              >
                <LogOut className="w-4 h-4 mr-2" />
                Sign Out
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">
            Welcome back, <span className="bg-gradient-primary bg-clip-text text-transparent">{user?.name || 'User'}</span>
          </h1>
          <p className="text-muted-foreground">
            Manage your secure file sharing rooms and track your transfers
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <Card key={index} className="bg-card/50 border-border/50 hover:shadow-glow transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-muted-foreground text-sm">{stat.title}</p>
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <p className={`text-sm ${stat.color}`}>{stat.change}</p>
                  </div>
                  <div className={`w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center shadow-glow`}>
                    <stat.icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Quick Actions */}
          <div className="lg:col-span-1">
            <Card className="bg-card/50 border-border/50 mb-6">
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
                <CardDescription>
                  Start sharing files securely in seconds
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button
                  onClick={handleCreateRoom}
                  className="w-full bg-gradient-primary text-primary-foreground hover:opacity-90 shadow-primary"
                >
                  <Plus className="w-5 h-5 mr-2" />
                  Create New Room
                </Button>
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => navigate("/join-room")}
                >
                  <Share2 className="w-5 h-5 mr-2" />
                  Join Room
                </Button>
              </CardContent>
            </Card>

            {/* Security Status */}
            <Card className="bg-card/50 border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Shield className="w-5 h-5 mr-2 text-success" />
                  Security Status
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Encryption</span>
                    <span className="text-success text-sm font-medium">Active</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Blockchain Logging</span>
                    <span className="text-success text-sm font-medium">Enabled</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">P2P Connection</span>
                    <span className="text-success text-sm font-medium">Secure</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Recent Rooms */}
          <div className="lg:col-span-2">
            <Card className="bg-card/50 border-border/50">
              <CardHeader>
                <CardTitle>Recent Sharing Rooms</CardTitle>
                <CardDescription>
                  Your latest file sharing activities
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {rooms.map((room) => (
                    <div key={room.id} className="flex items-center justify-between p-4 bg-secondary/50 rounded-lg border border-border/50">
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
                          <Share2 className="w-5 h-5 text-primary-foreground" />
                        </div>
                        <div>
                          <h4 className="font-medium">{room.name}</h4>
                          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                            <span className="flex items-center">
                              <Clock className="w-4 h-4 mr-1" />
                              {room.createdAt}
                            </span>
                            <span>{room.size}MB</span>
                            <span>{room.participants} participants</span>
                          </div>
                        </div>
                      </div>
                      {/* <div className="flex items-center space-x-2">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${room.status === 'active'
                            ? 'bg-success/20 text-success'
                            : 'bg-muted text-muted-foreground'
                          }`}>
                          {room.status}
                        </span>
                        <Button variant="outline" size="sm">
                          Open
                        </Button>
                      </div> */}
                    </div>
                  ))}
                </div>

                {rooms.length === 0 && (
                  <div className="text-center py-12">
                    <Share2 className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-medium mb-2">No rooms yet</h3>
                    <p className="text-muted-foreground mb-4">
                      Create your first sharing room to get started
                    </p>
                    <Button onClick={createRoom} className="bg-gradient-primary text-primary-foreground hover:opacity-90">
                      <Plus className="w-5 h-5 mr-2" />
                      Create Room
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Logout Confirmation Dialog */}
      <LogoutConfirmDialog
        open={showLogoutDialog}
        onOpenChange={setShowLogoutDialog}
        onConfirm={handleLogout}
        isLoading={isLoading}
      />
    </div>
  );
};

export default Dashboard;
