import React, { useRef, useState, useEffect } from "react";
import { useDispatch, useSelector } from 'react-redux';
import { setScannedBarcode } from "../reduxstore/slice";

function BarcodeDetect() {
    const dispatch = useDispatch()
     const detectbarcode = useSelector((state) => state.product.scannedBarcode);
    const [barcode, setBarcode] = useState("");
    const inputRef = useRef(null);

    useEffect(() => {
        inputRef.current.focus();
    }, []);

    const handleKeyDown = (e) => {
        if (e.key === "Enter") {
            dispatch(setScannedBarcode(barcode));
        }
    };

    return (
        <div>
            <input
                ref={inputRef}
                type="text"
                value={barcode ? barcode : detectbarcode}
                onChange={(e) => setBarcode(e.target.value)}
                onKeyDown={handleKeyDown}
                className="outline-0 border-0 text-[#614119] font-semibold"
                placeholder="Enter Barcode..."
            />
        </div>
    );
}

export default BarcodeDetect;
