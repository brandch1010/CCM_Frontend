import { useState, useRef, useCallback, useEffect } from 'react';
import { Camera, X, RotateCcw, Check, MapPin, AlertCircle, Loader2 } from 'lucide-react';
import type { PhotoEvidence, GeoLocation } from '../../../features/visits/types/visit.types';

interface CameraCaptureProps {
  onCapture: (evidence: PhotoEvidence) => void;
  onCancel: () => void;
  title: string;
  required?: boolean;
}

/**
 * Componente para capturar foto con cámara trasera/frontal + geolocalización
 */
export const CameraCapture = ({
  onCapture,
  onCancel,
  title,
  required = false,
}: CameraCaptureProps) => {
  const [phase, setPhase] = useState<
    'init' | 'loading-gps' | 'loading-camera' | 'camera' | 'preview' | 'error'
  >('init');
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [photoData, setPhotoData] = useState<string | null>(null);
  const [location, setLocation] = useState<GeoLocation | null>(null);
  const [facingMode, setFacingMode] = useState<'environment' | 'user'>('environment');

  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  // ── Utilidades ───────────────────────────────────────────────────────────────

  const stopStream = useCallback(() => {
    console.log('[CameraDebug] Stopping stream');
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
      console.log('[CameraDebug] Stream stopped successfully');
    } else {
      console.log('[CameraDebug] No stream to stop');
    }
  }, []);

  const getHighAccuracyLocation = useCallback(async () => {
    console.log('[CameraDebug] Starting GPS request');
    return new Promise<GeoLocation>((resolve, reject) => {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          console.log('[CameraDebug] GPS success:', {
            lat: pos.coords.latitude,
            lng: pos.coords.longitude,
            acc: pos.coords.accuracy,
          });
          resolve({
            latitude: pos.coords.latitude,
            longitude: pos.coords.longitude,
            accuracy: pos.coords.accuracy,
            timestamp: new Date().toISOString(),
          });
        },
        (err) => {
          console.error('[CameraDebug] GPS error:', err);
          reject(err);
        },
        {
          enableHighAccuracy: true,
          timeout: 20000,
          maximumAge: 30000,
        }
      );
    });
  }, []);

  const startCameraStream = useCallback(async () => {
    console.log('[CameraDebug] Starting camera stream with facingMode:', facingMode);
    try {
      stopStream(); // Siempre limpiar antes

      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode,
          width: { ideal: 1920 },
          height: { ideal: 1080 },
        },
        audio: false,
      });
      console.log('[CameraDebug] Media stream obtained:', stream.getVideoTracks()[0].getSettings());

      streamRef.current = stream;

      const video = videoRef.current;
      if (!video) {
        console.error('[CameraDebug] Video ref not found');
        throw new Error('No se encontró el elemento video');
      }

      video.srcObject = stream;
      console.log('[CameraDebug] Video srcObject set');

      video.onloadedmetadata = () => console.log('[CameraDebug] Video metadata loaded:', video.videoWidth, 'x', video.videoHeight);
      video.onerror = (e) => console.error('[CameraDebug] Video error:', e);

      await video.play();
      console.log('[CameraDebug] Video playing');
    } catch (err: any) {
      console.error('[CameraDebug] startCameraStream failed:', err);
      throw err;
    }
  }, [facingMode, stopStream]);

  // ── Inicialización ───────────────────────────────────────────────────────────

  useEffect(() => {
    console.log('[CameraDebug] Component mounted, starting initialization');
    let isMounted = true;

    const initialize = async () => {
      try {
        console.log('[CameraDebug] Entering loading-gps phase');
        setPhase('loading-gps');
        const loc = await getHighAccuracyLocation();
        if (!isMounted) {
          console.log('[CameraDebug] Unmounted during GPS, aborting');
          return;
        }
        setLocation(loc);
        console.log('[CameraDebug] Location set:', loc);

        console.log('[CameraDebug] Entering loading-camera phase');
        setPhase('loading-camera');
        await startCameraStream();
        if (!isMounted) {
          console.log('[CameraDebug] Unmounted during camera start, aborting');
          return;
        }

        console.log('[CameraDebug] Entering camera phase');
        setPhase('camera');
      } catch (err: any) {
        console.error('[CameraDebug] Initialization error:', err);
        if (!isMounted) {
          console.log('[CameraDebug] Unmounted during error handling');
          return;
        }

        let message = 'Error al iniciar captura';

        if (err.name === 'NotAllowedError' || err.name === 'PermissionDenied') {
          message =
            err.code === 1
              ? 'Permiso de ubicación denegado'
              : 'Permiso de cámara denegado';
        } else if (err.name === 'NotFoundError') {
          message = 'No se encontró cámara disponible';
        } else if (err.name === 'OverconstrainedError') {
          message = 'No se pudo usar la cámara con las restricciones solicitadas';
        } else {
          message = err.message || 'Error desconocido';
        }

        setErrorMsg(message);
        console.log('[CameraDebug] Error message set:', message);
        setPhase('error');
      }
    };

    initialize();

    return () => {
      console.log('[CameraDebug] Component unmounting');
      isMounted = false;
      stopStream();
    };
  }, [getHighAccuracyLocation, startCameraStream, stopStream]);

  // ── Acciones ─────────────────────────────────────────────────────────────────

  const toggleCamera = useCallback(async () => {
    const nextMode = facingMode === 'environment' ? 'user' : 'environment';
    console.log('[CameraDebug] Toggling camera to:', nextMode);
    setFacingMode(nextMode);

    try {
      await startCameraStream();
      console.log('[CameraDebug] Camera toggle successful');
    } catch (err) {
      console.error('[CameraDebug] Toggle failed:', err);
      setErrorMsg('No se pudo cambiar de cámara');
      setFacingMode(facingMode); // rollback
      setTimeout(() => setErrorMsg(''), 4000);
    }
  }, [facingMode, startCameraStream]);

  const capture = useCallback(() => {
    console.log('[CameraDebug] Capturing photo');
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video?.videoWidth || !canvas || !location) {
      console.error('[CameraDebug] Capture aborted: missing video dimensions, canvas, or location');
      return;
    }

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    console.log('[CameraDebug] Canvas set to:', canvas.width, 'x', canvas.height);

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      console.error('[CameraDebug] No 2D context');
      return;
    }

    ctx.drawImage(video, 0, 0);
    const dataUrl = canvas.toDataURL('image/jpeg', 0.92);
    console.log('[CameraDebug] Photo data URL generated (length):', dataUrl.length);

    setPhotoData(dataUrl);
    setPhase('preview');
    stopStream();
  }, [location, stopStream]);

  const retake = useCallback(async () => {
    console.log('[CameraDebug] Retaking photo');
    setPhotoData(null);
    setPhase('loading-camera');

    try {
      await startCameraStream();
      console.log('[CameraDebug] Retake stream started');
      setPhase('camera');
    } catch (err) {
      console.error('[CameraDebug] Retake failed:', err);
      setErrorMsg('No se pudo reiniciar la cámara');
      setPhase('error');
    }
  }, [startCameraStream]);

  const confirm = useCallback(() => {
    console.log('[CameraDebug] Confirming photo');
    if (!photoData || !location) {
      console.error('[CameraDebug] Confirm aborted: missing photo or location');
      return;
    }

    onCapture({
      photoBase64: photoData,
      mimeType: 'image/jpeg',
      location: {
        ...location,
        timestamp: new Date().toISOString(),
      },
      deviceInfo: navigator.userAgent,
    });
    console.log('[CameraDebug] Photo captured and sent to onCapture');
  }, [photoData, location, onCapture]);

  const handleCancel = useCallback(() => {
    console.log('[CameraDebug] Canceling capture');
    stopStream();
    onCancel();
  }, [stopStream, onCancel]);

  // ── Render ───────────────────────────────────────────────────────────────────

  return (
    <div className="fixed inset-0 z-50 bg-black flex flex-col">
      {/* Header */}
      <div className="bg-slate-900 text-white px-4 py-3 flex items-center justify-between">
        <div>
          <h3 className="font-bold">{title}</h3>
          {required && <span className="text-xs text-amber-400 ml-2">* Obligatorio</span>}
        </div>
        <button
          onClick={handleCancel}
          className="p-2 hover:bg-slate-800 rounded-lg transition-colors"
        >
          <X size={24} />
        </button>
      </div>

      {/* Contenido principal */}
      <div className="flex-1 relative overflow-hidden">
        {/* Video siempre presente */}
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Loading GPS */}
        {phase === 'loading-gps' && (
          <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center text-white z-10">
            <Loader2 size={48} className="animate-spin mb-4" />
            <p className="text-lg">Obteniendo ubicación precisa...</p>
            <p className="text-slate-400 mt-2 text-sm">Por favor espera</p>
          </div>
        )}

        {/* Loading Cámara */}
        {(phase === 'loading-camera' || phase === 'init') && (
          <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center text-white z-10">
            <Loader2 size={48} className="animate-spin mb-4" />
            <p className="text-lg">Iniciando cámara...</p>
          </div>
        )}

        {/* Error */}
        {phase === 'error' && (
          <div className="absolute inset-0 bg-black/90 flex flex-col items-center justify-center text-white p-6 z-10">
            <AlertCircle size={64} className="text-rose-500 mb-6" />
            <p className="text-xl text-center mb-6">{errorMsg}</p>
            <div className="flex gap-4">
              <button
                onClick={handleCancel}
                className="px-6 py-3 bg-slate-700 hover:bg-slate-600 rounded-xl"
              >
                Cancelar
              </button>
              <button
                onClick={retake}
                className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 rounded-xl flex items-center gap-2"
              >
                <RotateCcw size={18} />
                Reintentar
              </button>
            </div>
          </div>
        )}

        {/* Preview */}
        {phase === 'preview' && photoData && (
          <div className="absolute inset-0 bg-black z-10 flex flex-col">
            <img
              src={photoData}
              alt="Foto capturada"
              className="flex-1 object-contain"
            />
          </div>
        )}
      </div>

      {/* Controles inferiores */}
      <div className="bg-gradient-to-t from-black/80 to-transparent pb-8 pt-12 px-6">
        {/* Info ubicación */}
        {location && phase !== 'preview' && (
          <div className="flex items-center justify-center gap-2 text-xs text-slate-300 mb-6">
            <MapPin size={16} className="text-emerald-400" />
            <span>
              {location.latitude.toFixed(6)}, {location.longitude.toFixed(6)}
              {location.accuracy && ` (±${Math.round(location.accuracy)}m)`}
            </span>
          </div>
        )}

        {/* Controles según fase */}
        {phase === 'camera' && (
          <div className="flex items-center justify-center gap-10">
            <button
              onClick={toggleCamera}
              className="p-4 bg-slate-800/70 hover:bg-slate-700 rounded-full text-white transition-colors"
              title="Cambiar cámara"
              type="button"
            >
              <RotateCcw size={28} />
            </button>

            <button
              onClick={capture}
              className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-lg active:scale-95 transition-transform"
              type="button"
            >
              <div className="w-16 h-16 border-8 border-slate-900 rounded-full" />
            </button>

            <div className="w-16" /> {/* spacer simétrico */}
          </div>
        )}

        {phase === 'preview' && (
          <div className="flex gap-4 max-w-md mx-auto">
            <button
              onClick={retake}
              className="flex-1 py-4 bg-slate-700 hover:bg-slate-600 rounded-xl font-medium flex items-center justify-center gap-2"
              type="button"
            >
              <RotateCcw size={20} />
              Repetir
            </button>
            <button
              onClick={confirm}
              className="flex-1 py-4 bg-emerald-600 hover:bg-emerald-700 rounded-xl font-medium flex items-center justify-center gap-2"
              type="button"
            >
              <Check size={20} />
              Usar esta foto
            </button>
          </div>
        )}
      </div>

      {/* Canvas oculto para captura */}
      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
};