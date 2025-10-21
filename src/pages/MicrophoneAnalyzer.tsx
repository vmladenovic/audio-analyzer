import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Home, Play, Square, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useMicrophone } from '@/hooks/useMicrophone';
import { MicrophoneSelector } from '@/components/microphone/MicrophoneSelector';
import { AudioVisualizer } from '@/components/microphone/AudioVisualizer';
import { useAuth } from '@/contexts/AuthContext';

export default function MicrophoneAnalyzer() {
  const { user, logout } = useAuth();
  const {
    devices,
    selectedDevice,
    setSelectedDevice,
    isRecording,
    startRecording,
    stopRecording,
    audioLevel,
    error
  } = useMicrophone();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Navigation Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Link 
                to="/" 
                className="flex items-center space-x-2 text-gray-700 hover:text-blue-600 transition-colors"
              >
                <Home className="h-5 w-5" />
                <span className="font-medium">Home</span>
              </Link>
              <div className="h-6 w-px bg-gray-300"></div>
              <h1 className="text-xl font-semibold text-gray-900">Microphone Analyzer</h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">Welcome, {user?.name}</span>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={logout}
                className="text-gray-600 hover:text-gray-900"
              >
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto p-6 space-y-6">
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-bold text-gray-900">Real-time Audio Analysis</h2>
          <p className="text-gray-600">Monitor your microphone input and visualize audio levels in real-time</p>
        </div>

        {error && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        <div className="grid gap-6 md:grid-cols-2">
          {/* Controls Card */}
          <Card>
            <CardHeader>
              <CardTitle>Audio Controls</CardTitle>
              <CardDescription>
                Select your microphone and start analyzing audio input
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <MicrophoneSelector
                devices={devices}
                selectedDevice={selectedDevice}
                onDeviceChange={setSelectedDevice}
                disabled={isRecording}
              />
              
              <div className="flex gap-2">
                <Button
                  onClick={startRecording}
                  disabled={isRecording || !selectedDevice}
                  className="flex-1"
                  size="lg"
                >
                  <Play className="h-4 w-4 mr-2" />
                  Start Analysis
                </Button>
                
                <Button
                  onClick={stopRecording}
                  disabled={!isRecording}
                  variant="destructive"
                  className="flex-1"
                  size="lg"
                >
                  <Square className="h-4 w-4 mr-2" />
                  Stop Analysis
                </Button>
              </div>

              {isRecording && (
                <div className="text-center p-4 bg-green-50 rounded-lg border border-green-200">
                  <div className="flex items-center justify-center space-x-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-green-700 font-medium">Recording Active</span>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Visualizer Card */}
          <Card>
            <CardHeader>
              <CardTitle>Audio Visualization</CardTitle>
              <CardDescription>
                Real-time audio level monitoring and visualization
              </CardDescription>
            </CardHeader>
            <CardContent>
              <AudioVisualizer 
                audioLevel={audioLevel} 
                isActive={isRecording} 
              />
              
              <div className="mt-4 text-center">
                <div className="text-2xl font-mono font-bold text-blue-600">
                  {Math.round(audioLevel * 100)}%
                </div>
                <div className="text-sm text-gray-500">Audio Level</div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Instructions Card */}
        <Card>
          <CardHeader>
            <CardTitle>How to Use</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-3">
              <div className="text-center space-y-2">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
                  <span className="text-blue-600 font-bold">1</span>
                </div>
                <h3 className="font-medium">Select Microphone</h3>
                <p className="text-sm text-gray-600">Choose your preferred audio input device from the dropdown</p>
              </div>
              
              <div className="text-center space-y-2">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
                  <span className="text-blue-600 font-bold">2</span>
                </div>
                <h3 className="font-medium">Start Analysis</h3>
                <p className="text-sm text-gray-600">Click "Start Analysis" to begin monitoring your microphone</p>
              </div>
              
              <div className="text-center space-y-2">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
                  <span className="text-blue-600 font-bold">3</span>
                </div>
                <h3 className="font-medium">Monitor Levels</h3>
                <p className="text-sm text-gray-600">Watch the real-time visualization and audio level percentage</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}