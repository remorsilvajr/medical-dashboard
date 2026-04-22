"use client";

import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

interface MedicalTestRow {
  name: string;
  category: string;
  unit: string;
  normalmin: number;
  normalmax: number;
}

export default function ExportButtons({ data }: { data: MedicalTestRow[] }) {
  
  const handleExcelExport = () => {
    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Medical Tests");
    XLSX.writeFile(workbook, "Medical_Tests_Report.xlsx");
  };

  const handlePDFPrint = () => {
    const doc = new jsPDF('p', 'mm', 'a4');
    
    doc.setFontSize(18);
    doc.text("Medical Test Laboratory Report", 14, 20);
    
    doc.setFontSize(10);
    doc.setTextColor(100);
    doc.text(`Generated on: ${new Date().toLocaleString()}`, 14, 28);

    autoTable(doc, {
      startY: 35,
      head: [['Test Name', 'Category', 'Unit', 'Min Range', 'Max Range']],
      body: data.map(r => [r.name, r.category, r.unit, r.normalmin, r.normalmax]),
      theme: 'striped',
      headStyles: { fillColor: [30, 64, 175] }, // Tailored Blue
    });

    doc.save("Medical_Tests_Report.pdf");
  };

  return (
    <div className="flex gap-3">
      <button 
        onClick={handleExcelExport}
        className="bg-green-700 hover:bg-green-800 text-white px-4 py-2 rounded-md text-sm font-semibold transition-all shadow-sm"
      >
        Export to Excel
      </button>
      <button 
        onClick={handlePDFPrint}
        className="bg-slate-800 hover:bg-black text-white px-4 py-2 rounded-md text-sm font-semibold transition-all shadow-sm"
      >
        Print to PDF (A4)
      </button>
    </div>
  );
}