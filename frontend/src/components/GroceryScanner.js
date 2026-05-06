import React, { useState } from 'react';
import { Camera, Upload, CheckCircle2, X } from 'lucide-react';

const GroceryScanner = ({ onBack }) => {
  const [isScanning, setIsScanning] = useState(false);
  const [scanComplete, setScanComplete] = useState(false);

  const handleSimulateScan = () => {
    setIsScanning(true);
    // Simulate a 2-second OCR processing time
    setTimeout(() => {
      setIsScanning(false);
      setScanComplete(true);
    }, 2000);
  };

  return (
    <div className="p-6 min-h-screen bg-brand-pink flex flex-col">
      <div className="flex justify-between items-center mb-8">
        <button onClick={onBack} className="p-2 bg-white rounded-xl shadow-sm"><X size={20}/></button>
        <h2 className="text-xl font-bold text-brand-dark">Upload Grocery Bill</h2>
        <div className="w-10" /> {/* Spacer */}
      </div>

      {!scanComplete ? (
        <div className="flex-1 flex flex-col justify-center items-center">
          <div className="w-full aspect-[3/4] bg-white rounded-[3rem] border-4 border-dashed border-pink-200 flex flex-col items-center justify-center relative overflow-hidden">
            {isScanning ? (
              <div className="absolute inset-0 bg-brand-accent/10 flex flex-col items-center justify-center">
                <div className="w-full h-1 bg-brand-accent shadow-[0_0_15px_#ED64A6] animate-pulse" />
                <p className="mt-4 font-bold text-brand-accent animate-bounce">Analyzing Bill...</p>
              </div>
            ) : (
              <>
                <Camera size={48} className="text-pink-200 mb-4" />
                <p className="text-gray-400 text-sm px-10 text-center">
                  Align your grocery receipt within the frame
                </p>
              </>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4 w-full mt-8">
            <button 
              onClick={handleSimulateScan}
              className="py-4 bg-brand-accent text-white rounded-2xl font-bold flex items-center justify-center gap-2"
            >
              <Camera size={20} /> Capture
            </button>
            <button className="py-4 bg-white text-gray-600 rounded-2xl font-bold border border-pink-100 flex items-center justify-center gap-2">
              <Upload size={20} /> Gallery
            </button>
          </div>
        </div>
      ) : (
        <div className="flex-1 flex flex-col items-center justify-center text-center">
          <div className="w-20 h-20 bg-green-100 text-green-500 rounded-full flex items-center justify-center mb-6">
            <CheckCircle2 size={40} />
          </div>
          <h3 className="text-2xl font-bold text-brand-dark mb-2">Bill Scanned!</h3>
          <p className="text-gray-500 text-sm mb-8">
            We've identified 12 items and added them to your inventory to track expiration.
          </p>
          <button 
            onClick={onBack}
            className="w-full py-4 bg-brand-accent text-white rounded-2xl font-bold"
          >
            Go to Inventory
          </button>
        </div>
      )}
    </div>
  );
};

export default GroceryScanner;