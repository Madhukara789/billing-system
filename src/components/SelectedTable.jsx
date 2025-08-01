import React, { useState } from 'react';
import { ModuleRegistry, AllCommunityModule } from 'ag-grid-community';
import { AgGridReact } from 'ag-grid-react';
import { useSelector } from 'react-redux';

ModuleRegistry.registerModules([AllCommunityModule]);

const SelectedTable = () => {
    const storeBarcodeData = useSelector((state) => state.product.selectedProducts);

    const [colDefs] = useState([
        { field: "sku", headerName: 'Sku', flex: 1, minWidth: 100 },
        { field: "gs_code", headerName: 'GS Code', flex: 1, minWidth: 100 },
        { field: "item", headerName: 'Item', flex: 1, minWidth: 80 },
        { field: "box", headerName: 'Box', flex: 1, minWidth: 80 },
    ]);


    return (
        <div className="ag-theme-alpine w-full overflow-x-auto">
            <div className='w-full'>
                <AgGridReact
                    rowHeight={50}
                    rowData={storeBarcodeData}
                    columnDefs={colDefs}
                    pagination={true}
                    paginationPageSize={5}
                    paginationPageSizeSelector={[5, 10, 20, 50, 100]}
                    defaultColDef={{
                        resizable: true,
                        sortable: true,
                        filter: false,
                        cellStyle: { display: 'flex', alignItems: 'center', justifyContent: 'center' }
                    }}
                    domLayout="autoHeight"
                />
            </div>
        </div>
    );
};

export default SelectedTable;
