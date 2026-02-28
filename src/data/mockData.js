export const programs = [
    { name: "R&D Alpha", status: "Green", owner: "Engineering" },
    { name: "NPI Beta", status: "Yellow", owner: "Supply Chain" },
];

export const production = [
    { line: "Line 1", wip: 120, yield: "95%" },
    { line: "Line 2", wip: 80, yield: "90%" },
];

export const quality = [
    { audit: "ISO Audit", status: "Completed" },
    { audit: "NCR Review", status: "Pending" },
];

export const suppliers = [
    { name: "ABC Corp", leadTime: "10 days", score: "A" },
    { name: "XYZ Ltd", leadTime: "15 days", score: "B" },
];

export const rma = [
    { id: "RMA001", status: "Repairing" },
    { id: "RMA002", status: "Closed" },
];

export const docs = [
    { name: "BOM Spec", version: "v2.1" },
    { name: "Test Procedure", version: "v1.4" },
];


export const analyticsData = [
    { metric: "On-Time Delivery", value: "92%" },
    { metric: "Quality Trend", value: "Improving" },
    { metric: "Capacity Utilization", value: "78%" },
];

export const integrations = [
    { system: "ERP", detail: "Orders, POs, invoices, item masters" },
    { system: "MES", detail: "Shop-floor progress, yields, timestamps" },
    { system: "PLM", detail: "BOMs, ECO/ECR, drawings/specs" },
    { system: "QMS", detail: "NCR/CAPA, audits, certifications" },
    { system: "WMS", detail: "Inventory movements & shipments" },
];

export const coreObjects = [
    "Program, Project, Site/Facility, Customer Account, Work Order",
    "Operation/Station, Milestone",
    "NCR, CAPA, Audit, Supplier, PO, Shipment, Inventory Item/Lot, Forecast",
    "BOM, Document/Artifact, Revision, ECO/ECR, Test Plan/Result",
    "Certification/Compliance Package",
    "RMA, Repair Case, Warranty Claim, Spare Part Order, EOL Notice"
];

export const requirements = [
    "Role-based access & customer segregation",
    "Real-time + history status tracking",
    "Global search across projects, docs, issues",
    "Event-triggered alerts for delays & quality issues",
    "Bulk downloads: audit bundles & compliance packages"
];