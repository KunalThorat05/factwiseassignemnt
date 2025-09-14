import React, { useState, useMemo } from "react";
import { AgGridReact } from "ag-grid-react";
import { ModuleRegistry, AllCommunityModule } from 'ag-grid-community';
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";
import employees from "../utils/jsonData/employees.json"; 


ModuleRegistry.registerModules([AllCommunityModule]);

export default function Dashboard() {
  const [rowData] = useState(employees.employees);

  const columnDefs = useMemo(() => [
    { headerName: "ID", field: "id", width: 80, sortable: true },
    { headerName: "Name", valueGetter: p => `${p.data.firstName} ${p.data.lastName}`, sortable: true, filter: true },
    { headerName: "Email", field: "email", flex: 1 },
    { headerName: "Department", field: "department", sortable: true, filter: true },
    { headerName: "Position", field: "position", sortable: true },
    { headerName: "Salary ($)", field: "salary", sortable: true, valueFormatter: p => `$${p.value.toLocaleString()}` },
    { headerName: "Hire Date", field: "hireDate", sortable: true },
    { headerName: "Age", field: "age", sortable: true, filter: "agNumberColumnFilter" },
    { headerName: "Location", field: "location", sortable: true, filter: true },
    { headerName: "Performance", field: "performanceRating", sortable: true, filter: true, cellRenderer: p => "⭐".repeat(Math.round(p.value)) },
    { headerName: "Projects", field: "projectsCompleted", sortable: true },
    { headerName: "Active", field: "isActive", cellRenderer: p => p.value ? "✅ Active" : "❌ Inactive" },
    { headerName: "Manager", field: "manager" }
  ], []);

  return (
    <div style={{ height: "100vh", padding: "20px", background: "#f9fafb" }}>
      <h2 style={{ marginBottom: "10px", fontFamily: "sans-serif" }}>📊 Employee Dashboard</h2>
      <div className="ag-theme-alpine" style={{ height: "90%", width: "100%" }}>
        <AgGridReact
          rowData={rowData}
          columnDefs={columnDefs}
          pagination={true}
          paginationPageSize={20}
        
          animateRows={true}
          defaultColDef={{
            flex: 1,
            minWidth: 120,
            filter: true,
            resizable: true,
          }}
        />
      </div>
    </div>
  );
}
