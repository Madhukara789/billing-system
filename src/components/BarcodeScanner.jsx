import React, { useEffect, useRef } from 'react';
import Quagga from 'quagga';
import { FaBarcode } from 'react-icons/fa';
import { useState } from "react";
import { useDispatch } from 'react-redux';
import { setScannedBarcode } from '../reduxstore/slice';

const BarcodeScanner = ({ onDetected }) => {
  const scannerRef = useRef(null);
  const dispatch = useDispatch()
  const [barcode, setBarcode] = useState('');
  const [showScanner, setShowScanner] = useState(false);

  useEffect(() => {
    if (scannerRef.current) {
      Quagga.init({
        inputStream: {
          type: "LiveStream",
          target: scannerRef.current,
          constraints: {
            facingMode: "environment"
          }
        },
        decoder: {
          readers: ["code_128_reader", "ean_reader", "upc_reader"]
        },
        locate: true
      }, (err) => {
        if (err) {
          console.error(err);
          return;
        }
        Quagga.start();
      });



      Quagga.onDetected((result) => {
        const code = result?.codeResult?.code;
        if (code) {
          setBarcode(code);
          new Audio('/beep.mp3').play();
          dispatch(setScannedBarcode(code));
          // Quagga.stop();
        }
      });

      return () => {
        Quagga.stop();
        Quagga.offProcessed();
        Quagga.offDetected();
      };
    }
  }, [showScanner]);

  return (
    <div className="text-center mt-6">
      <h2 className="lg:text-xl font-semibold text-sm">
        {barcode && showScanner && <p>Detected Barcode :{barcode}</p>
        }
      </h2>

      <button
        onClick={() => setShowScanner(true)}
        className="flex items-center gap-2 px-5 py-1 mt-5 mx-auto text-white [background:linear-gradient(103.45deg,_rgb(97,65,25)_-11.68%,_rgb(205,154,80)_48.54%,_rgb(97,65,25)_108.76%)] rounded-lg text-base font-medium hover:bg-blue-700 transition"
      >
        <FaBarcode size={20} />
        Scan Barcode
      </button>

      {showScanner && (
        <div className="mt-5">
          <div
            ref={scannerRef}
            className="relative overflow-hidden mx-auto border border-black  lg:w-[30%] md:w-[40%] lg:h-[150px] md:h-[200px] h-[150px]"

          ></div>

          <button
            onClick={() => setShowScanner(false)}
            className="mt-3 px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition"
          >
            Cancel
          </button>
        </div>
      )}
    </div>
  );
};

export default BarcodeScanner;









// Quagga.onProcessed((result) => {
//               const ctx = Quagga.canvas.ctx.overlay;
//               const canvas = Quagga.canvas.dom.overlay;
//               if (result) {
//                   ctx.clearRect(0, 0, canvas.width, canvas.height);

//                   if (result.boxes) {
//                       result.boxes
//                           .filter(b => b !== result.box)
//                           .forEach(b => {
//                               Quagga.ImageDebug.drawPath(b, { x: 0, y: 1 }, ctx, {
//                                   color: 'blue',
//                                   lineWidth: 2
//                               });
//                           });
//                   }

//                   if (result.box) {
//                       Quagga.ImageDebug.drawPath(result.box, { x: 0, y: 1 }, ctx, {
//                           color: 'blue',
//                           lineWidth: 4
//                       });
//                   }

//                   if (result.line) {
//                       Quagga.ImageDebug.drawPath(result.line, { x: 'x', y: 'y' }, ctx, {
//                           color: 'red',
//                           lineWidth: 3
//                       });
//                   }
//               }
//           });
