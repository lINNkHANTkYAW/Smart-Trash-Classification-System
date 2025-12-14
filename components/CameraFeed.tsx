import React, { useRef, useEffect, useState, useCallback } from 'react';
import { CameraError, Language } from '../types';
import { translations } from '../utils/translations';

interface CameraFeedProps {
  onCapture: (imageData: string) => void;
  isProcessing: boolean;
  language: Language;
}

const CameraFeed: React.FC<CameraFeedProps> = ({ onCapture, isProcessing, language }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [error, setError] = useState<CameraError | null>(null);
  const t = translations[language];

  const startCamera = useCallback(async () => {
    try {
      setError(null);
      const constraints = {
        video: {
          facingMode: 'environment', // Prefer back camera on mobile
          width: { ideal: 1280 },
          height: { ideal: 720 }
        }
      };
      
      const mediaStream = await navigator.mediaDevices.getUserMedia(constraints);
      setStream(mediaStream);
      
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch (err) {
      console.error("Camera access error:", err);
      let message = t.cameraError;
      let type: CameraError['type'] = 'unknown';

      if (err instanceof DOMException) {
        if (err.name === 'NotAllowedError') {
          type = 'permission';
          message = t.cameraPermission;
        } else if (err.name === 'NotFoundError') {
          type = 'device';
          message = t.cameraNotFound;
        }
      }
      setError({ type, message });
    }
  }, [t]);

  const stopCamera = useCallback(() => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
  }, [stream]);

  useEffect(() => {
    startCamera();
    return () => {
      stopCamera();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [language]); // Re-run if language changes to update error messages if active

  const handleCapture = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      const context = canvas.getContext('2d');

      if (context) {
        // Match canvas size to video frame
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        
        // Draw current frame
        context.drawImage(video, 0, 0, canvas.width, canvas.height);
        
        // Get base64 data
        const imageData = canvas.toDataURL('image/jpeg', 0.8);
        onCapture(imageData);
      }
    }
  };

  return (
    <div className="relative w-full max-w-md mx-auto aspect-[3/4] bg-gray-900 rounded-2xl overflow-hidden shadow-xl border-4 border-white">
      {/* Hidden Canvas for processing */}
      <canvas ref={canvasRef} className="hidden" />

      {error ? (
        <div className="flex flex-col items-center justify-center h-full text-white p-6 text-center">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-red-500 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          <p className="font-medium">{error.message}</p>
          <button 
            onClick={startCamera}
            className="mt-4 px-4 py-2 bg-green-600 rounded-full hover:bg-green-700 transition"
          >
            {t.retryCamera}
          </button>
        </div>
      ) : (
        <>
          {/* Video Feed */}
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className="w-full h-full object-cover"
          />
          
          {/* Scanning Overlay Grid */}
          <div className="absolute inset-0 pointer-events-none opacity-30">
             <div className="w-full h-full border-2 border-green-400/50 box-border relative">
                 <div className="absolute top-1/4 left-1/4 right-1/4 bottom-1/4 border-2 border-dashed border-white/70 rounded-lg"></div>
             </div>
          </div>

          {/* Capture Button */}
          <div className="absolute bottom-6 left-0 right-0 flex justify-center z-20">
            <button
              onClick={handleCapture}
              disabled={isProcessing || !stream}
              className={`
                group relative flex items-center justify-center w-20 h-20 rounded-full 
                border-4 border-white shadow-lg transition-all duration-200
                ${isProcessing ? 'bg-gray-400 cursor-not-allowed' : 'bg-red-500 hover:scale-105 active:scale-95'}
              `}
              aria-label={t.capture}
            >
               {isProcessing ? (
                 <svg className="animate-spin h-8 w-8 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                   <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                   <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                 </svg>
               ) : (
                 <div className="w-16 h-16 bg-transparent border-2 border-white/30 rounded-full"></div>
               )}
            </button>
          </div>
          
          {/* Processing Text */}
          {isProcessing && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/50 z-30">
                  <span className="text-white font-semibold text-lg animate-pulse">{t.analyzing}</span>
              </div>
          )}
        </>
      )}
    </div>
  );
};

export default CameraFeed;
