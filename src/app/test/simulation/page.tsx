
"use client";

import * as React from "react";
import { useRef, useState, useEffect } from "react";
import { useRouter } from 'next/navigation';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { GameHeader } from "@/components/GameHeader";
import { Mic, MicOff, Video, VideoOff, PhoneOff, PlayCircle, Info } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useToast } from "@/hooks/use-toast";
import { getAnamSessionToken } from "@/ai/flows/generate-html-from-content";

// Define the Anam SDK type. This would typically come from an SDK package.
declare global {
    interface Window {
        Anam: any;
    }
}

export default function SimulationPage() {
  const router = useRouter();
  const videoRef = useRef<HTMLVideoElement>(null);
  const anamVideoRef = useRef<HTMLVideoElement>(null);
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const [isMicOn, setIsMicOn] = useState(true);
  const [isCameraOn, setIsCameraOn] = useState(true);
  const { toast } = useToast();
  const [callState, setCallState] = useState<'intro' | 'active'>('intro');
  const [stream, setStream] = useState<MediaStream | null>(null);
  const anamRef = useRef<any>(null);

  useEffect(() => {
    const script = document.createElement('script');
    script.src = "https://cdn.jsdelivr.net/npm/@anamai/js-sdk@0.2.22/dist/esm/index.js";
    script.type = "module";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  useEffect(() => {
    const getCameraPermission = async () => {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        console.error('Media Devices API not supported');
        setHasCameraPermission(false);
        toast({
          variant: 'destructive',
          title: 'Unsupported Browser',
          description: 'Your browser does not support video calls.',
        });
        return;
      }
      
      try {
        const mediaStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
        setStream(mediaStream);
        setHasCameraPermission(true);
      } catch (error) {
        console.error('Error accessing camera:', error);
        setHasCameraPermission(false);
        toast({
          variant: 'destructive',
          title: 'Camera Access Denied',
          description: 'Please enable camera permissions in your browser settings to use this feature.',
        });
      }
    };

    getCameraPermission();

    return () => {
      stream?.getTracks().forEach(track => track.stop());
      anamRef.current?.hangup();
    }
  }, []);

  useEffect(() => {
    if (callState === 'active' && stream && videoRef.current) {
        videoRef.current.srcObject = stream;
    }
  }, [callState, stream]);

  const handleStartSimulation = async () => {
    if (!hasCameraPermission || !stream) {
       toast({
          variant: 'destructive',
          title: 'Camera Not Ready',
          description: 'Please grant camera access to start the simulation.',
        });
        return;
    }

    setCallState('active');

    try {
        const token = await getAnamSessionToken();
        const anam = new window.Anam.AnamClient(token);
        anamRef.current = anam;

        anam.on("anam-video-track-added", (track: MediaStreamTrack) => {
            if (anamVideoRef.current) {
                const mediaStream = new MediaStream();
                mediaStream.addTrack(track);
                anamVideoRef.current.srcObject = mediaStream;
            }
        });

        await anam.start(stream);
    } catch (error) {
        console.error("Failed to start Anam session:", error);
        toast({
            variant: "destructive",
            title: "Connection Failed",
            description: "Could not connect to the AI persona. Please try again later.",
        });
        setCallState('intro');
    }
  };

  const toggleMic = () => {
      const newIsMicOn = !isMicOn;
      setIsMicOn(newIsMicOn);
      stream?.getAudioTracks().forEach(track => track.enabled = newIsMicOn);
  }

  const toggleCamera = () => {
      const newIsCameraOn = !isCameraOn;
      setIsCameraOn(newIsCameraOn);
      stream?.getVideoTracks().forEach(track => track.enabled = newIsCameraOn);
      if (!newIsCameraOn && videoRef.current) {
        videoRef.current.srcObject = null;
      } else if (newIsCameraOn && videoRef.current && stream) {
        videoRef.current.srcObject = stream;
      }
  }

  const endCall = () => {
    anamRef.current?.hangup();
    router.push('/test/results');
  }

  return (
    <div className="relative">
      <GameHeader />
      <div className="w-full max-w-4xl mx-auto pt-20 px-4">
        {callState === 'intro' ? (
          <Card className="w-full max-w-lg mx-auto">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Info className="text-primary" />
                Meeting Simulation
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                You are about to start a practice session to improve your meeting discussion skills.
              </p>
              <p className="text-muted-foreground">
                You will have a brief, real-time conversation with an AI persona. Click the button below when you're ready to begin.
              </p>
               {hasCameraPermission === false && (
                <Alert variant="destructive" className="mt-4">
                  <AlertTitle>Camera Access Required</AlertTitle>
                  <AlertDescription>
                    Please allow camera access in your browser settings and refresh the page.
                  </AlertDescription>
                </Alert>
              )}
            </CardContent>
            <CardFooter>
              <Button size="lg" onClick={handleStartSimulation} className="w-full" disabled={!hasCameraPermission}>
                <PlayCircle className="mr-2 h-6 w-6" />
                Start Call
              </Button>
            </CardFooter>
          </Card>
        ) : (
          <Card className="w-full mx-auto">
            <CardContent className="p-4 pt-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="aspect-video bg-black rounded-md flex items-center justify-center text-white relative">
                      <video ref={anamVideoRef} id="anam-video-id" className="w-full h-full object-cover rounded-md" autoPlay playsInline />
                      <div className="absolute bottom-2 left-2 bg-black/50 p-1 rounded-md">
                          <p className="text-sm text-white">Sophia (AI)</p>
                      </div>
                  </div>
                  <div className="aspect-video bg-black rounded-md flex items-center justify-center text-white relative">
                      <video ref={videoRef} className="w-full h-full object-cover rounded-md transform -scale-x-100" autoPlay muted playsInline />
                      {!isCameraOn && <div className="absolute inset-0 flex items-center justify-center bg-black/70"><VideoOff className="w-16 h-16 text-gray-400" /></div>}
                       <div className="absolute bottom-2 left-2 bg-black/50 p-1 rounded-md">
                          <p className="text-sm text-white">You</p>
                      </div>
                  </div>
              </div>
            </CardContent>
            <CardFooter className="p-4 flex justify-center items-center gap-4">
              <Button onClick={toggleMic} variant={isMicOn ? "secondary" : "destructive"} size="icon" className="w-14 h-14 rounded-full">
                  {isMicOn ? <Mic /> : <MicOff />}
              </Button>
              <Button onClick={toggleCamera} variant={isCameraOn ? "secondary" : "destructive"} size="icon" className="w-14 h-14 rounded-full">
                  {isCameraOn ? <Video /> : <VideoOff />}
              </Button>
              <Button onClick={endCall} variant="destructive" size="icon" className="w-14 h-14 rounded-full">
                  <PhoneOff />
              </Button>
            </CardFooter>
          </Card>
        )}
      </div>
    </div>
  );
}
