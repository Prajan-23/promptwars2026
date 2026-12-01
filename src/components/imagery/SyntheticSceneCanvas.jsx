import React, { useEffect, useRef } from 'react';

const BOX_COLORS = {
  building: '#43C7D9',
  vehicle: '#F2B84B',
  flooded_road: '#E84B4B',
  person: '#20B99A',
  water_extent: '#38BDF8',
  bridge_approach: '#F2B84B',
  landslide_scar: '#FB923C',
  blocked_road: '#E84B4B'
};

function drawDemoTerrain(ctx, width, height, sceneType) {
  // Base background
  ctx.fillStyle = sceneType === 'sar-estuary' ? '#0b1320' : '#12202d';
  ctx.fillRect(0, 0, width, height);

  // Subtle coordinate grid
  ctx.strokeStyle = 'rgba(67, 199, 217, 0.14)';
  ctx.lineWidth = 1;
  for (let x = 0; x < width; x += 48) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }
  for (let y = 0; y < height; y += 48) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }

  if (sceneType === 'flood-urban') {
    // Stylized urban blocks & flooded arterial road
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(width * 0.08, height * 0.14, width * 0.24, height * 0.28);
    ctx.fillRect(width * 0.62, height * 0.12, width * 0.28, height * 0.29);

    ctx.fillStyle = 'rgba(14, 116, 144, 0.52)';
    ctx.fillRect(width * 0.18, height * 0.47, width * 0.66, height * 0.22);

    // Simulated vehicle & roof shapes
    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(width * 0.42, height * 0.58, width * 0.09, height * 0.06);
    ctx.fillStyle = '#94a3b8';
    ctx.fillRect(width * 0.12, height * 0.2, width * 0.16, height * 0.14);
    ctx.fillRect(width * 0.67, height * 0.18, width * 0.17, height * 0.16);
  } else if (sceneType === 'sar-estuary') {
    // Dark specular water backscatter + bright urban scatter
    ctx.fillStyle = '#071b2e';
    ctx.fillRect(width * 0.14, height * 0.34, width * 0.72, height * 0.4);
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2;
    ctx.strokeRect(width * 0.15, height * 0.35, width * 0.7, height * 0.36);

    ctx.fillStyle = '#64748b';
    ctx.fillRect(width * 0.44, height * 0.29, width * 0.15, height * 0.15);
    ctx.fillStyle = '#94a3b8';
    ctx.fillRect(width * 0.1, height * 0.13, width * 0.16, height * 0.13);
  } else {
    // Landslide slope contour & blocked mountain road
    ctx.fillStyle = '#14332a';
    ctx.fillRect(0, 0, width, height);
    ctx.fillStyle = '#78350f';
    ctx.beginPath();
    ctx.moveTo(width * 0.3, height * 0.16);
    ctx.lineTo(width * 0.64, height * 0.24);
    ctx.lineTo(width * 0.58, height * 0.68);
    ctx.lineTo(width * 0.26, height * 0.6);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(width * 0.08, height * 0.72);
    ctx.quadraticCurveTo(width * 0.5, height * 0.68, width * 0.92, height * 0.76);
    ctx.stroke();

    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(width * 0.71, height * 0.54, width * 0.11, height * 0.11);
  }

  // Watermark clarifying synthetic demonstration frame
  ctx.fillStyle = 'rgba(16, 24, 39, 0.85)';
  ctx.fillRect(14, 14, 360, 26);
  ctx.fillStyle = '#F2B84B';
  ctx.font = 'bold 12px monospace';
  ctx.fillText('SYNTHETIC DEMO SCENE — NOT LIVE IMAGERY', 22, 31);
}

function drawBoundingBoxes(ctx, width, height, detections) {
  detections.forEach((det) => {
    const [nx, ny, nw, nh] = det.bbox;
    const x = nx * width;
    const y = ny * height;
    const w = nw * width;
    const h = nh * height;
    const color = BOX_COLORS[det.label] || '#43C7D9';

    ctx.strokeStyle = color;
    ctx.lineWidth = 2.5;
    ctx.strokeRect(x, y, w, h);

    const labelText = `${det.label} (${Math.round(det.confidence * 100)}% demo)`;
    ctx.font = 'bold 12px monospace';
    const textWidth = ctx.measureText(labelText).width;
    const tagY = Math.max(0, y - 20);
    ctx.fillStyle = color;
    ctx.fillRect(x, tagY, textWidth + 10, 20);
    ctx.fillStyle = '#101827';
    ctx.fillText(labelText, x + 5, tagY + 14);
  });
}

export default function SyntheticSceneCanvas({
  mode = 'demo',
  sceneType = 'flood-urban',
  imageUrl = null,
  detections = [],
  showAnnotations = true,
  onCanvasReady
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const width = 960;
    const height = 540;
    canvas.width = width;
    canvas.height = height;

    if (mode === 'upload' && imageUrl) {
      const img = new Image();
      img.onload = () => {
        ctx.fillStyle = '#0c1422';
        ctx.fillRect(0, 0, width, height);
        const scale = Math.min(width / img.width, height / img.height);
        const drawW = img.width * scale;
        const drawH = img.height * scale;
        const offsetX = (width - drawW) / 2;
        const offsetY = (height - drawH) / 2;
        ctx.drawImage(img, offsetX, offsetY, drawW, drawH);

        if (showAnnotations && detections.length > 0) {
          drawBoundingBoxes(ctx, width, height, detections);
        }
        if (onCanvasReady) onCanvasReady(canvas);
      };
      img.src = imageUrl;
      return;
    }

    drawDemoTerrain(ctx, width, height, sceneType);
    if (showAnnotations && detections.length > 0) {
      drawBoundingBoxes(ctx, width, height, detections);
    }
    if (onCanvasReady) onCanvasReady(canvas);
  }, [mode, sceneType, imageUrl, detections, showAnnotations, onCanvasReady]);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-auto rounded-xl border border-[#43C7D9]/30 bg-[#0c1422]"
    />
  );
}
