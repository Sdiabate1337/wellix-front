import { useState, useRef, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Camera, X, Flashlight, FlashlightOff, RotateCw, ScanLine, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface CameraInterfaceProps {
  onClose: () => void;
  onCapture: (imageData: string) => void;
}

const CameraInterface = ({ onClose, onCapture }: CameraInterfaceProps) => {
  const [isActive, setIsActive] = useState(false);
  const [isFlashOn, setIsFlashOn] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [facingMode, setFacingMode] = useState<"user" | "environment">("environment");
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { toast } = useToast();

  const startCamera = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { 
          facingMode,
          width: { ideal: 1920 },
          height: { ideal: 1080 }
        }
      });
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
        setIsActive(true);
      }
    } catch (error) {
      toast({
        title: "Erreur de caméra",
        description: "Impossible d'accéder à la caméra. Vérifiez vos permissions.",
        variant: "destructive"
      });
    }
  }, [facingMode, toast]);

  const stopCamera = useCallback(() => {
    if (videoRef.current && videoRef.current.srcObject) {
      const tracks = (videoRef.current.srcObject as MediaStream).getTracks();
      tracks.forEach(track => track.stop());
      videoRef.current.srcObject = null;
      setIsActive(false);
    }
  }, []);

  const capturePhoto = useCallback(async () => {
    if (!videoRef.current || !canvasRef.current) return;

    setIsScanning(true);
    
    const canvas = canvasRef.current;
    const video = videoRef.current;
    const context = canvas.getContext('2d');
    
    if (!context) return;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    context.drawImage(video, 0, 0);
    
    const imageData = canvas.toDataURL('image/jpeg', 0.8);
    
    // Simulate AI processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsScanning(false);
    onCapture(imageData);
    
    toast({
      title: "Photo capturée",
      description: "Analyse IA en cours...",
    });
  }, [onCapture, toast]);

  const toggleCamera = useCallback(() => {
    setFacingMode(prev => prev === "user" ? "environment" : "user");
    if (isActive) {
      stopCamera();
      setTimeout(startCamera, 100);
    }
  }, [isActive, startCamera, stopCamera]);

  const handleClose = useCallback(() => {
    stopCamera();
    onClose();
  }, [stopCamera, onClose]);

  return (
    <div className="fixed inset-0 z-50 bg-black">
      {/* Header Controls */}
      <div className="absolute top-0 left-0 right-0 z-10 p-4">
        <div className="flex items-center justify-between">
          <Button 
            variant="glass" 
            size="icon"
            onClick={handleClose}
          >
            <X className="w-5 h-5 text-white" />
          </Button>
          
          <div className="text-center">
            <h2 className="text-lg font-display font-semibold text-white">
              Scanner un Aliment
            </h2>
            <p className="text-sm text-white/70">
              Centrez l'aliment dans le cadre
            </p>
          </div>
          
          <Button 
            variant="glass" 
            size="icon"
            onClick={() => setIsFlashOn(!isFlashOn)}
          >
            {isFlashOn ? (
              <Flashlight className="w-5 h-5 text-white" />
            ) : (
              <FlashlightOff className="w-5 h-5 text-white" />
            )}
          </Button>
        </div>
      </div>

      {/* Camera View */}
      <div className="relative w-full h-full flex items-center justify-center">
        {!isActive ? (
          <div className="text-center">
            <Card className="card-floating bg-black/50 border-white/20">
              <CardContent className="p-8 text-white text-center">
                <Camera className="w-16 h-16 mx-auto mb-4 text-primary" />
                <h3 className="text-xl font-display font-semibold mb-2">
                  Activer la Caméra
                </h3>
                <p className="text-white/70 mb-6">
                  Autorisez l'accès à votre caméra pour commencer l'analyse
                </p>
                <Button 
                  variant="hero" 
                  size="lg"
                  onClick={startCamera}
                >
                  <Camera className="w-5 h-5" />
                  Démarrer la Caméra
                </Button>
              </CardContent>
            </Card>
          </div>
        ) : (
          <>
            <video
              ref={videoRef}
              className="w-full h-full object-cover"
              playsInline
              muted
            />
            
            {/* Scan Frame Overlay */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative w-80 h-80 md:w-96 md:h-96">
                {/* Corner indicators */}
                <div className="scan-frame absolute inset-0 border-2 border-white/30 rounded-2xl">
                  <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-primary rounded-tl-2xl"></div>
                  <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-primary rounded-tr-2xl"></div>
                  <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-primary rounded-bl-2xl"></div>
                  <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-primary rounded-br-2xl"></div>
                  
                  {/* Scanning line */}
                  <div className="scan-line absolute inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent opacity-70"></div>
                </div>
                
                {/* AI Detection Feedback */}
                {isScanning && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-2xl">
                    <div className="text-center text-white">
                      <Loader2 className="w-8 h-8 animate-spin mx-auto mb-3 text-primary" />
                      <p className="font-medium">IA en cours d'analyse...</p>
                      <p className="text-sm text-white/70">Détection des nutriments</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
            
            {/* Status Indicators */}
            <div className="absolute top-20 left-4 right-4 flex justify-center">
              <Badge className="bg-success/90 text-success-foreground">
                <ScanLine className="w-3 h-3 mr-1" />
                Prêt à analyser
              </Badge>
            </div>
          </>
        )}
      </div>

      {/* Bottom Controls */}
      {isActive && (
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <div className="flex items-center justify-between max-w-sm mx-auto">
            {/* Gallery placeholder */}
            <div className="w-12 h-12 rounded-lg bg-white/20 border border-white/30"></div>
            
            {/* Capture Button */}
            <Button
              variant="glass"
              size="icon"
              className="w-16 h-16 rounded-full border-4 border-white/50 bg-white/10 hover:bg-white/20"
              onClick={capturePhoto}
              disabled={isScanning}
            >
              {isScanning ? (
                <Loader2 className="w-8 h-8 animate-spin text-white" />
              ) : (
                <div className="w-12 h-12 bg-white rounded-full"></div>
              )}
            </Button>
            
            {/* Flip Camera */}
            <Button 
              variant="glass" 
              size="icon"
              onClick={toggleCamera}
            >
              <RotateCw className="w-5 h-5 text-white" />
            </Button>
          </div>
        </div>
      )}

      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
};

export default CameraInterface;