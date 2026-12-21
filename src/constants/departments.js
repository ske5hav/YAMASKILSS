
// ==========================================
// GARMENT MANUFACTURING DEPARTMENTS
// ==========================================

export const DEPARTMENTS = [

  {
    name: 'Fabric Store',
    headcount: 12,
    supervisor: 'Rakesh Sharma',
    ops: [
      ['Fabric Receiving', 'Material Handling Equipment'],
      ['Fabric Storage', 'Storage Racks'],
      ['Fabric Issuing', 'Fabric Roll Trolley'],
      ['Inventory Management', 'ERP System'],
    ],
  },

  {
    name: 'Fabric Inspection',
    headcount: 14,
    supervisor: 'Anil Verma',
    ops: [
      ['Fabric Quality Inspection', 'Fabric Inspection Machine'],
      ['Fabric Shrinkage Testing', 'Shrinkage Testing Machine'],
      ['Shade Inspection', 'Light Box'],
      ['Fabric Relaxation', 'Fabric Relaxing Table'],
    ],
  },

  {
    name: 'Cutting',
    headcount: 22,
    supervisor: 'Sunita Rao',
    ops: [
      ['Fabric Spreading', 'Fabric Spreading Machine'],
      ['Pattern Marking', 'CAD Plotter'],
      ['Fabric Cutting', 'Straight Knife Cutting Machine'],
      ['Panel Numbering & Bundling', 'Numbering Machine'],
    ],
  },

  {
    name: 'Printing & Embroidery',
    headcount: 16,
    supervisor: 'Mohan Lal',
    ops: [
      ['Screen Printing', 'Screen Printing Machine'],
      ['Heat Transfer Printing', 'Heat Press Machine'],
      ['Computerized Embroidery', 'Embroidery Machine'],
      ['Print & Embroidery Inspection', 'Inspection Table'],
    ],
  },

  {
    name: 'Stitching',
    headcount: 24,
    supervisor: 'Neha Kapoor',
    ops: [
      ['Shoulder Stitching', 'Overlock Machine'],
      ['Sleeve Attachment', 'Single Needle Machine'],
      ['Side Seam Stitching', 'Overlock Machine'],
      ['Bottom Hemming', 'Flatlock Machine'],
    ],
  },

  {
    name: 'Finishing',
    headcount: 14,
    supervisor: 'Vikram Singh',
    ops: [
      ['Thread Trimming', 'Thread Trimming Machine'],
      ['Garment Pressing', 'Steam Iron'],
      ['Garment Measurement', 'Measurement Table'],
      ['Final Garment Finishing', 'Finishing Table'],
    ],
  },

  {
    name: 'Quality Control',
    headcount: 12,
    supervisor: 'Rakesh Sharma',
    ops: [
      ['Inline Quality Inspection', 'Inspection Table'],
      ['Measurement Inspection', 'Measurement Tools'],
      ['Final Quality Inspection', 'Quality Inspection Table'],
      ['Defect Checking', 'Quality Checking Station'],
    ],
  },

  {
    name: 'Packing & Dispatch',
    headcount: 12,
    supervisor: 'Anil Verma',
    ops: [
      ['Garment Folding', 'Folding Table'],
      ['Tagging & Labeling', 'Tagging Machine'],
      ['Polybag Packing', 'Packing Station'],
      ['Carton Packing & Dispatch', 'Carton Sealing Machine'],
    ],
  },

];

// ==========================================
// GARMENT PRODUCTION OPERATIONS
// ==========================================

let n = 0;

export const OPERATIONS = DEPARTMENTS.flatMap((d, di) =>
  d.ops.map(([name, machine], i) => ({
    id: `OP${String(++n).padStart(2, '0')}`,
    name,
    machine,
    dept: d.name,

    // Minimum qualified (U/O) operators required
    required: Math.round(
      d.headcount * (0.6 + ((di + i) % 4) * 0.07)
    ),
  }))
);

// ==========================================
// DEPARTMENT NAMES
// ==========================================

export const DEPARTMENT_NAMES = DEPARTMENTS.map(
  (d) => d.name
);