import React from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Mic } from 'lucide-react';

interface MicrophoneDevice {
  deviceId: string;
  label: string;
}

interface MicrophoneSelectorProps {
  devices: MicrophoneDevice[];
  selectedDevice: string;
  onDeviceChange: (deviceId: string) => void;
  disabled?: boolean;
}

export const MicrophoneSelector: React.FC<MicrophoneSelectorProps> = ({
  devices,
  selectedDevice,
  onDeviceChange,
  disabled = false
}) => {
  // Filter out devices with empty deviceIds to prevent Select.Item errors
  const validDevices = devices.filter(device => device.deviceId && device.deviceId.trim() !== '');

  return (
    <div className="space-y-2">
      <Label htmlFor="microphone-select" className="flex items-center gap-2">
        <Mic className="h-4 w-4" />
        Select Microphone
      </Label>
      <Select 
        value={selectedDevice} 
        onValueChange={onDeviceChange}
        disabled={disabled || validDevices.length === 0}
      >
        <SelectTrigger id="microphone-select" className="w-full">
          <SelectValue placeholder="Choose a microphone..." />
        </SelectTrigger>
        <SelectContent>
          {validDevices.length === 0 ? (
            <SelectItem value="no-devices" disabled>
              No microphones found
            </SelectItem>
          ) : (
            validDevices.map((device) => (
              <SelectItem key={device.deviceId} value={device.deviceId}>
                {device.label}
              </SelectItem>
            ))
          )}
        </SelectContent>
      </Select>
    </div>
  );
};