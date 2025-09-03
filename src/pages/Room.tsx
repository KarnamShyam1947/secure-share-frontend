// import React, { useEffect, useRef, useState } from 'react'
// import { useParams, useNavigate } from 'react-router-dom';
// import { Button } from "@/components/ui/button";
// import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
// import { Progress } from "@/components/ui/progress";
// import { Badge } from "@/components/ui/badge";
// import { Shield, Upload, Download, Users, Copy, ArrowLeft, Wifi, WifiOff, CheckCircle, AlertCircle, Clock, UserPlus } from "lucide-react";
// import { useToast } from "@/hooks/use-toast";

// const Room = () => {
//     const WS_URL = "ws://localhost:8080/signal";
//     const ICE_SERVERS = [
//         { urls: ["stun:stun1.l.google.com:19302", "stun:stun2.l.google.com:19302"] }
//     ];

//     function makePeer(iceServers, onDataChannel) {
//         const pc = new RTCPeerConnection({ iceServers });
//         let dc = null;

//         function createChannel() {
//             console.log("Creating data channel...");
//             dc = pc.createDataChannel("file", {
//                 ordered: true,
//                 maxRetransmits: 3
//             });
//             console.log("Data channel created:", dc);
//             onDataChannel(dc);
//         }
        
//         pc.ondatachannel = (e) => {
//             console.log("Received data channel:", e.channel);
//             onDataChannel(e.channel);
//         };

//         return { pc, createChannel, get dc() { return dc; } };
//     }

//     const { roomId } = useParams();
//     const navigate = useNavigate();
//     const { toast } = useToast();
//     const [wsReady, setWsReady] = useState(false);
//     const [connected, setConnected] = useState(false);
//     const [dataChannelReady, setDataChannelReady] = useState(false);
//     const [link, setLink] = useState("");
//     const [log, setLog] = useState([]);
//     const [roomStatus, setRoomStatus] = useState({ userCount: 0, maxUsers: 2, isFull: false });
//     const [roomError, setRoomError] = useState(null);
//     const wsRef = useRef(null);
//     const { pc, createChannel, dc } = useRef(makePeer(ICE_SERVERS, setupDC)).current;

//     const fileInputRef = useRef(null);
//     const [recvProgress, setRecvProgress] = useState(0);
//     const [recvMax, setRecvMax] = useState(0);
//     const [sendProgress, setSendProgress] = useState(0);
//     const [sendMax, setSendMax] = useState(0);
//     const [downloadLink, setDownloadLink] = useState(null);

//     // receive buffers
//     const recvBuf = useRef([]);
//     const recvMeta = useRef(null);
//     const recvProgressRef = useRef(0);
    
//     function logit(s) { 
//         console.log(s);
//         setLog(l => [s, ...l]); 
//     }

//     function setupDC(channel) {
//         console.log("Setting up data channel:", channel);
//         channel.binaryType = "arraybuffer";
        
//         channel.onopen = () => { 
//             console.log("DataChannel opened!");
//             logit("DataChannel open"); 
//             setDataChannelReady(true);
//         };
        
//         channel.onclose = () => {
//             console.log("DataChannel closed!");
//             logit("DataChannel closed");
//             setDataChannelReady(false);
//         };
        
//         channel.onerror = (error) => {
//             console.error("DataChannel error:", error);
//             logit(`DataChannel error: ${error}`);
//         };
        
//         channel.onmessage = (ev) => {
//             console.log("Received message:", ev.data);
            
//             if (typeof ev.data === "string") {
//                 try {
//                     const meta = JSON.parse(ev.data);
//                     if (meta.meta) {
//                         console.log("Received file metadata:", meta);
//                         recvMeta.current = { 
//                             name: meta.name, 
//                             type: meta.type || "application/octet-stream", 
//                             size: meta.size 
//                         };
//                         setRecvMax(meta.size); 
//                         setRecvProgress(0);
//                         recvProgressRef.current = 0;
//                         recvBuf.current = [];
//                         logit(`Starting to receive: ${meta.name} (${meta.size} bytes)`);
//                         return;
//                     }
//                 } catch (e) {
//                     console.error("Error parsing JSON:", e);
//                 }
//             }
            
//             const chunk = ev.data;
//             recvBuf.current.push(chunk);
            
//             recvProgressRef.current += chunk.byteLength;
//             const currentProgress = recvProgressRef.current;
//             setRecvProgress(currentProgress);
            
//             console.log(`Received chunk: ${chunk.byteLength} bytes, total: ${currentProgress}/${recvMeta.current?.size}`);
            
//             if (recvMeta.current && currentProgress >= recvMeta.current.size) {
//                 console.log("File transfer complete, preparing download link...");
//                 const blob = new Blob(recvBuf.current, { type: recvMeta.current.type });
//                 const url = URL.createObjectURL(blob);
                
//                 setDownloadLink({
//                     url: url,
//                     name: recvMeta.current.name,
//                     size: recvMeta.current.size
//                 });
                
//                 logit(`✅ Received ${recvMeta.current.name} (${currentProgress} bytes) - Ready to download!`);
                
//                 recvProgressRef.current = 0;
//                 setRecvProgress(0);
//                 setRecvMax(0);
//             }
//         };
//     }

//     // open WS
//     useEffect(() => {
//         console.log("Connecting to WebSocket:", WS_URL);
//         const ws = new WebSocket(WS_URL);
//         wsRef.current = ws;
        
//         ws.onopen = () => {
//             console.log("WebSocket connected");
//             setWsReady(true);
//             setLink(window.location.href);
//             logit("WebSocket connected");
//         };

//         window.addEventListener('beforeunload', () => {
//             console.log("Page unloading, closing WebSocket");
//             if (ws.readyState === WebSocket.OPEN) {
//                 ws.close();
//             }
//         });

//         ws.onerror = (e) => {
//             console.error("WS error", e);
//             logit("WebSocket error");
//         };
        
//         ws.onmessage = async (e) => {
//             const msg = JSON.parse(e.data);
//             console.log("Received signaling message:", msg);
            
//             // Handle error messages
//             if (msg.type === "error") {
//                 console.error("WebSocket error:", msg);
//                 if (msg.errorType === "ROOM_FULL") {
//                     setRoomError({
//                         type: "ROOM_FULL",
//                         message: msg.message
//                     });
//                     logit("❌ " + msg.message);
//                     toast({
//                         title: "Room is Full",
//                         description: msg.message,
//                         variant: "danger"
//                     });
//                     return;
//                 }
//                 logit("Error: " + msg.message);
//                 toast({
//                     title: "Connection Error",
//                     description: msg.message,
//                     variant: "danger"
//                 });
//                 return;
//             }
            
//             // Handle room status updates
//             if (msg.type === "room_status") {
//                 console.log("Room status update:", msg);
//                 setRoomStatus({
//                     userCount: msg.userCount,
//                     maxUsers: msg.maxUsers,
//                     isFull: msg.isFull
//                 });
//                 logit(`👥 Room status: ${msg.userCount}/${msg.maxUsers} users`);
                
//                 if (msg.isFull && msg.userCount === 2) {
//                     toast({
//                         title: "Room Ready!",
//                         description: "Both users are now connected. You can start sharing files.",
//                         variant: "success"
//                     });
//                 }
//                 return;
//             }
            
//             if (msg.room !== roomId) {
//                 console.log("Message not for our room, ignoring");
//                 return;
//             }
            
//             if (msg.type === "offer") {
//                 console.log("Received offer, creating answer...");
//                 logit("Received offer");
//                 await pc.setRemoteDescription(msg);
//                 const answer = await pc.createAnswer();
//                 await pc.setLocalDescription(answer);
//                 send({ room: roomId, ...answer });
//                 console.log("Answer sent");
//             } else if (msg.type === "answer") {
//                 console.log("Received answer");
//                 logit("Received answer");
//                 await pc.setRemoteDescription(msg);
//             } else if (msg.type === "candidate") {
//                 console.log("Received ICE candidate");
//                 await pc.addIceCandidate(msg.candidate);
//             }
//         };
        
//         ws.onclose = () => {
//             console.log("WebSocket closed");
//             setWsReady(false);
//             logit("WebSocket closed");
//         };
        
//         return () => {
//             console.log("Cleaning up WebSocket");
//             ws.close();
//         };
//     }, [roomId, pc, toast]);

//     // ICE candidates
//     useEffect(() => {
//         pc.onicecandidate = (e) => {
//             if (e.candidate) {
//                 console.log("Sending ICE candidate:", e.candidate);
//                 send({ room: roomId, type: "candidate", candidate: e.candidate });
//             } else {
//                 console.log("ICE gathering complete");
//             }
//         };
        
//         pc.onconnectionstatechange = () => {
//             console.log("Connection state changed:", pc.connectionState);
//             setConnected(pc.connectionState === "connected");
//             logit(`PC state: ${pc.connectionState}`);
//         };
        
//         pc.ondatachannel = (event) => {
//             console.log("Received data channel from remote peer:", event.channel);
//             setupDC(event.channel);
//         };
        
//         const t = setTimeout(async () => {
//             console.log("Attempting to create offer (initiator)...");
//             logit("Creating offer as initiator");
            
//             if (!dc) {
//                 console.log("No data channel exists, creating one...");
//                 createChannel();
//             }
            
//             try {
//                 const offer = await pc.createOffer();
//                 await pc.setLocalDescription(offer);
//                 send({ room: roomId, ...offer });
//                 console.log("Offer created and sent");
//             } catch (error) {
//                 console.error("Error creating offer:", error);
//                 logit(`Error creating offer: ${error.message}`);
//             }
//         }, 500);
        
//         return () => clearTimeout(t);
//         // eslint-disable-next-line react-hooks/exhaustive-deps
//     }, []);

//     function send(obj) { 
//         if (wsRef.current?.readyState === WebSocket.OPEN) {
//             console.log("Sending via WebSocket:", obj);
//             wsRef.current.send(JSON.stringify(obj)); 
//         } else {
//             console.error("WebSocket not ready, cannot send:", obj);
//         }
//     }

//     function handleCopyLink() {
//         navigator.clipboard.writeText(link);
//         toast({
//             title: "Link copied!",
//             description: "Share this link with others to join the room",
//             variant: "success"
//         });
//     }

//     function handleDownload() {
//         if (downloadLink) {
//             const a = document.createElement("a");
//             a.href = downloadLink.url;
//             a.download = downloadLink.name;
//             a.click();
            
//             URL.revokeObjectURL(downloadLink.url);
//             setDownloadLink(null);
//             logit(`Downloaded ${downloadLink.name}`);
            
//             toast({
//                 title: "File downloaded!",
//                 description: `${downloadLink.name} has been saved to your device`,
//                 variant: "success"
//             });
//         }
//     }

//     function formatFileSize(bytes) {
//         if (bytes === 0) return '0 Bytes';
//         const k = 1024;
//         const sizes = ['Bytes', 'KB', 'MB', 'GB'];
//         const i = Math.floor(Math.log(bytes) / Math.log(k));
//         return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
//     }

//     async function sendFile() {
//         const f = fileInputRef.current?.files?.[0];
//         if (!f) {
//             toast({
//                 title: "No file selected",
//                 description: "Please select a file first",
//                 variant: "danger"
//             });
//             return;
//         }
        
//         if (!dc) {
//             toast({
//                 title: "Connection not ready",
//                 description: "Data channel not available",
//                 variant: "danger"
//             });
//             return;
//         }
        
//         if (dc.readyState !== "open") {
//             toast({
//                 title: "Connection not ready",
//                 description: `Data channel not open. Current state: ${dc.readyState}`,
//                 variant: "danger"
//             });
//             return;
//         }
        
//         console.log("Starting file send:", f.name, f.size, "bytes");
//         logit(`Sending ${f.name} (${f.size} bytes)`);
        
//         try {
//             const metadata = { meta: true, name: f.name, type: f.type, size: f.size };
//             console.log("Sending metadata:", metadata);
//             dc.send(JSON.stringify(metadata));
            
//             setSendMax(f.size);
//             setSendProgress(0);
            
//             const chunkSize = 16 * 1024;
//             let offset = 0;
            
//             const sendChunk = async () => {
//                 return new Promise((resolve) => {
//                     const checkBuffer = () => {
//                         if (dc.bufferedAmount < 65536) {
//                             const slice = f.slice(offset, offset + chunkSize);
//                             slice.arrayBuffer().then(buffer => {
//                                 if (dc.readyState !== "open") {
//                                     console.error("Data channel closed during transfer");
//                                     logit("Transfer failed: Data channel closed");
//                                     resolve(false);
//                                     return;
//                                 }
                                
//                                 dc.send(buffer);
//                                 offset += buffer.byteLength;
//                                 setSendProgress(offset);
                                
//                                 console.log(`Sent chunk: ${buffer.byteLength} bytes, total: ${offset}/${f.size}, buffered: ${dc.bufferedAmount}`);
                                
//                                 if (offset >= f.size) {
//                                     resolve(true);
//                                 } else {
//                                     setTimeout(sendChunk, 0);
//                                 }
//                             });
//                         } else {
//                             console.log(`Buffer full (${dc.bufferedAmount} bytes), waiting...`);
//                             setTimeout(checkBuffer, 10);
//                         }
//                     };
//                     checkBuffer();
//                 });
//             };
            
//             await sendChunk();
            
//             logit(`Sent ${f.name} successfully`);
//             console.log("File send complete");
            
//             toast({
//                 title: "File sent successfully!",
//                 description: `${f.name} has been transferred`,
//                 variant: "success"
//             });
//         } catch (error) {
//             console.error("Error sending file:", error);
//             logit(`Send error: ${error.message}`);
//             toast({
//                 title: "Transfer failed",
//                 description: error.message,
//                 variant: "danger"
//             });
//         }
//     }

//     const getConnectionStatus = () => {
//         if (!roomStatus.isFull) {
//             return { text: `Waiting for second user to join... (${roomStatus.userCount}/${roomStatus.maxUsers})`, icon: UserPlus, variant: "warning" };
//         } else if (connected && dataChannelReady) {
//             return { text: "Ready to transfer files", icon: CheckCircle, variant: "success" };
//         } else if (connected) {
//             return { text: "Peer connected, waiting for data channel...", icon: Clock, variant: "warning" };
//         } else if (wsReady) {
//             return { text: "Waiting for peer connection...", icon: Clock, variant: "warning" };
//         } else {
//             return { text: "Connecting...", icon: AlertCircle, variant: "destructive" };
//         }
//     };

//     const status = getConnectionStatus();
//     const StatusIcon = status.icon;

//     return (
//         <div className="min-h-screen bg-gradient-hero">
//             {/* Header */}
//             <header className="border-b border-border/50 bg-background/80 backdrop-blur-lg">
//                 <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//                     <div className="flex items-center justify-between h-16">
//                         <div className="flex items-center space-x-2">
//                             <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
//                                 <Shield className="w-5 h-5 text-primary-foreground" />
//                             </div>
//                             <span className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">
//                                 SecureShare
//                             </span>
//                         </div>
                        
//                         <Button 
//                             variant="outline" 
//                             size="sm"
//                             onClick={() => navigate("/dashboard")}
//                         >
//                             <ArrowLeft className="w-4 h-4 mr-2" />
//                             Back to Dashboard
//                         </Button>
//                     </div>
//                 </div>
//             </header>

//             <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
//                 {/* Room Header */}
//                 <div className="text-center mb-8">
//                     <div className="w-20 h-20 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-6 shadow-glow">
//                         <Users className="w-10 h-10 text-primary-foreground" />
//                     </div>
//                     <h1 className="text-3xl font-bold mb-2">
//                         Room <span className="bg-gradient-primary bg-clip-text text-transparent">{roomId}</span>
//                     </h1>
//                     <p className="text-muted-foreground text-lg">
//                         Secure peer-to-peer file sharing room
//                     </p>
//                 </div>

//                 {/* Room Full Error */}
//                 {roomError && roomError.type === "ROOM_FULL" && (
//                     <Card className="bg-destructive/10 border-destructive/20 shadow-glow mb-8">
//                         <CardHeader className="text-center">
//                             <CardTitle className="flex items-center justify-center text-destructive">
//                                 <AlertCircle className="w-6 h-6 mr-2" />
//                                 Room is Full!
//                             </CardTitle>
//                             <CardDescription className="text-destructive/80">
//                                 {roomError.message}
//                             </CardDescription>
//                         </CardHeader>
//                         <CardContent className="text-center">
//                             <p className="text-muted-foreground mb-4">
//                                 Please try creating a new room or wait for someone to leave.
//                             </p>
//                             <Button 
//                                 onClick={() => navigate("/dashboard")}
//                                 className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
//                             >
//                                 Create New Room
//                             </Button>
//                         </CardContent>
//                     </Card>
//                 )}

//                 {!roomError && (
//                     <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
//                         {/* Room Status */}
//                         <Card className="bg-card/50 border-border/50 shadow-glow">
//                             <CardHeader>
//                                 <CardTitle className="flex items-center">
//                                     <Users className="w-5 h-5 mr-2 text-primary" />
//                                     Room Status
//                                 </CardTitle>
//                             </CardHeader>
//                             <CardContent>
//                                 <div className="space-y-4">
//                                     <div className={`p-4 rounded-lg border ${
//                                         roomStatus.isFull 
//                                             ? 'bg-success/10 border-success/20' 
//                                             : 'bg-warning/10 border-warning/20'
//                                     }`}>
//                                         <div className="flex items-center justify-between mb-2">
//                                             <span className="font-medium">
//                                                 👥 {roomStatus.userCount}/{roomStatus.maxUsers} users connected
//                                             </span>
//                                             <Badge variant={roomStatus.isFull ? "success" : "secondary"}>
//                                                 {roomStatus.isFull ? '✅ READY' : '⏳ WAITING'}
//                                             </Badge>
//                                         </div>
//                                         <p className="text-sm text-muted-foreground">
//                                             {roomStatus.isFull 
//                                                 ? "Both users are connected. You can now share files securely."
//                                                 : "Waiting for another user to join the room."
//                                             }
//                                         </p>
//                                     </div>
//                                 </div>
//                             </CardContent>
//                         </Card>

//                         {/* Share Link */}
//                         {!roomStatus.isFull && (
//                             <Card className="bg-card/50 border-border/50 shadow-glow">
//                                 <CardHeader>
//                                     <CardTitle className="flex items-center">
//                                         <Copy className="w-5 h-5 mr-2 text-primary" />
//                                         Share Room Link
//                                     </CardTitle>
//                                     <CardDescription>
//                                         Share this link with others to join the room
//                                     </CardDescription>
//                                 </CardHeader>
//                                 <CardContent>
//                                     <div className="flex items-center space-x-2">
//                                         <code className="flex-1 p-3 bg-secondary/50 rounded-md text-sm break-all">
//                                             {link}
//                                         </code>
//                                         <Button onClick={handleCopyLink} size="sm">
//                                             <Copy className="w-4 h-4" />
//                                         </Button>
//                                     </div>
//                                 </CardContent>
//                             </Card>
//                         )}

//                         {/* Connection Status */}
//                         <Card className="bg-card/50 border-border/50 shadow-glow">
//                             <CardHeader>
//                                 <CardTitle className="flex items-center">
//                                     <StatusIcon className="w-5 h-5 mr-2 text-primary" />
//                                     Connection Status
//                                 </CardTitle>
//                             </CardHeader>
//                             <CardContent>
//                                 <div className="space-y-3">
//                                     <div className="flex items-center justify-between">
//                                         <span className="text-sm">WebSocket</span>
//                                         <Badge variant={wsReady ? "success" : "destructive"}>
//                                             {wsReady ? <Wifi className="w-3 h-3 mr-1" /> : <WifiOff className="w-3 h-3 mr-1" />}
//                                             {wsReady ? "Connected" : "Disconnected"}
//                                         </Badge>
//                                     </div>
//                                     <div className="flex items-center justify-between">
//                                         <span className="text-sm">Peer Connection</span>
//                                         <Badge variant={connected ? "success" : "secondary"}>
//                                             {connected ? "Connected" : "Waiting"}
//                                         </Badge>
//                                     </div>
//                                     <div className="flex items-center justify-between">
//                                         <span className="text-sm">Data Channel</span>
//                                         <Badge variant={dataChannelReady ? "success" : "secondary"}>
//                                             {dataChannelReady ? "Ready" : "Not Ready"}
//                                         </Badge>
//                                     </div>
//                                     <div className="pt-2 border-t border-border/50">
//                                         <p className="text-sm text-muted-foreground">
//                                             {status.text}
//                                         </p>
//                                     </div>
//                                 </div>
//                             </CardContent>
//                         </Card>

//                         {/* File Upload */}
//                         <Card className="bg-card/50 border-border/50 shadow-glow">
//                             <CardHeader>
//                                 <CardTitle className="flex items-center">
//                                     <Upload className="w-5 h-5 mr-2 text-primary" />
//                                     Send File
//                                 </CardTitle>
//                                 <CardDescription>
//                                     Select a file to share with connected peers
//                                 </CardDescription>
//                             </CardHeader>
//                             <CardContent className="space-y-4">
//                                 <input 
//                                     type="file" 
//                                     ref={fileInputRef}
//                                     className="w-full p-3 border border-border/50 rounded-md bg-background/50 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-medium file:bg-primary file:text-primary-foreground hover:file:bg-primary/90"
//                                 />
//                                 <Button 
//                                     onClick={sendFile}
//                                     disabled={!wsReady || !dataChannelReady || !roomStatus.isFull}
//                                     className="w-full bg-gradient-primary text-primary-foreground hover:opacity-90"
//                                     size="lg"
//                                 >
//                                     <Upload className="w-5 h-5 mr-2" />
//                                     Send File
//                                 </Button>
//                                 {!roomStatus.isFull && (
//                                     <p className="text-sm text-muted-foreground text-center">
//                                         File transfer available when both users are connected
//                                     </p>
//                                 )}
//                                 {sendMax > 0 && (
//                                     <div className="space-y-2">
//                                         <div className="flex justify-between text-sm">
//                                             <span>Sending...</span>
//                                             <span>{formatFileSize(sendProgress)} / {formatFileSize(sendMax)}</span>
//                                         </div>
//                                         <Progress value={(sendProgress / sendMax) * 100} className="h-2" />
//                                     </div>
//                                 )}
//                             </CardContent>
//                         </Card>

//                         {/* File Receive */}
//                         <Card className="bg-card/50 border-border/50 shadow-glow">
//                             <CardHeader>
//                                 <CardTitle className="flex items-center">
//                                     <Download className="w-5 h-5 mr-2 text-primary" />
//                                     Receive File
//                                 </CardTitle>
//                                 <CardDescription>
//                                     Files sent to you will appear here
//                                 </CardDescription>
//                             </CardHeader>
//                             <CardContent className="space-y-4">
//                                 {recvMax > 0 && (
//                                     <div className="space-y-2">
//                                         <div className="flex justify-between text-sm">
//                                             <span>Receiving...</span>
//                                             <span>{formatFileSize(recvProgress)} / {formatFileSize(recvMax)}</span>
//                                         </div>
//                                         <Progress value={(recvProgress / recvMax) * 100} className="h-2" />
//                                     </div>
//                                 )}
                                
//                                 {downloadLink && (
//                                     <div className="p-4 bg-success/10 border border-success/20 rounded-lg">
//                                         <div className="flex items-start justify-between mb-3">
//                                             <div>
//                                                 <h4 className="font-medium text-success">📁 File received successfully!</h4>
//                                                 <p className="text-sm text-muted-foreground">{downloadLink.name}</p>
//                                                 <p className="text-sm text-success">{formatFileSize(downloadLink.size)}</p>
//                                             </div>
//                                         </div>
//                                         <Button 
//                                             onClick={handleDownload}
//                                             className="w-full bg-success text-success-foreground hover:bg-success/90"
//                                         >
//                                             <Download className="w-4 h-4 mr-2" />
//                                             Download File
//                                         </Button>
//                                     </div>
//                                 )}
                                
//                                 {!recvMax && !downloadLink && (
//                                     <div className="text-center py-8 text-muted-foreground">
//                                         <Download className="w-8 h-8 mx-auto mb-2 opacity-50" />
//                                         <p>No files received yet</p>
//                                     </div>
//                                 )}
//                             </CardContent>
//                         </Card>
//                     </div>
//                 )}

//                 {/* Debug Log */}
//                 <Card className="mt-8 bg-card/50 border-border/50 shadow-glow">
//                     <CardHeader>
//                         <CardTitle className="flex items-center">
//                             <AlertCircle className="w-5 h-5 mr-2 text-primary" />
//                             Debug Log
//                         </CardTitle>
//                         <CardDescription>
//                             Real-time connection and transfer events
//                         </CardDescription>
//                     </CardHeader>
//                     <CardContent>
//                         <div className="bg-secondary/20 rounded-lg p-4 max-h-64 overflow-y-auto">
//                             <pre className="text-xs text-muted-foreground whitespace-pre-wrap font-mono">
//                                 {log.length > 0 ? log.join("\n") : "No events yet..."}
//                             </pre>
//                         </div>
//                     </CardContent>
//                 </Card>
//             </div>
//         </div>
//     );
// }

// export default Room;

import React, { useEffect, useRef, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Shield, Upload, Download, Users, Copy, ArrowLeft, Wifi, WifiOff, CheckCircle, AlertCircle, Clock, UserPlus } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";

const Room = () => {
    const WS_URL = "ws://localhost:8080/signal";
    const ICE_SERVERS = [
        { urls: ["stun:stun1.l.google.com:19302", "stun:stun2.l.google.com:19302"] }
    ];

    function makePeer(iceServers, onDataChannel) {
        const pc = new RTCPeerConnection({ iceServers });
        let dc = null;

        function createChannel() {
            console.log("Creating data channel...");
            dc = pc.createDataChannel("file", {
                ordered: true,
                maxRetransmits: 3
            });
            console.log("Data channel created:", dc);
            onDataChannel(dc);
        }
        
        pc.ondatachannel = (e) => {
            console.log("Received data channel:", e.channel);
            onDataChannel(e.channel);
        };

        return { pc, createChannel, get dc() { return dc; } };
    }

    const { roomId } = useParams();
    const navigate = useNavigate();
    const { toast } = useToast();
    const { user } = useAuth();
    const [wsReady, setWsReady] = useState(false);
    const [connected, setConnected] = useState(false);
    const [dataChannelReady, setDataChannelReady] = useState(false);
    const [link, setLink] = useState("");
    const [log, setLog] = useState([]);
    const [roomStatus, setRoomStatus] = useState({ 
        userCount: 0, 
        maxUsers: 2, 
        isFull: false, 
        users: [] 
    });
    const [roomError, setRoomError] = useState(null);
    const [connectedUsers, setConnectedUsers] = useState([]);
    const wsRef = useRef(null);
    const { pc, createChannel, dc } = useRef(makePeer(ICE_SERVERS, setupDC)).current;

    const fileInputRef = useRef(null);
    const [recvProgress, setRecvProgress] = useState(0);
    const [recvMax, setRecvMax] = useState(0);
    const [sendProgress, setSendProgress] = useState(0);
    const [sendMax, setSendMax] = useState(0);
    const [downloadLink, setDownloadLink] = useState(null);

    // receive buffers
    const recvBuf = useRef([]);
    const recvMeta = useRef(null);
    const recvProgressRef = useRef(0);
    
    function logit(s) { 
        console.log(s);
        setLog(l => [s, ...l]); 
    }

    // Function to get current username
    function getCurrentUsername() {
        return user?.name || user?.email?.split('@')[0] || "Current User";
    }

    // Function to get the other user's name
    function getOtherUserName() {
        if (connectedUsers.length === 2) {
            const currentUser = getCurrentUsername();
            const otherUser = connectedUsers.find(u => u.username !== currentUser);
            return otherUser ? otherUser.username : "Other User";
        }
        return "Waiting for user...";
    }

    // Function to format join time
    function formatJoinTime(timestamp) {
        const date = new Date(timestamp);
        return date.toLocaleTimeString();
    }
    function setupDC(channel) {
        console.log("Setting up data channel:", channel);
        channel.binaryType = "arraybuffer";
        
        channel.onopen = () => { 
            console.log("DataChannel opened!");
            logit("DataChannel open"); 
            setDataChannelReady(true);
        };
        
        channel.onclose = () => {
            console.log("DataChannel closed!");
            logit("DataChannel closed");
            setDataChannelReady(false);
        };
        
        channel.onerror = (error) => {
            console.error("DataChannel error:", error);
            logit(`DataChannel error: ${error}`);
        };
        
        channel.onmessage = (ev) => {
            console.log("Received message:", ev.data);
            
            if (typeof ev.data === "string") {
                try {
                    const meta = JSON.parse(ev.data);
                    if (meta.meta) {
                        console.log("Received file metadata:", meta);
                        recvMeta.current = { 
                            name: meta.name, 
                            type: meta.type || "application/octet-stream", 
                            size: meta.size 
                        };
                        setRecvMax(meta.size); 
                        setRecvProgress(0);
                        recvProgressRef.current = 0;
                        recvBuf.current = [];
                        logit(`Starting to receive: ${meta.name} (${meta.size} bytes)`);
                        return;
                    }
                } catch (e) {
                    console.error("Error parsing JSON:", e);
                }
            }
            
            const chunk = ev.data;
            recvBuf.current.push(chunk);
            
            recvProgressRef.current += chunk.byteLength;
            const currentProgress = recvProgressRef.current;
            setRecvProgress(currentProgress);
            
            console.log(`Received chunk: ${chunk.byteLength} bytes, total: ${currentProgress}/${recvMeta.current?.size}`);
            
            if (recvMeta.current && currentProgress >= recvMeta.current.size) {
                console.log("File transfer complete, preparing download link...");
                const blob = new Blob(recvBuf.current, { type: recvMeta.current.type });
                const url = URL.createObjectURL(blob);
                
                setDownloadLink({
                    url: url,
                    name: recvMeta.current.name,
                    size: recvMeta.current.size
                });
                
                logit(`✅ Received ${recvMeta.current.name} (${currentProgress} bytes) - Ready to download!`);
                
                recvProgressRef.current = 0;
                setRecvProgress(0);
                setRecvMax(0);
            }
        };
    }

    // open WS
    useEffect(() => {
        console.log("Connecting to WebSocket:", WS_URL);
        const ws = new WebSocket(WS_URL);
        wsRef.current = ws;
        
        ws.onopen = () => {
            console.log("WebSocket connected");
            setWsReady(true);
            setLink(window.location.href);
            logit("WebSocket connected");
        };

        window.addEventListener('beforeunload', () => {
            console.log("Page unloading, closing WebSocket");
            if (ws.readyState === WebSocket.OPEN) {
                ws.close();
            }
        });

        ws.onerror = (e) => {
            console.error("WS error", e);
            logit("WebSocket error");
        };
        
        ws.onmessage = async (e) => {
            const msg = JSON.parse(e.data);
            console.log("Received signaling message:", msg);
            
            // Handle error messages
            if (msg.type === "error") {
                console.error("WebSocket error:", msg);
                if (msg.errorType === "ROOM_FULL") {
                    setRoomError({
                        type: "ROOM_FULL",
                        message: msg.message
                    });
                    logit("❌ " + msg.message);
                    toast({
                        title: "Room is Full",
                        description: msg.message,
                        variant: "danger"
                    });
                    return;
                }
                logit("Error: " + msg.message);
                toast({
                    title: "Connection Error",
                    description: msg.message,
                    variant: "danger"
                });
                return;
            }
            
            // Handle room status updates
            if (msg.type === "room_status") {
                console.log("Room status update:", msg);
                setRoomStatus({
                    userCount: msg.userCount,
                    maxUsers: msg.maxUsers,
                    isFull: msg.isFull,
                    users: msg.users || []
                });
                setConnectedUsers(msg.users || []);
                
                // Log user information
                const userNames = (msg.users || []).map(u => u.username).join(", ");
                logit(`👥 Room status: ${msg.userCount}/${msg.maxUsers} users${userNames ? ` (${userNames})` : ''}`);
                
                // Show peer connection info when room is full
                if (msg.isFull && msg.users && msg.users.length === 2) {
                    const otherUser = msg.users.find(u => u.username !== getCurrentUsername());
                    if (otherUser) {
                        logit(`🤝 Connected with: ${otherUser.username}`);
                    }
                    toast({
                        title: "Room Ready!",
                        description: "Both users are now connected. You can start sharing files.",
                        variant: "success"
                    });
                }
                return;
            }
            
            if (msg.room !== roomId) {
                console.log("Message not for our room, ignoring");
                return;
            }
            
            if (msg.type === "offer") {
                console.log("Received offer, creating answer...");
                logit("Received offer");
                await pc.setRemoteDescription(msg);
                const answer = await pc.createAnswer();
                await pc.setLocalDescription(answer);
                send({ room: roomId, ...answer });
                console.log("Answer sent");
            } else if (msg.type === "answer") {
                console.log("Received answer");
                logit("Received answer");
                await pc.setRemoteDescription(msg);
            } else if (msg.type === "candidate") {
                console.log("Received ICE candidate");
                await pc.addIceCandidate(msg.candidate);
            }
        };
        
        ws.onclose = () => {
            console.log("WebSocket closed");
            setWsReady(false);
            logit("WebSocket closed");
        };
        
        return () => {
            console.log("Cleaning up WebSocket");
            ws.close();
        };
    }, [roomId, pc, toast]);

    // ICE candidates
    useEffect(() => {
        pc.onicecandidate = (e) => {
            if (e.candidate) {
                console.log("Sending ICE candidate:", e.candidate);
                send({ room: roomId, type: "candidate", candidate: e.candidate });
            } else {
                console.log("ICE gathering complete");
            }
        };
        
        pc.onconnectionstatechange = () => {
            console.log("Connection state changed:", pc.connectionState);
            setConnected(pc.connectionState === "connected");
            logit(`PC state: ${pc.connectionState}`);
        };
        
        pc.ondatachannel = (event) => {
            console.log("Received data channel from remote peer:", event.channel);
            setupDC(event.channel);
        };
        
        const t = setTimeout(async () => {
            console.log("Attempting to create offer (initiator)...");
            logit("Creating offer as initiator");
            
            if (!dc) {
                console.log("No data channel exists, creating one...");
                createChannel();
            }
            
            try {
                const offer = await pc.createOffer();
                await pc.setLocalDescription(offer);
                send({ room: roomId, ...offer });
                console.log("Offer created and sent");
            } catch (error) {
                console.error("Error creating offer:", error);
                logit(`Error creating offer: ${error.message}`);
            }
        }, 500);
        
        return () => clearTimeout(t);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    function send(obj) { 
        if (wsRef.current?.readyState === WebSocket.OPEN) {
            console.log("Sending via WebSocket:", obj);
            wsRef.current.send(JSON.stringify(obj)); 
        } else {
            console.error("WebSocket not ready, cannot send:", obj);
        }
    }

    function handleCopyLink() {
        navigator.clipboard.writeText(link);
        toast({
            title: "Link copied!",
            description: "Share this link with others to join the room",
            variant: "success"
        });
    }

    function handleDownload() {
        if (downloadLink) {
            const a = document.createElement("a");
            a.href = downloadLink.url;
            a.download = downloadLink.name;
            a.click();
            
            URL.revokeObjectURL(downloadLink.url);
            setDownloadLink(null);
            logit(`Downloaded ${downloadLink.name}`);
            
            toast({
                title: "File downloaded!",
                description: `${downloadLink.name} has been saved to your device`,
                variant: "success"
            });
        }
    }

    function formatFileSize(bytes) {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    }

    // Function to get current username
    // function getCurrentUsername() {
    //     return user?.name || user?.email?.split('@')[0] || "Current User";
    // }

    // // Function to get the other user's name
    // function getOtherUserName() {
    //     if (connectedUsers.length === 2) {
    //         const currentUser = getCurrentUsername();
    //         const otherUser = connectedUsers.find(u => u.username !== currentUser);
    //         return otherUser ? otherUser.username : "Other User";
    //     }
    //     return "Waiting for user...";
    // }

    // Function to format join time
    // function formatJoinTime(timestamp) {
    //     const date = new Date(timestamp);
    //     return date.toLocaleTimeString();
    // }

    async function sendFile() {
        const f = fileInputRef.current?.files?.[0];
        if (!f) {
            toast({
                title: "No file selected",
                description: "Please select a file first",
                variant: "danger"
            });
            return;
        }
        
        if (!dc) {
            toast({
                title: "Connection not ready",
                description: "Data channel not available",
                variant: "danger"
            });
            return;
        }
        
        if (dc.readyState !== "open") {
            toast({
                title: "Connection not ready",
                description: `Data channel not open. Current state: ${dc.readyState}`,
                variant: "danger"
            });
            return;
        }
        
        console.log("Starting file send:", f.name, f.size, "bytes");
        logit(`Sending ${f.name} (${f.size} bytes)`);
        
        try {
            const metadata = { meta: true, name: f.name, type: f.type, size: f.size };
            console.log("Sending metadata:", metadata);
            dc.send(JSON.stringify(metadata));
            
            setSendMax(f.size);
            setSendProgress(0);
            
            const chunkSize = 16 * 1024;
            let offset = 0;
            
            const sendChunk = async () => {
                return new Promise((resolve) => {
                    const checkBuffer = () => {
                        if (dc.bufferedAmount < 65536) {
                            const slice = f.slice(offset, offset + chunkSize);
                            slice.arrayBuffer().then(buffer => {
                                if (dc.readyState !== "open") {
                                    console.error("Data channel closed during transfer");
                                    logit("Transfer failed: Data channel closed");
                                    resolve(false);
                                    return;
                                }
                                
                                dc.send(buffer);
                                offset += buffer.byteLength;
                                setSendProgress(offset);
                                
                                console.log(`Sent chunk: ${buffer.byteLength} bytes, total: ${offset}/${f.size}, buffered: ${dc.bufferedAmount}`);
                                
                                if (offset >= f.size) {
                                    resolve(true);
                                } else {
                                    setTimeout(sendChunk, 0);
                                }
                            });
                        } else {
                            console.log(`Buffer full (${dc.bufferedAmount} bytes), waiting...`);
                            setTimeout(checkBuffer, 10);
                        }
                    };
                    checkBuffer();
                });
            };
            
            await sendChunk();
            
            logit(`Sent ${f.name} successfully`);
            console.log("File send complete");
            
            toast({
                title: "File sent successfully!",
                description: `${f.name} has been transferred`,
                variant: "success"
            });
        } catch (error) {
            console.error("Error sending file:", error);
            logit(`Send error: ${error.message}`);
            toast({
                title: "Transfer failed",
                description: error.message,
                variant: "danger"
            });
        }
    }

    const getConnectionStatus = () => {
        if (!roomStatus.isFull) {
            return { text: `Waiting for second user to join... (${roomStatus.userCount}/${roomStatus.maxUsers})`, icon: UserPlus, variant: "warning" };
        } else if (connected && dataChannelReady) {
            return { text: `Ready to transfer files with ${getOtherUserName()}`, icon: CheckCircle, variant: "success" };
        } else if (connected) {
            return { text: "Peer connected, waiting for data channel...", icon: Clock, variant: "warning" };
        } else if (wsReady) {
            return { text: "Waiting for peer connection...", icon: Clock, variant: "warning" };
        } else {
            return { text: "Connecting...", icon: AlertCircle, variant: "destructive" };
        }
    };

    const status = getConnectionStatus();
    const StatusIcon = status.icon;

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

            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Room Header */}
                <div className="text-center mb-8">
                    <div className="w-20 h-20 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-6 shadow-glow">
                        <Users className="w-10 h-10 text-primary-foreground" />
                    </div>
                    <h1 className="text-3xl font-bold mb-2">
                        Room <span className="bg-gradient-primary bg-clip-text text-transparent">{roomId}</span>
                    </h1>
                    <p className="text-muted-foreground text-lg">
                        Secure peer-to-peer file sharing room
                    </p>
                </div>

                {/* Room Full Error */}
                {roomError && roomError.type === "ROOM_FULL" && (
                    <Card className="bg-destructive/10 border-destructive/20 shadow-glow mb-8">
                        <CardHeader className="text-center">
                            <CardTitle className="flex items-center justify-center text-destructive">
                                <AlertCircle className="w-6 h-6 mr-2" />
                                Room is Full!
                            </CardTitle>
                            <CardDescription className="text-destructive/80">
                                {roomError.message}
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="text-center">
                            <p className="text-muted-foreground mb-4">
                                Please try creating a new room or wait for someone to leave.
                            </p>
                            <Button 
                                onClick={() => navigate("/dashboard")}
                                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                            >
                                Create New Room
                            </Button>
                        </CardContent>
                    </Card>
                )}

                {!roomError && (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {/* Room Status */}
                        <Card className="bg-card/50 border-border/50 shadow-glow">
                            <CardHeader>
                                <CardTitle className="flex items-center">
                                    <Users className="w-5 h-5 mr-2 text-primary" />
                                    Room Status
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    <div className={`p-4 rounded-lg border ${
                                        roomStatus.isFull 
                                            ? 'bg-success/10 border-success/20' 
                                            : 'bg-warning/10 border-warning/20'
                                    }`}>
                                        <div className="flex items-center justify-between mb-2">
                                            <span className="font-medium">
                                                👥 {roomStatus.userCount}/{roomStatus.maxUsers} users connected
                                            </span>
                                            <Badge variant={roomStatus.isFull ? "success" : "secondary"}>
                                                {roomStatus.isFull ? '✅ READY' : '⏳ WAITING'}
                                            </Badge>
                                        </div>
                                        
                                        {/* Connected Users Display */}
                                        {connectedUsers.length > 0 && (
                                            <div className="mb-3">
                                                <p className="text-sm font-medium mb-2">Connected Users:</p>
                                                <div className="space-y-2">
                                                    {connectedUsers.map((user, index) => (
                                                        <div key={index} className="flex items-center justify-between p-2 bg-secondary/30 rounded-md">
                                                            <div className="flex items-center space-x-2">
                                                                <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                                                                    <span className="text-primary-foreground text-xs">👤</span>
                                                                </div>
                                                                <span className="text-sm font-medium">{user.username}</span>
                                                            </div>
                                                            <div className="text-right">
                                                                <div className="text-xs text-muted-foreground font-mono">
                                                                    {user.walletAddress}
                                                                </div>
                                                                <div className="text-xs text-muted-foreground">
                                                                    joined {formatJoinTime(user.joinedAt)}
                                                                </div>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                        
                                        {roomStatus.isFull && (
                                            <div className="text-sm text-success font-medium">
                                                🤝 Ready to transfer files with {getOtherUserName()}!
                                            </div>
                                        )}
                                        
                                        <p className="text-sm text-muted-foreground">
                                            {roomStatus.isFull 
                                                ? "Both users are connected. You can now share files securely."
                                                : "Waiting for another user to join the room."
                                            }
                                        </p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Share Link */}
                        {!roomStatus.isFull && (
                            <Card className="bg-card/50 border-border/50 shadow-glow">
                                <CardHeader>
                                    <CardTitle className="flex items-center">
                                        <Copy className="w-5 h-5 mr-2 text-primary" />
                                        Share Room Link
                                    </CardTitle>
                                    <CardDescription>
                                        Share this link with others to join the room
                                    </CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="flex items-center space-x-2">
                                        <code className="flex-1 p-3 bg-secondary/50 rounded-md text-sm break-all">
                                            {link}
                                        </code>
                                        <Button onClick={handleCopyLink} size="sm">
                                            <Copy className="w-4 h-4" />
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>
                        )}

                        {/* Connection Status */}
                        <Card className="bg-card/50 border-border/50 shadow-glow">
                            <CardHeader>
                                <CardTitle className="flex items-center">
                                    <StatusIcon className="w-5 h-5 mr-2 text-primary" />
                                    Connection Status
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-3">
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm">WebSocket</span>
                                        <Badge variant={wsReady ? "success" : "destructive"}>
                                            {wsReady ? <Wifi className="w-3 h-3 mr-1" /> : <WifiOff className="w-3 h-3 mr-1" />}
                                            {wsReady ? "Connected" : "Disconnected"}
                                        </Badge>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm">Peer Connection</span>
                                        <Badge variant={connected ? "success" : "secondary"}>
                                            {connected ? "Connected" : "Waiting"}
                                        </Badge>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm">Data Channel</span>
                                        <Badge variant={dataChannelReady ? "success" : "secondary"}>
                                            {dataChannelReady ? "Ready" : "Not Ready"}
                                        </Badge>
                                    </div>
                                    <div className="pt-2 border-t border-border/50">
                                        <p className="text-sm text-muted-foreground">
                                            {status.text}
                                        </p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* File Upload */}
                        <Card className="bg-card/50 border-border/50 shadow-glow">
                            <CardHeader>
                                <CardTitle className="flex items-center">
                                    <Upload className="w-5 h-5 mr-2 text-primary" />
                                    Send File
                                </CardTitle>
                                <CardDescription>
                                    Select a file to share with connected peers
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <input 
                                    type="file" 
                                    ref={fileInputRef}
                                    className="w-full p-3 border border-border/50 rounded-md bg-background/50 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-medium file:bg-primary file:text-primary-foreground hover:file:bg-primary/90"
                                />
                                <Button 
                                    onClick={sendFile}
                                    disabled={!wsReady || !dataChannelReady || !roomStatus.isFull}
                                    className="w-full bg-gradient-primary text-primary-foreground hover:opacity-90"
                                    size="lg"
                                >
                                    <Upload className="w-5 h-5 mr-2" />
                                    Send File
                                </Button>
                                {!roomStatus.isFull && (
                                    <p className="text-sm text-muted-foreground text-center">
                                        File transfer available when both users are connected
                                    </p>
                                )}
                                {sendMax > 0 && (
                                    <div className="space-y-2">
                                        <div className="flex justify-between text-sm">
                                            <span>Sending...</span>
                                            <span>{formatFileSize(sendProgress)} / {formatFileSize(sendMax)}</span>
                                        </div>
                                        <Progress value={(sendProgress / sendMax) * 100} className="h-2" />
                                    </div>
                                )}
                            </CardContent>
                        </Card>

                        {/* File Receive */}
                        <Card className="bg-card/50 border-border/50 shadow-glow">
                            <CardHeader>
                                <CardTitle className="flex items-center">
                                    <Download className="w-5 h-5 mr-2 text-primary" />
                                    Receive File
                                </CardTitle>
                                <CardDescription>
                                    Files sent to you will appear here
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                {recvMax > 0 && (
                                    <div className="space-y-2">
                                        <div className="flex justify-between text-sm">
                                            <span>Receiving...</span>
                                            <span>{formatFileSize(recvProgress)} / {formatFileSize(recvMax)}</span>
                                        </div>
                                        <Progress value={(recvProgress / recvMax) * 100} className="h-2" />
                                    </div>
                                )}
                                
                                {downloadLink && (
                                    <div className="p-4 bg-success/10 border border-success/20 rounded-lg">
                                        <div className="flex items-start justify-between mb-3">
                                            <div>
                                                <h4 className="font-medium text-success">📁 File received successfully!</h4>
                                                <p className="text-sm text-muted-foreground">{downloadLink.name}</p>
                                                <p className="text-sm text-success">{formatFileSize(downloadLink.size)}</p>
                                            </div>
                                        </div>
                                        <Button 
                                            onClick={handleDownload}
                                            className="w-full bg-success text-success-foreground hover:bg-success/90"
                                        >
                                            <Download className="w-4 h-4 mr-2" />
                                            Download File
                                        </Button>
                                    </div>
                                )}
                                
                                {!recvMax && !downloadLink && (
                                    <div className="text-center py-8 text-muted-foreground">
                                        <Download className="w-8 h-8 mx-auto mb-2 opacity-50" />
                                        <p>No files received yet</p>
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    </div>
                )}

                {/* Debug Log */}
                <Card className="mt-8 bg-card/50 border-border/50 shadow-glow">
                    <CardHeader>
                        <CardTitle className="flex items-center">
                            <AlertCircle className="w-5 h-5 mr-2 text-primary" />
                            Debug Log
                        </CardTitle>
                        <CardDescription>
                            Real-time connection and transfer events
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="bg-secondary/20 rounded-lg p-4 max-h-64 overflow-y-auto">
                            <pre className="text-xs text-muted-foreground whitespace-pre-wrap font-mono">
                                {log.length > 0 ? log.join("\n") : "No events yet..."}
                            </pre>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}

export default Room;
