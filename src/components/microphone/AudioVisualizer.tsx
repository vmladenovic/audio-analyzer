import React, { useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface AudioVisualizerProps {
  audioLevel: number;
  isRecording: boolean;
}

export const AudioVisualizer: React.FC<AudioVisualizerProps> = ({ audioLevel, isRecording }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();
  const dataPointsRef = useRef<number[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const draw = () => {
      const { width, height } = canvas;
      
      // Clear canvas
      ctx.clearRect(0, 0, width, height);
      
      // Add current audio level to data points
      if (isRecording) {
        dataPointsRef.current.push(audioLevel);
        // Keep only last 100 data points
        if (dataPointsRef.current.length > 100) {
          dataPointsRef.current.shift();
        }
      }

      // Draw grid
      ctx.strokeStyle = '#e5e7eb';
      ctx.lineWidth = 1;
      
      // Horizontal grid lines
      for (let i = 0; i <= 10; i++) {
        const y = (height / 10) * i;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }
      
      // Vertical grid lines
      for (let i = 0; i <= 20; i++) {
        const x = (width / 20) * i;
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }

      // Draw audio level line
      if (dataPointsRef.current.length > 1) {
        ctx.strokeStyle = isRecording ? '#3b82f6' : '#9ca3af';
        ctx.lineWidth = 2;
        ctx.beginPath();

        const stepX = width / (dataPointsRef.current.length - 1);
        
        dataPointsRef.current.forEach((level, index) => {
          const x = index * stepX;
          const y = height - (level * height);
          
          if (index === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        });
        
        ctx.stroke();

        // Draw current level indicator
        if (isRecording && dataPointsRef.current.length > 0) {
          const currentLevel = dataPointsRef.current[dataPointsRef.current.length - 1];
          const currentY = height - (currentLevel * height);
          
          ctx.fillStyle = '#ef4444';
          ctx.beginPath();
          ctx.arc(width - 5, currentY, 4, 0, 2 * Math.PI);
          ctx.fill();
        }
      }

      // Draw current level bar on the right
      const barWidth = 20;
      const barX = width - barWidth - 10;
      const barHeight = height - 20;
      const barY = 10;
      
      // Bar background
      ctx.fillStyle = '#f3f4f6';
      ctx.fillRect(barX, barY, barWidth, barHeight);
      
      // Bar fill
      const fillHeight = audioLevel * barHeight;
      const gradient = ctx.createLinearGradient(0, barY + barHeight, 0, barY);
      gradient.addColorStop(0, '#22c55e');
      gradient.addColorStop(0.5, '#eab308');
      gradient.addColorStop(1, '#ef4444');
      
      ctx.fillStyle = gradient;
      ctx.fillRect(barX, barY + barHeight - fillHeight, barWidth, fillHeight);
      
      // Bar border
      ctx.strokeStyle = '#d1d5db';
      ctx.lineWidth = 1;
      ctx.strokeRect(barX, barY, barWidth, barHeight);

      animationRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [audioLevel, isRecording]);

  // Clear data when recording stops
  useEffect(() => {
    if (!isRecording) {
      dataPointsRef.current = [];
    }
  }, [isRecording]);

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          Audio Level Visualization
          <div className="flex items-center gap-2">
            <div 
              className={`w-3 h-3 rounded-full ${
                isRecording ? 'bg-red-500 animate-pulse' : 'bg-gray-400'
              }`}
            />
            <span className="text-sm font-normal">
              {isRecording ? 'Recording' : 'Stopped'}
            </span>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="relative">
          <canvas
            ref={canvasRef}
            width={600}
            height={200}
            className="w-full h-48 border rounded-md bg-white"
            style={{ maxHeight: '200px' }}
          />
          <div className="mt-2 text-sm text-gray-600">
            Current Level: {Math.round(audioLevel * 100)}%
          </div>
        </div>
      </CardContent>
    </Card>
  );
};