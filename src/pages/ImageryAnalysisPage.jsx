import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  Camera,
  CheckCircle2,
  Download,
  FileImage,
  Film,
  MapPinOff,
  Play,
  ShieldAlert,
  UploadCloud
} from 'lucide-react';
import SyntheticSceneCanvas from '../components/imagery/SyntheticSceneCanvas';
import StatusBadge from '../components/ui/StatusBadge';
import { useAstraVoxData } from '../context/AstraVoxDataContext';
import { ALLOWED_IMAGE_TYPES, ALLOWED_VIDEO_TYPES } from '../data/visionDamageData';
import { inspectMediaWithBackend } from '../services/apiClient';

const CAPTURE_MODES = ['Satellite Optical', 'SAR Flood Pass', 'Drone UAV RGB', 'Drone UAV Video'];

const PIPELINE_STEPS = [
  '1. Upload / Select Media',
  '2. Validate Format',
  '3. Extract Metadata (GPS-Free)',
  '4. Preprocess Frame',
  '5. Model / Demo Inference Check',
  '6. Render Comparison & Export'
];

export default function ImageryAnalysisPage() {
  const { imagerySamples, imageryHistory, addImageryAnalysisRecord } = useAstraVoxData();
  const fileInputRef = useRef(null);
  const annotatedCanvasRef = useRef(null);

  const [activeTab, setActiveTab] = useState('demo'); // 'demo' | 'upload'
  const [selectedSampleId, setSelectedSampleId] = useState(imagerySamples[0].id);
  const [captureMode, setCaptureMode] = useState(CAPTURE_MODES[0]);
  const [dragActive, setDragActive] = useState(false);

  const [uploadedFile, setUploadedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [mediaKind, setMediaKind] = useState('image'); // 'image' | 'video'
  const [mediaMeta, setMediaMeta] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');
  const [processingStep, setProcessingStep] = useState(PIPELINE_STEPS.length);
  const [isProcessing, setIsProcessing] = useState(false);
  const [backendInspection, setBackendInspection] = useState(null);

  const selectedSample =
    imagerySamples.find((item) => item.id === selectedSampleId) || imagerySamples[0];

  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  const handleAnnotatedCanvasReady = useCallback((canvas) => {
    annotatedCanvasRef.current = canvas;
  }, []);

  const formatIstTimestamp = (ms) => {
    return (
      new Date(ms).toLocaleString('en-IN', {
        timeZone: 'Asia/Kolkata',
        year: 'numeric',
        month: 'short',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      }) + ' IST'
    );
  };

  const processSelectedFile = async (file) => {
    if (!file) return;
    setErrorMessage('');
    setBackendInspection(null);

    const isImage = ALLOWED_IMAGE_TYPES.includes(file.type) || /\.(jpg|jpeg|png|webp|tif|tiff)$/i.test(file.name);
    const isVideo = ALLOWED_VIDEO_TYPES.includes(file.type) || /\.(mp4|webm|mov)$/i.test(file.name);

    if (!isImage && !isVideo) {
      setErrorMessage(
        `Unsupported file "${file.name}". Please upload JPG, PNG, WEBP, TIFF, MP4, WEBM, or MOV.`
      );
      return;
    }

    if (file.size > 100 * 1024 * 1024) {
      setErrorMessage('File exceeds 100 MB browser preview limit.');
      return;
    }

    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }

    const objectUrl = URL.createObjectURL(file);
    setActiveTab('upload');
    setUploadedFile(file);
    setPreviewUrl(objectUrl);
    setMediaKind(isVideo ? 'video' : 'image');
    setIsProcessing(true);
    setProcessingStep(2);

    const baseMeta = {
      filename: file.name,
      mimeType: file.type || (isVideo ? 'video/*' : 'image/*'),
      sizeLabel:
        file.size >= 1024 * 1024
          ? `${(file.size / (1024 * 1024)).toFixed(2)} MB`
          : `${Math.max(1, Math.round(file.size / 1024))} KB`,
      modifiedIst: formatIstTimestamp(file.lastModified || Date.now()),
      captureMode,
      dimensions: 'Reading...',
      gpsStatus: 'Not Required (GPS-Free Workflow)'
    };
    setMediaMeta(baseMeta);

    // Inspect image/video pixel dimensions locally in browser
    if (isImage && !/\.tiff?$/i.test(file.name)) {
      const img = new Image();
      img.onload = () => {
        setMediaMeta((prev) =>
          prev ? { ...prev, dimensions: `${img.naturalWidth} × ${img.naturalHeight} px` } : prev
        );
      };
      img.onerror = () => {
        setMediaMeta((prev) =>
          prev ? { ...prev, dimensions: 'Browser preview unavailable (format note)' } : prev
        );
      };
      img.src = objectUrl;
    } else if (/\.tiff?$/i.test(file.name)) {
      setMediaMeta((prev) =>
        prev
          ? { ...prev, dimensions: 'GeoTIFF/TIFF detected (use Python raster pipeline for band view)' }
          : prev
      );
    }

    // Step through pipeline honestly
    setTimeout(() => setProcessingStep(4), 220);

    try {
      const backendResult = await inspectMediaWithBackend(file);
      setBackendInspection(backendResult);
      setProcessingStep(6);
    } catch {
      // FastAPI may be offline; stay honest without fabricating detections
      setBackendInspection({
        live_model_ready: false,
        detections: [],
        model_notice:
          'FastAPI CV backend offline or YOLO/OpenCV not installed yet. Original media & metadata shown without fabricated detections.'
      });
      setProcessingStep(6);
    } finally {
      setIsProcessing(false);
      addImageryAnalysisRecord({
        id: `ANA-${Date.now().toString().slice(-4)}`,
        filename: file.name,
        captureMode,
        mediaKind: isVideo ? 'Video' : 'Image',
        timestampIst: formatIstTimestamp(Date.now()),
        outputType: 'Metadata Only (No Live YOLO Attached)'
      });
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragActive(false);
    const file = e.dataTransfer.files?.[0];
    if (file) processSelectedFile(file);
  };

  const handleDownloadAnnotated = () => {
    const canvas = annotatedCanvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download =
      activeTab === 'demo'
        ? `${selectedSample.id}-annotated-demo.png`
        : `${(uploadedFile?.name || 'astravox-frame').replace(/\.[^.]+$/, '')}-checked.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-[#43C7D9]/35 bg-[#43C7D9]/10 px-3 py-1 font-mono text-[11px] text-[#43C7D9] mb-2">
            <Camera className="h-3.5 w-3.5" />
            PAGE 4 · SATELLITE & DRONE IMAGE ANALYSIS · YOLO/OPENCV READY
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
            Satellite & Drone Image Analysis Workspace
          </h1>
          <p className="text-sm text-slate-300 mt-1">
            Upload Earth observation imagery or UAV footage without GPS. Honest separation between synthetic demo detections and live model output.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#20B99A]/40 bg-[#20B99A]/10 px-3 py-1.5 font-mono text-xs text-[#6ee7b7]">
            <MapPinOff className="h-3.5 w-3.5" />
            GPS-Free Analysis
          </span>
          <button
            type="button"
            onClick={() => setActiveTab('demo')}
            className={`rounded-lg px-3.5 py-1.5 font-mono text-xs transition-colors ${
              activeTab === 'demo'
                ? 'bg-[#43C7D9] text-[#101827] font-semibold'
                : 'border border-slate-700 bg-[#162235] text-slate-300'
            }`}
          >
            Synthetic Demo Samples
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('upload')}
            className={`rounded-lg px-3.5 py-1.5 font-mono text-xs transition-colors ${
              activeTab === 'upload'
                ? 'bg-[#43C7D9] text-[#101827] font-semibold'
                : 'border border-slate-700 bg-[#162235] text-slate-300'
            }`}
          >
            Upload Own Imagery
          </button>
        </div>
      </div>

      {/* Upload Dropzone & Capture Mode */}
      <section className="astra-panel rounded-2xl p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs text-[#43C7D9]">Sensor / Source Type:</span>
            {CAPTURE_MODES.map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setCaptureMode(mode)}
                className={`rounded-lg px-2.5 py-1 text-xs transition-colors ${
                  captureMode === mode
                    ? 'bg-[#20B99A]/20 border border-[#20B99A]/50 text-[#6ee7b7]'
                    : 'bg-[#101827]/75 border border-slate-700 text-slate-300 hover:border-[#43C7D9]/45'
                }`}
              >
                {mode}
              </button>
            ))}
          </div>

          <span className="font-mono text-[11px] text-[#F2B84B]">
            YOLO + OpenCV Hook Prepared (/api/vision/inspect)
          </span>
        </div>

        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragActive(true);
          }}
          onDragLeave={() => setDragActive(false)}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') fileInputRef.current?.click();
          }}
          className={`rounded-xl border-2 border-dashed p-6 text-center cursor-pointer transition-colors ${
            dragActive
              ? 'border-[#43C7D9] bg-[#43C7D9]/10'
              : 'border-slate-600/80 bg-[#101827]/70 hover:border-[#43C7D9]/60'
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept=".jpg,.jpeg,.png,.webp,.tif,.tiff,.mp4,.webm,.mov"
            className="hidden"
            onChange={(e) => processSelectedFile(e.target.files?.[0])}
          />
          <UploadCloud className="h-8 w-8 text-[#43C7D9] mx-auto mb-2" />
          <p className="text-sm font-semibold text-white">
            Drag & drop satellite image, drone photo, or UAV video — or click to browse
          </p>
          <p className="text-xs text-slate-400 mt-1">
            Supports JPG, PNG, WEBP, TIFF, MP4, WEBM, MOV · Works completely without GPS metadata
          </p>
        </div>

        {errorMessage && (
          <div
            role="alert"
            className="flex items-center gap-2 rounded-xl border border-[#E84B4B]/50 bg-[#E84B4B]/15 px-4 py-3 text-xs text-[#fca5a5]"
          >
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Pipeline Progress Bar */}
        <div className="grid gap-2 sm:grid-cols-3 lg:grid-cols-6">
          {PIPELINE_STEPS.map((label, idx) => {
            const stepNum = idx + 1;
            const done = stepNum <= processingStep;
            return (
              <div
                key={label}
                className={`rounded-lg border px-2.5 py-2 text-[11px] font-mono flex items-center gap-1.5 ${
                  done
                    ? 'border-[#20B99A]/40 bg-[#20B99A]/10 text-[#6ee7b7]'
                    : 'border-slate-700/70 bg-[#101827]/70 text-slate-400'
                }`}
              >
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">{label}</span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Main Workspace */}
      {activeTab === 'demo' ? (
        <div className="space-y-5">
          {/* Demo Sample Selector */}
          <div className="grid gap-3 md:grid-cols-3">
            {imagerySamples.map((sample) => {
              const selected = sample.id === selectedSample.id;
              return (
                <button
                  key={sample.id}
                  type="button"
                  onClick={() => setSelectedSampleId(sample.id)}
                  className={`text-left rounded-xl border p-4 transition-colors ${
                    selected
                      ? 'border-[#43C7D9] bg-[#43C7D9]/15'
                      : 'border-slate-700/80 bg-[#162235]/80 hover:border-[#43C7D9]/45'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] text-[#43C7D9]">{sample.id}</span>
                    <span className="rounded bg-[#101827] px-2 py-0.5 font-mono text-[10px] text-[#F2B84B]">
                      DEMO SAMPLE
                    </span>
                  </div>
                  <div className="mt-1 font-display text-sm font-semibold text-white">
                    {sample.title}
                  </div>
                  <div className="mt-1 text-[11px] text-slate-300">
                    {sample.district}, {sample.state} · {sample.captureMode}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Side-by-Side Original vs Annotated Comparison */}
          <div className="grid gap-5 lg:grid-cols-2">
            <div className="astra-panel rounded-2xl p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-sm font-semibold text-white">
                  <FileImage className="h-4 w-4 text-[#43C7D9]" />
                  Original Synthetic Frame (Demo)
                </div>
                <span className="font-mono text-[10px] text-slate-400">
                  {selectedSample.resolutionLabel}
                </span>
              </div>
              <SyntheticSceneCanvas
                mode="demo"
                sceneType={selectedSample.sceneType}
                showAnnotations={false}
              />
            </div>

            <div className="astra-panel rounded-2xl p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-sm font-semibold text-white">
                  <Play className="h-4 w-4 text-[#20B99A]" />
                  Annotated Bounding-Box Demo
                </div>
                <button
                  type="button"
                  onClick={handleDownloadAnnotated}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#43C7D9]/40 bg-[#101827] px-2.5 py-1 font-mono text-[11px] text-[#43C7D9] hover:bg-[#43C7D9]/15"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download PNG
                </button>
              </div>
              <SyntheticSceneCanvas
                mode="demo"
                sceneType={selectedSample.sceneType}
                detections={selectedSample.detections}
                showAnnotations={true}
                onCanvasReady={handleAnnotatedCanvasReady}
              />
            </div>
          </div>

          {/* Metadata & Demo Detections Table */}
          <div className="grid gap-5 lg:grid-cols-12">
            <div className="lg:col-span-5 astra-panel rounded-2xl p-5 space-y-3">
              <h2 className="font-display text-base font-semibold text-white">
                Imagery Metadata (GPS-Free Demo)
              </h2>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between gap-2 border-b border-slate-800 pb-1.5">
                  <span className="text-slate-400">Provider Note:</span>
                  <span className="text-slate-200 text-right">{selectedSample.providerAttribution}</span>
                </div>
                <div className="flex justify-between gap-2 border-b border-slate-800 pb-1.5">
                  <span className="text-slate-400">Acquisition (IST):</span>
                  <span className="font-mono text-[#43C7D9]">{selectedSample.acquisitionIst}</span>
                </div>
                <div className="flex justify-between gap-2 border-b border-slate-800 pb-1.5">
                  <span className="text-slate-400">Location (No GPS):</span>
                  <span className="text-slate-200 text-right">
                    {selectedSample.district}, {selectedSample.state} ({selectedSample.zoneCode})
                  </span>
                </div>
                <div className="flex justify-between gap-2 border-b border-slate-800 pb-1.5">
                  <span className="text-slate-400">GPS EXIF Present:</span>
                  <span className="font-mono text-[#20B99A]">False (Georeferenced via Map Alignment)</span>
                </div>
                <p className="text-[11px] text-slate-300 pt-1">{selectedSample.georeferenceNote}</p>
              </div>
            </div>

            <div className="lg:col-span-7 astra-panel rounded-2xl p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-base font-semibold text-white">
                  Simulated Demo Object Detections
                </h2>
                <StatusBadge label="DEMO SCORES ONLY" tone="Amber" />
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-700/80 font-mono text-[10px] uppercase text-slate-400">
                      <th className="py-2 pr-3">ID</th>
                      <th className="py-2 pr-3">Class Label</th>
                      <th className="py-2 pr-3">Demo Confidence</th>
                      <th className="py-2">Source Designation</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/80">
                    {selectedSample.detections.map((det) => (
                      <tr key={det.id}>
                        <td className="py-2 pr-3 font-mono text-[#43C7D9]">{det.id}</td>
                        <td className="py-2 pr-3 font-medium text-white">{det.label}</td>
                        <td className="py-2 pr-3 font-mono text-[#20B99A]">
                          {Math.round(det.confidence * 100)}%
                        </td>
                        <td className="py-2 text-slate-400 font-mono text-[11px]">
                          Simulated Demo Annotation (Not Live YOLO)
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Uploaded User Media View (Honest, Zero Fabricated Detections) */
        <div className="grid gap-5 lg:grid-cols-12">
          <div className="lg:col-span-7 astra-panel rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-base font-semibold text-white">
                {mediaKind === 'video' ? (
                  <Film className="h-4 w-4 text-[#43C7D9]" />
                ) : (
                  <FileImage className="h-4 w-4 text-[#43C7D9]" />
                )}
                Uploaded Media Preview
              </div>
              {mediaKind === 'image' && previewUrl && !/\.tiff?$/i.test(uploadedFile?.name || '') && (
                <button
                  type="button"
                  onClick={handleDownloadAnnotated}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#43C7D9]/40 bg-[#101827] px-2.5 py-1 font-mono text-[11px] text-[#43C7D9] hover:bg-[#43C7D9]/15"
                >
                  <Download className="h-3.5 w-3.5" />
                  Export Canvas PNG
                </button>
              )}
            </div>

            {!previewUrl ? (
              <div className="rounded-xl border border-slate-700/70 bg-[#101827]/75 p-10 text-center text-xs text-slate-400">
                No custom image or drone video uploaded yet. Drop a file above to inspect its metadata and preview.
              </div>
            ) : mediaKind === 'video' ? (
              <video src={previewUrl} controls className="w-full rounded-xl border border-slate-700 bg-black" />
            ) : /\.tiff?$/i.test(uploadedFile?.name || '') ? (
              <div className="rounded-xl border border-slate-700 bg-[#101827] p-6 text-xs text-slate-300 space-y-2">
                <div className="font-semibold text-[#43C7D9]">TIFF / GeoTIFF File Validated</div>
                <p>
                  Browsers cannot natively render multi-band TIFF files inside &lt;img&gt;. Connect OpenCV/Rasterio in the FastAPI vision pipeline to generate RGB previews.
                </p>
              </div>
            ) : (
              <SyntheticSceneCanvas
                mode="upload"
                imageUrl={previewUrl}
                detections={backendInspection?.detections || []}
                showAnnotations={true}
                onCanvasReady={handleAnnotatedCanvasReady}
              />
            )}
          </div>

          <div className="lg:col-span-5 astra-panel rounded-2xl p-5 space-y-4">
            <h2 className="font-display text-base font-semibold text-white">
              Extracted File Metadata & Model Integrity
            </h2>

            {mediaMeta ? (
              <div className="space-y-2 text-xs">
                <div className="flex justify-between gap-2 border-b border-slate-800 pb-1.5">
                  <span className="text-slate-400">Filename:</span>
                  <span className="font-mono text-white truncate">{mediaMeta.filename}</span>
                </div>
                <div className="flex justify-between gap-2 border-b border-slate-800 pb-1.5">
                  <span className="text-slate-400">Capture Mode:</span>
                  <span className="text-[#43C7D9]">{mediaMeta.captureMode}</span>
                </div>
                <div className="flex justify-between gap-2 border-b border-slate-800 pb-1.5">
                  <span className="text-slate-400">Format / Size:</span>
                  <span className="font-mono text-slate-200">
                    {mediaMeta.mimeType} · {mediaMeta.sizeLabel}
                  </span>
                </div>
                <div className="flex justify-between gap-2 border-b border-slate-800 pb-1.5">
                  <span className="text-slate-400">Dimensions:</span>
                  <span className="font-mono text-slate-200">{mediaMeta.dimensions}</span>
                </div>
                <div className="flex justify-between gap-2 border-b border-slate-800 pb-1.5">
                  <span className="text-slate-400">Modified (IST):</span>
                  <span className="font-mono text-slate-200">{mediaMeta.modifiedIst}</span>
                </div>
                <div className="flex justify-between gap-2 pb-1">
                  <span className="text-slate-400">GPS Requirement:</span>
                  <span className="font-mono text-[#20B99A]">{mediaMeta.gpsStatus}</span>
                </div>
              </div>
            ) : (
              <p className="text-xs text-slate-400">Upload a file to inspect real metadata.</p>
            )}

            <div className="rounded-xl border border-[#F2B84B]/40 bg-[#F2B84B]/10 p-3.5 space-y-1.5 text-xs">
              <div className="flex items-center gap-2 font-semibold text-[#fde68a]">
                <ShieldAlert className="h-4 w-4 shrink-0" />
                Honest Detection Output Status
              </div>
              <p className="text-slate-200 text-[11px] leading-relaxed">
                {isProcessing
                  ? 'Checking FastAPI YOLO/OpenCV readiness...'
                  : backendInspection?.model_notice ||
                    'ASTRAVOX never fabricates bounding boxes or confidence scores on custom uploads when a live YOLO model is not connected. Switch to "Synthetic Demo Samples" to inspect pre-built demonstration overlays.'}
              </p>
            </div>

            {imageryHistory.length > 0 && (
              <div className="space-y-2 pt-2">
                <div className="font-mono text-[10px] uppercase text-slate-400">
                  Session Upload Log
                </div>
                <div className="space-y-1.5 max-h-36 overflow-y-auto">
                  {imageryHistory.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-lg bg-[#101827]/80 border border-slate-700/70 px-2.5 py-1.5 text-[11px] flex items-center justify-between gap-2"
                    >
                      <span className="truncate text-slate-200">{item.filename}</span>
                      <span className="font-mono text-[10px] text-slate-400 shrink-0">
                        {item.timestampIst}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
