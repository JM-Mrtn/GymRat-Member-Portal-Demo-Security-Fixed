"use client";

import { useEffect, useRef, useState } from "react";
import { Camera, CameraOff, Keyboard, ScanLine } from "lucide-react";

type Props = { onScan: (value: string) => Promise<void> | void };

export function QRScanner({ onScan }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const controlsRef = useRef<{ stop: () => void } | null>(null);
  const armedRef = useRef(true);
  const [armed, setArmed] = useState(true);
  const [running, setRunning] = useState(false);
  const [manual, setManual] = useState("");
  const [cameraError, setCameraError] = useState("");

  async function startCamera() {
    setCameraError("");
    armedRef.current = true;
    setArmed(true);
    try {
      const { BrowserQRCodeReader } = await import("@zxing/browser");
      const reader = new BrowserQRCodeReader();
      const devices = await BrowserQRCodeReader.listVideoInputDevices();
      const preferred = devices.find((device) => /back|rear|environment/i.test(device.label)) || devices[devices.length - 1];
      const controls = await reader.decodeFromVideoDevice(preferred?.deviceId, videoRef.current!, async (result) => {
        if (!result) return;
        const value = result.getText().trim();
        if (!value || !armedRef.current) return;
        armedRef.current = false;
        setArmed(false);
        await onScan(value);
      });
      controlsRef.current = controls;
      setRunning(true);
    } catch (error) {
      setCameraError(error instanceof Error ? error.message : "Could not start camera. Use the manual token field instead.");
      setRunning(false);
    }
  }

  function stopCamera() {
    controlsRef.current?.stop();
    controlsRef.current = null;
    setRunning(false);
  }

  function armNextScan() {
    armedRef.current = true;
    setArmed(true);
  }

  useEffect(() => () => controlsRef.current?.stop(), []);

  async function submitManual(event: React.FormEvent) {
    event.preventDefault();
    if (!manual.trim()) return;
    await onScan(manual.trim());
    setManual("");
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div><p className="eyebrow">Staff QR scanner</p><h2 className="mt-1 text-xl font-black">Scan member code</h2></div>
        <button type="button" onClick={running ? stopCamera : startCamera} className="btn-primary !px-4 !py-2.5">
          {running ? <><CameraOff size={16} /> Stop camera</> : <><Camera size={16} /> Start camera</>}
        </button>
      </div>
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-black">
        <video ref={videoRef} className={`aspect-video w-full object-cover ${running ? "block" : "hidden"}`} muted playsInline />
        <div className={`${running ? "hidden" : "grid"} aspect-video place-items-center text-center`}>
          <div><ScanLine className="mx-auto text-gymyellow" size={38} /><p className="mt-3 text-sm font-semibold">Camera scanner is off</p><p className="mt-1 text-xs text-slate-500">Start the camera or use the manual token field below.</p></div>
        </div>
      </div>
      {cameraError && <p className="text-xs text-amber-200">{cameraError}</p>}
      {running && !armed && <button type="button" onClick={armNextScan} className="btn-secondary w-full">Arm scanner for next member</button>}
      {running && armed && <p className="text-xs text-emerald-300">Scanner is ready for one QR read.</p>}
      <form onSubmit={submitManual} className="flex gap-2">
        <div className="relative flex-1"><Keyboard className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} /><input className="field pl-10" value={manual} onChange={(e) => setManual(e.target.value)} placeholder="Paste QR token for testing" /></div>
        <button className="btn-secondary" type="submit">Submit</button>
      </form>
      <p className="text-xs leading-5 text-slate-500">Demo scanner: use HTTPS or localhost for camera access. The same QR cannot be accepted again for 30 seconds.</p>
    </div>
  );
}
