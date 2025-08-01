import React, { useState, useRef, useEffect } from 'react';
import { ModuleRegistry, AllCommunityModule } from 'ag-grid-community';
import { AgGridReact } from 'ag-grid-react';
import { useDispatch, useSelector } from 'react-redux';
import { setSelectedProducts } from "../reduxstore/slice";
import toast from 'react-hot-toast';

ModuleRegistry.registerModules([AllCommunityModule]);

const AgGridTable = () => {
    const gridRef = useRef();
    const dispatch = useDispatch()
    const barcode = useSelector((state) => state.product.scannedBarcode);
    const [scannedData, setScannedData] = useState([])

    const [rowData, setRowData] = useState([
        { sku: "sku-001", gs_code: "gs-001", item: 64950, box: 'Box A' },
        { sku: "ABC-abc-1234", gs_code: "gs-002", item: 75000, box: 'Box B' },
        { sku: "sku-003", gs_code: "gs-003", item: 82500, box: 'Box C' },
        { sku: "Mohit-abc-1234", gs_code: "gs-004", item: 90200, box: 'Box D' },
        { sku: "sku-005", gs_code: "gs-005", item: 61500, box: 'Box E' },
        { sku: "ABC-abc-1236", gs_code: "gs-006", item: 61502, box: 'Box F' },
        { sku: "sku-007", gs_code: "gs-007", item: 61505, box: 'Box G' },
    ]);

    const [colDefs] = useState([
        { field: "sku", headerName: 'Sku', flex: 1, minWidth: 100 },
        { field: "gs_code", headerName: 'GS Code', flex: 1, minWidth: 100 },
        { field: "item", headerName: 'Item', flex: 1, minWidth: 80 },
        { field: "box", headerName: 'Box', flex: 1, minWidth: 80 },
    ]);

    const OnSaveData = async () => {
        try {
            dispatch(setSelectedProducts(scannedData))
            toast.success(`Saved`);
        } catch (err) {
            throw new Error(err)
        }
    }

    useEffect(() => {
        if (!barcode || !gridRef.current?.api) return;

        const api = gridRef.current.api;

        // 1️⃣ Find the index of the target row
        const targetIndex = rowData?.findIndex(row => row?.sku === barcode);

        if (targetIndex !== -1) {
            const pageSize = api.paginationGetPageSize();
            const targetPage = Math.floor(targetIndex / pageSize);

            // 2️⃣ Go to the page containing the scanned item
            api.paginationGoToPage(targetPage);

            // 3️⃣ After small delay, highlight the row
            setTimeout(() => {
                const rowNode = api.getRowNode(barcode);

                if (rowNode) {
                    const exists = scannedData.some(p => p.sku === rowNode.id);

                    if (!exists) {
                        toast.success(`${rowNode.id} Product Found!`);
                        setScannedData(prev => [...prev, rowNode.data]);
                    } else {
                        toast.success(`${rowNode.id} Product Already Selected!`);
                    }

                    rowNode.setSelected(true);
                    api.ensureNodeVisible(rowNode);
                }
            }, 100);
        } else {
            toast.error(`Product Not Found!`);
        }
    }, [barcode]);

    const handleRowClick = (event) => {
        const clickedSku = event.data.sku;
        const exists = scannedData.some(item => item.sku === clickedSku);
        if (exists) {
            setScannedData(prev => prev.filter(item => item.sku !== clickedSku));
            event.node.setSelected(false);
            event.api.refreshCells({
                rowNodes: [event.node],
                
            });
            toast.error(`${clickedSku} deselected!`);
        }
    }

    return (

        <div className="ag-theme-alpine w-full overflow-x-auto">
            <div className='w-full '>
                <AgGridReact
                    ref={gridRef}
                    rowHeight={50}
                    rowData={rowData}
                    columnDefs={colDefs}
                    rowSelection={{ type: 'single' }}
                    getRowId={(params) => params.data.sku}
                    pagination={true}
                    paginationPageSize={5}
                    paginationPageSizeSelector={[5, 10, 20, 50, 100]}
                    // onRowClicked={handleRowClick}
                    getRowClass={(params) => {
                        return params.data.sku === barcode ? 'highlight-row' : scannedData?.some(p => p.sku === params?.data?.sku) ? 'highlight-row' : '';
                    }}
                    defaultColDef={{
                        resizable: true,
                        sortable: true,
                        filter: false,
                        cellStyle: { display: 'flex', alignItems: 'center', justifyContent: 'center' }
                    }}
                    domLayout="autoHeight"
                />
            </div>
            <div className="flex flex-row justify-end mt-2">
                <button disabled={scannedData?.length === 0 ? true : false} onClick={() => OnSaveData()} className={`px-5 py-2 [background:linear-gradient(103.45deg,_rgb(97,65,25)_-11.68%,_rgb(205,154,80)_48.54%,_rgb(97,65,25)_108.76%)] text-amber-50 rounded-sm  ${scannedData?.length === 0 ? 'opacity-50  cursor-not-allowed' : 'cursor-pointer'}`}>Save</button>
            </div>
        </div>
    );
};

export default AgGridTable;
