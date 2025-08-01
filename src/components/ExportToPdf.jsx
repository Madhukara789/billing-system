import React from 'react'
import { jsPDF } from 'jspdf'
import { autoTable } from 'jspdf-autotable'
import { useSelector } from 'react-redux';
import { useState } from 'react';
import toast from 'react-hot-toast';

const ExportToPdf = () => {
    const storeBarcodeData = useSelector((state) => state.product.selectedProducts);
    const [url, setUrl] = useState('')

    const exportDataPdf = async () => {
        try {
            const doc = new jsPDF();
            doc.text("Product List", 14, 10);
            const tableColumn = ["SKU", "GS Code", "Item", "Box"];
            const tableRows = storeBarcodeData?.map((item) => [
                item.sku,
                item.gs_code,
                item.item,
                item.box,
            ]);
            autoTable(doc, {
                body: [
                    [{ content: 'Text', colSpan: 2, rowSpan: 2, styles: { halign: 'center' } }],
                ],
                head: [tableColumn],
                body: tableRows,
                startY: 20,
            });
            const pdfBlob = doc.output('blob');
            const pdfURL = URL.createObjectURL(pdfBlob);
            setUrl(pdfURL)
            doc.save("Product-data.pdf");
            toast.success("Exported Successfully");
        } catch (err) {
            toast.error("Something went wrong");
            throw new Error(err)
        }
    }

    return (
        <div>
            <button onClick={() => exportDataPdf()} className='px-3 py-1 [background:linear-gradient(103.45deg,_rgb(97,65,25)_-11.68%,_rgb(205,154,80)_48.54%,_rgb(97,65,25)_108.76%)] text-amber-50 rounded-sm cursor-pointer'>Export PDF</button>
        </div>
    )
}

export default ExportToPdf
