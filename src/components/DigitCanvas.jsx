import React, { useRef, useState, useEffect } from 'react';
import { Play, RotateCcw, Award } from 'lucide-react';

// Bounding-normalize + Centered 8x8 templates for digits 0-9
const TEMPLATES = {
  0: [
    [0, 1, 1, 1, 1, 1, 0, 0],
    [1, 1, 0, 0, 0, 1, 1, 0],
    [1, 0, 0, 0, 0, 0, 1, 0],
    [1, 0, 0, 0, 0, 0, 1, 0],
    [1, 0, 0, 0, 0, 0, 1, 0],
    [1, 0, 0, 0, 0, 0, 1, 0],
    [1, 1, 0, 0, 0, 1, 1, 0],
    [0, 1, 1, 1, 1, 1, 0, 0]
  ],
  1: [
    [0, 0, 0, 1, 1, 0, 0, 0],
    [0, 0, 1, 1, 1, 0, 0, 0],
    [0, 0, 0, 1, 1, 0, 0, 0],
    [0, 0, 0, 1, 1, 0, 0, 0],
    [0, 0, 0, 1, 1, 0, 0, 0],
    [0, 0, 0, 1, 1, 0, 0, 0],
    [0, 0, 0, 1, 1, 0, 0, 0],
    [0, 0, 1, 1, 1, 1, 0, 0]
  ],
  2: [
    [0, 1, 1, 1, 1, 1, 0, 0],
    [1, 1, 0, 0, 0, 1, 1, 0],
    [0, 0, 0, 0, 0, 1, 1, 0],
    [0, 0, 0, 1, 1, 1, 0, 0],
    [0, 0, 1, 1, 1, 0, 0, 0],
    [0, 1, 1, 0, 0, 0, 0, 0],
    [1, 1, 0, 0, 0, 0, 0, 0],
    [1, 1, 1, 1, 1, 1, 1, 1]
  ],
  3: [
    [0, 1, 1, 1, 1, 1, 0, 0],
    [1, 1, 0, 0, 0, 1, 1, 0],
    [0, 0, 0, 0, 0, 1, 1, 0],
    [0, 0, 1, 1, 1, 1, 0, 0],
    [0, 0, 0, 0, 0, 1, 1, 0],
    [0, 0, 0, 0, 0, 1, 1, 0],
    [1, 1, 0, 0, 0, 1, 1, 0],
    [0, 1, 1, 1, 1, 1, 0, 0]
  ],
  4: [
    [0, 0, 0, 1, 1, 0, 0, 0],
    [0, 0, 1, 1, 1, 0, 0, 0],
    [0, 1, 1, 0, 1, 1, 0, 0],
    [1, 1, 0, 0, 1, 1, 0, 0],
    [1, 1, 1, 1, 1, 1, 1, 1],
    [0, 0, 0, 0, 1, 1, 0, 0],
    [0, 0, 0, 0, 1, 1, 0, 0],
    [0, 0, 0, 0, 1, 1, 0, 0]
  ],
  5: [
    [1, 1, 1, 1, 1, 1, 1, 1],
    [1, 1, 0, 0, 0, 0, 0, 0],
    [1, 1, 1, 1, 1, 1, 0, 0],
    [0, 0, 0, 0, 0, 1, 1, 0],
    [0, 0, 0, 0, 0, 0, 1, 1],
    [0, 0, 0, 0, 0, 0, 1, 1],
    [1, 1, 0, 0, 0, 1, 1, 0],
    [0, 1, 1, 1, 1, 1, 0, 0]
  ],
  6: [
    [0, 1, 1, 1, 1, 1, 0, 0],
    [1, 1, 0, 0, 0, 0, 0, 0],
    [1, 1, 1, 1, 1, 0, 0, 0],
    [1, 1, 0, 0, 1, 1, 0, 0],
    [1, 1, 0, 0, 0, 1, 1, 0],
    [1, 1, 0, 0, 0, 1, 1, 0],
    [1, 1, 0, 0, 1, 1, 0, 0],
    [0, 1, 1, 1, 1, 0, 0, 0]
  ],
  7: [
    [1, 1, 1, 1, 1, 1, 1, 1],
    [0, 0, 0, 0, 0, 1, 1, 0],
    [0, 0, 0, 0, 1, 1, 0, 0],
    [0, 0, 0, 1, 1, 0, 0, 0],
    [0, 0, 1, 1, 0, 0, 0, 0],
    [0, 1, 1, 0, 0, 0, 0, 0],
    [0, 1, 1, 0, 0, 0, 0, 0],
    [0, 1, 1, 0, 0, 0, 0, 0]
  ],
  8: [
    [0, 1, 1, 1, 1, 1, 0, 0],
    [1, 1, 0, 0, 0, 1, 1, 0],
    [1, 1, 0, 0, 0, 1, 1, 0],
    [0, 1, 1, 1, 1, 1, 0, 0],
    [1, 1, 0, 0, 0, 1, 1, 0],
    [1, 1, 0, 0, 0, 1, 1, 0],
    [1, 1, 0, 0, 0, 1, 1, 0],
    [0, 1, 1, 1, 1, 1, 0, 0]
  ],
  9: [
    [0, 1, 1, 1, 1, 1, 0, 0],
    [1, 1, 0, 0, 0, 1, 1, 0],
    [1, 1, 0, 0, 0, 1, 1, 0],
    [0, 1, 1, 1, 1, 1, 1, 0],
    [0, 0, 0, 0, 0, 1, 1, 0],
    [0, 0, 0, 0, 0, 1, 1, 0],
    [1, 1, 0, 0, 0, 1, 1, 0],
    [0, 1, 1, 1, 1, 1, 0, 0]
  ]
};

export default function DigitCanvas() {
  const canvasRef = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [predictions, setPredictions] = useState([]);
  const [networkHighlight, setNetworkHighlight] = useState(null); // digit to highlight in layers

  useEffect(() => {
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      // Set background to black (like MNIST dataset)
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.lineCap = 'round';
      ctx.lineWidth = 16;
      ctx.strokeStyle = '#ffffff';
    }
  }, []);

  const getCoordinates = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    
    // Support mouse and touch events
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    
    return {
      x: ((clientX - rect.left) / rect.width) * canvas.width,
      y: ((clientY - rect.top) / rect.height) * canvas.height
    };
  };

  const startDrawing = (e) => {
    e.preventDefault();
    const coord = getCoordinates(e);
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.beginPath();
    ctx.moveTo(coord.x, coord.y);
    setIsDrawing(true);
  };

  const draw = (e) => {
    if (!isDrawing) return;
    e.preventDefault();
    const coord = getCoordinates(e);
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.lineTo(coord.x, coord.y);
    ctx.stroke();
    // Predict live as the user draws
    predictDigit();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    setPredictions([]);
    setNetworkHighlight(null);
  };

  const predictDigit = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = imgData.data;

    // 1. Locate bounding box of active pixels to normalize scaling/translation
    let minX = canvas.width, maxX = 0, minY = canvas.height, maxY = 0;
    let hasPixels = false;

    for (let y = 0; y < canvas.height; y++) {
      for (let x = 0; x < canvas.width; x++) {
        const idx = (y * canvas.width + x) * 4;
        const r = data[idx]; // Red value since high intensities are white
        if (r > 30) {
          hasPixels = true;
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
        }
      }
    }

    if (!hasPixels) {
      setPredictions([]);
      setNetworkHighlight(null);
      return;
    }

    // Pad the bounding box slightly
    const padding = 12;
    minX = Math.max(0, minX - padding);
    maxX = Math.min(canvas.width - 1, maxX + padding);
    minY = Math.max(0, minY - padding);
    maxY = Math.min(canvas.height - 1, maxY + padding);

    const width = maxX - minX + 1;
    const height = maxY - minY + 1;

    // 2. Downsample bounding box area to a virtual 8x8 grid
    const grid = Array(8).fill(0).map(() => Array(8).fill(0));
    for (let gy = 0; gy < 8; gy++) {
      for (let gx = 0; gx < 8; gx++) {
        // Pixel coordinates in original canvas
        const sxStart = minX + Math.floor((gx * width) / 8);
        const sxEnd = minX + Math.floor(((gx + 1) * width) / 8);
        const syStart = minY + Math.floor((gy * height) / 8);
        const syEnd = minY + Math.floor(((gy + 1) * height) / 8);

        let totalIntensity = 0;
        let count = 0;

        for (let py = syStart; py < syEnd; py++) {
          for (let px = sxStart; px < sxEnd; px++) {
            const idx = (py * canvas.width + px) * 4;
            totalIntensity += data[idx];
            count++;
          }
        }
        grid[gy][gx] = count > 0 ? (totalIntensity / count) / 255 : 0;
      }
    }

    // 3. Compute cosine similarity between the centered grid and all templates
    const scores = [];
    for (let d = 0; d < 10; d++) {
      const template = TEMPLATES[d];
      let dotProduct = 0;
      let drawnNormSq = 0;
      let tempNormSq = 0;

      for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
          const u = grid[r][c];
          const v = template[r][c];
          dotProduct += u * v;
          drawnNormSq += u * u;
          tempNormSq += v * v;
        }
      }

      const similarity = tempNormSq > 0 && drawnNormSq > 0
        ? dotProduct / (Math.sqrt(drawnNormSq) * Math.sqrt(tempNormSq))
        : 0;

      scores.push({ digit: d, val: similarity });
    }

    // Softmax-like scaling of scores to turn similarities into nice percent confidences
    const expScores = scores.map(s => ({ digit: s.digit, exp: Math.exp(s.val * 8) })); // multiplier increases confidence contrast
    const sumExp = expScores.reduce((acc, curr) => acc + curr.exp, 0);
    const finalProbs = expScores.map(s => ({
      digit: s.digit,
      confidence: Math.round((s.exp / sumExp) * 100)
    })).sort((a, b) => b.confidence - a.confidence);

    setPredictions(finalProbs);
    if (finalProbs.length > 0 && finalProbs[0].confidence > 25) {
      setNetworkHighlight(finalProbs[0].digit);
    } else {
      setNetworkHighlight(null);
    }
  };

  return (
    <div className="bg-slate-50 dark:bg-slate-900/40 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 md:p-8 shadow-sm">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        
        {/* Draw block */}
        <div className="flex flex-col items-center">
          <div className="relative border border-slate-200 dark:border-slate-700 rounded-2xl overflow-hidden shadow-inner w-[240px] h-[240px] md:w-[260px] md:h-[260px] cursor-crosshair">
            <canvas
              ref={canvasRef}
              width={260}
              height={260}
              onMouseDown={startDrawing}
              onMouseMove={draw}
              onMouseUp={stopDrawing}
              onMouseLeave={stopDrawing}
              onTouchStart={startDrawing}
              onTouchMove={draw}
              onTouchEnd={stopDrawing}
              className="w-full h-full block bg-slate-900"
            />
            {predictions.length === 0 && (
              <div className="absolute inset-0 pointer-events-none flex flex-col items-center justify-center text-slate-500 text-center p-4">
                <span className="text-[10px] font-black uppercase tracking-wider bg-slate-800/80 text-violet-400 px-3 py-1 rounded-full mb-2">MNIST Live Canvas</span>
                <p className="text-[11px] font-medium leading-normal max-w-[150px]">
                  Draw a digit from 0 to 9 here using mouse or touch
                </p>
              </div>
            )}
          </div>
          
          <div className="flex gap-3 mt-4">
            <button
              onClick={clearCanvas}
              className="flex items-center gap-1.5 px-4 py-2 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-bold text-xs rounded-xl shadow-sm cursor-pointer transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Clear</span>
            </button>
            <button
              onClick={predictDigit}
              className="flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-violet-600 to-pink-500 text-white hover:scale-[1.02] font-bold text-xs rounded-xl shadow-md cursor-pointer transition-all"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>Predict</span>
            </button>
          </div>
        </div>

        {/* Neural Net Graph/Confidence Predictions output */}
        <div className="flex flex-col h-full justify-between">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Award className="w-5 h-5 text-violet-500 animate-pulse" />
              <h4 className="font-bold text-slate-800 dark:text-white text-sm">Classification Results</h4>
            </div>
            
            {predictions.length === 0 ? (
              <div className="py-12 text-center text-slate-400 text-xs font-semibold">
                No active strokes detected. Draw a digit to feed input layers.
              </div>
            ) : (
              <div className="space-y-3">
                {predictions.slice(0, 3).map((pred, i) => (
                  <div key={i} className="flex flex-col">
                    <div className="flex justify-between items-center text-xs font-extrabold mb-1">
                      <span className="text-slate-700 dark:text-slate-300">Digit: {pred.digit}</span>
                      <span className={i === 0 ? "text-violet-500" : "text-slate-400"}>{pred.confidence}% Match</span>
                    </div>
                    {/* Glowing bar */}
                    <div className="w-full bg-slate-200/60 dark:bg-slate-800 rounded-full h-2 overflow-hidden shadow-inner">
                      <div 
                        className={`h-full rounded-full transition-all duration-300 ${i === 0 ? 'bg-gradient-to-r from-violet-600 to-pink-500' : 'bg-slate-400'}`}
                        style={{ width: `${pred.confidence}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* SVG Neural Layer Node Graph */}
          <div className="mt-8 border-t border-slate-100 dark:border-slate-800/80 pt-6">
            <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-3">Model Layer Visualization</p>
            <div className="flex items-center justify-between px-2 bg-slate-900 border border-slate-800 rounded-2xl py-4 h-24 overflow-hidden shadow-inner">
              
              {/* Input Nodes layer */}
              <div className="flex flex-col gap-1.5 justify-center">
                {[1, 2, 3].map((node) => (
                  <div 
                    key={node} 
                    className={`w-3 h-3 rounded-full border border-violet-400/30 transition-all duration-300 ${predictions.length > 0 ? 'bg-violet-400 shadow-[0_0_8px_rgba(167,139,250,0.8)] animate-pulse' : 'bg-slate-800'}`} 
                  />
                ))}
              </div>

              {/* Connecting lines representations */}
              <div className="flex-grow mx-3 relative h-16 flex items-center justify-center opacity-40">
                <svg className="w-full h-full absolute inset-0 text-violet-500/20" viewBox="0 0 100 60">
                  <path d="M 5,10 L 95,15 M 5,10 L 95,30 M 5,10 L 95,45" stroke="currentColor" strokeWidth="1" />
                  <path d="M 5,30 L 95,15 M 5,30 L 95,30 M 5,30 L 95,45" stroke="currentColor" strokeWidth="1" />
                  <path d="M 5,50 L 95,15 M 5,50 L 95,30 M 5,50 L 95,45" stroke="currentColor" strokeWidth="1" />
                </svg>
              </div>

              {/* Hidden Layer Nodes */}
              <div className="flex flex-col gap-1.5 justify-center">
                {[1, 2].map((node) => (
                  <div 
                    key={node} 
                    className={`w-3 h-3 rounded-full border border-violet-400/30 transition-all duration-300 ${predictions.length > 0 ? 'bg-pink-400 shadow-[0_0_8px_rgba(244,114,182,0.8)] animate-pulse' : 'bg-slate-800'}`} 
                  />
                ))}
              </div>

              {/* Connecting lines 2 */}
              <div className="flex-grow mx-3 relative h-16 flex items-center justify-center opacity-40">
                <svg className="w-full h-full absolute inset-0 text-pink-500/20" viewBox="0 0 100 60">
                  <path d="M 5,15 L 95,30 M 5,45 L 95,30" stroke="currentColor" strokeWidth="1" />
                </svg>
              </div>

              {/* Output Node (highlights if top prediction corresponds) */}
              <div className="flex flex-col items-center justify-center pr-2">
                <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center text-xs font-black transition-all duration-300 ${networkHighlight !== null ? 'bg-violet-600 border-pink-400 text-white shadow-[0_0_12px_rgba(167,139,250,0.8)] animate-bounce' : 'bg-slate-800 border-slate-700 text-slate-500'}`}>
                  {networkHighlight !== null ? networkHighlight : '?'}
                </div>
                <span className="text-[8px] font-bold text-slate-400 uppercase mt-1">Output</span>
              </div>

            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
