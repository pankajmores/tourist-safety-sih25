import React, { useRef } from "react";
import QRCode from "qrcode.react";

export default function QRCodeCard({ value }) {
  const canvasRef = useRef();

  function downloadQR() {
    // qrcode.react renders a canvas inside a div; find canvas
    const canvas = document.querySelector("canvas");
    if (!canvas) return;
    const url = canvas.toDataURL("image/png");
    const a = document.createElement("a");
    a.href = url;
    a.download = "digital_id_qr.png";
    a.click();
  }

  return (
    <div className="bg-white p-4 rounded shadow text-center">
      <div className="inline-block p-3 rounded-md animate-pulse">
        <QRCode value={value} size={180} includeMargin={true} />
      </div>
      <div className="mt-3">
        <button onClick={downloadQR} className="bg-blue-600 text-white px-3 py-1 rounded">
          Download QR
        </button>
      </div>
    </div>
  );
}
