export type Role = 'CEO' | 'Admin' | 'HR' | 'Branch Head' | 'Warehouse Manager' | 'Distributor' | 'Employee';

export const ROLES: Role[] = ['CEO', 'Admin', 'HR', 'Branch Head', 'Warehouse Manager', 'Distributor', 'Employee'];

export const ROLE_NAV: Record<Role, string[]> = {
  CEO: ['dashboard', 'inventory', 'products', 'warehouses', 'branches', 'distribution', 'purchase', 'sales', 'employees', 'attendance', 'gps', 'reports', 'settings'],
  Admin: ['dashboard', 'inventory', 'products', 'warehouses', 'branches', 'distribution', 'purchase', 'sales', 'employees', 'attendance', 'gps', 'reports', 'settings'],
  HR: ['dashboard', 'employees', 'attendance', 'gps', 'reports', 'settings'],
  'Branch Head': ['dashboard', 'inventory', 'products', 'distribution', 'sales', 'employees', 'attendance', 'gps', 'reports'],
  'Warehouse Manager': ['dashboard', 'inventory', 'products', 'warehouses', 'distribution', 'purchase', 'reports'],
  Distributor: ['dashboard', 'inventory', 'products', 'distribution', 'sales', 'reports'],
  Employee: ['dashboard', 'attendance', 'gps'],
};

export const BRANCHES = [
  { id: 'B1', name: 'Mumbai HQ', location: 'Mumbai, Maharashtra', type: 'HQ', stockValue: 12500000 },
  { id: 'B2', name: 'Pune Branch', location: 'Pune, Maharashtra', type: 'Branch', stockValue: 4200000 },
  { id: 'B3', name: 'Nagpur Branch', location: 'Nagpur, Maharashtra', type: 'Branch', stockValue: 3100000 },
  { id: 'B4', name: 'Nashik Branch', location: 'Nashik, Maharashtra', type: 'Branch', stockValue: 2800000 },
  { id: 'B5', name: 'Aurangabad Branch', location: 'Aurangabad, Maharashtra', type: 'Branch', stockValue: 1950000 },
];

export const WAREHOUSES = [
  { id: 'W1', name: 'Mother Depot - Mumbai', type: 'Mother Depot', branchId: 'B1', location: 'Andheri, Mumbai', capacity: 50000, currentStock: 38500 },
  { id: 'W2', name: 'CNF - Pune', type: 'CNF', branchId: 'B2', location: 'Hadapsar, Pune', capacity: 20000, currentStock: 14200 },
  { id: 'W3', name: 'SSF - Nagpur', type: 'SSF', branchId: 'B3', location: 'MIDC, Nagpur', capacity: 15000, currentStock: 9800 },
  { id: 'W4', name: 'Distributor Hub - Nashik', type: 'Distributor', branchId: 'B4', location: 'Ambad, Nashik', capacity: 8000, currentStock: 5200 },
  { id: 'W5', name: 'Branch Store - Aurangabad', type: 'Branch', branchId: 'B5', location: 'Chikalthana, Aurangabad', capacity: 6000, currentStock: 4100 },
];

export const PRODUCTS = [
  { id: 'P1', name: 'Shreya Pure Ghee 1L', sku: 'SPG-1L', barcode: '8901234567890', category: 'Dairy', unit: 'Litre', packSize: '12 pcs/carton', price: 650, status: 'Active', stock: 4500 },
  { id: 'P2', name: 'Shreya Mustard Oil 1L', sku: 'SMO-1L', barcode: '8901234567891', category: 'Oils', unit: 'Litre', packSize: '12 pcs/carton', price: 180, status: 'Active', stock: 8200 },
  { id: 'P3', name: 'Shreya Basmati Rice 5kg', sku: 'SBR-5KG', barcode: '8901234567892', category: 'Grains', unit: 'Kg', packSize: '4 pcs/carton', price: 420, status: 'Active', stock: 3100 },
  { id: 'P4', name: 'Shreya Toor Dal 1kg', sku: 'STD-1KG', barcode: '8901234567893', category: 'Pulses', unit: 'Kg', packSize: '20 pcs/carton', price: 145, status: 'Active', stock: 6700 },
  { id: 'P5', name: 'Shreya Wheat Flour 10kg', sku: 'SWF-10KG', barcode: '8901234567894', category: 'Flour', unit: 'Kg', packSize: '2 pcs/carton', price: 380, status: 'Active', stock: 2800 },
  { id: 'P6', name: 'Shreya Pickle Mixed 500g', sku: 'SPM-500G', barcode: '8901234567895', category: 'Pickles', unit: 'Gram', packSize: '24 pcs/carton', price: 95, status: 'Active', stock: 5400 },
  { id: 'P7', name: 'Shreya Honey 250g', sku: 'SH-250G', barcode: '8901234567896', category: 'Sweeteners', unit: 'Gram', packSize: '24 pcs/carton', price: 210, status: 'Active', stock: 1900 },
  { id: 'P8', name: 'Shreya Spices Combo Pack', sku: 'SSC-PACK', barcode: '8901234567897', category: 'Spices', unit: 'Pack', packSize: '12 pcs/carton', price: 320, status: 'Active', stock: 2300 },
  { id: 'P9', name: 'Shreya Organic Turmeric 200g', sku: 'SOT-200G', barcode: '8901234567898', category: 'Spices', unit: 'Gram', packSize: '36 pcs/carton', price: 85, status: 'Active', stock: 4100 },
  { id: 'P10', name: 'Shreya Coconut Oil 500ml', sku: 'SCO-500ML', barcode: '8901234567899', category: 'Oils', unit: 'ml', packSize: '24 pcs/carton', price: 165, status: 'Low Stock', stock: 320 },
];

export const INVENTORY = [
  { id: 'I1', productId: 'P1', productName: 'Shreya Pure Ghee 1L', sku: 'SPG-1L', location: 'Mother Depot - Mumbai', locationId: 'W1', physical: 2800, reserved: 150, available: 2650, damaged: 20, inTransit: 80, batch: 'BTH-2024-G01', mfg: '2024-06-15', exp: '2026-06-14' },
  { id: 'I2', productId: 'P1', productName: 'Shreya Pure Ghee 1L', sku: 'SPG-1L', location: 'CNF - Pune', locationId: 'W2', physical: 900, reserved: 50, available: 850, damaged: 5, inTransit: 0, batch: 'BTH-2024-G02', mfg: '2024-07-01', exp: '2026-06-30' },
  { id: 'I3', productId: 'P2', productName: 'Shreya Mustard Oil 1L', sku: 'SMO-1L', location: 'Mother Depot - Mumbai', locationId: 'W1', physical: 4500, reserved: 200, available: 4300, damaged: 15, inTransit: 120, batch: 'BTH-2024-O01', mfg: '2024-08-10', exp: '2025-08-09' },
  { id: 'I4', productId: 'P2', productName: 'Shreya Mustard Oil 1L', sku: 'SMO-1L', location: 'SSF - Nagpur', locationId: 'W3', physical: 2100, reserved: 80, available: 2020, damaged: 10, inTransit: 0, batch: 'BTH-2024-O02', mfg: '2024-09-05', exp: '2025-09-04' },
  { id: 'I5', productId: 'P3', productName: 'Shreya Basmati Rice 5kg', sku: 'SBR-5KG', location: 'Mother Depot - Mumbai', locationId: 'W1', physical: 1800, reserved: 100, available: 1700, damaged: 8, inTransit: 50, batch: 'BTH-2024-R01', mfg: '2024-05-20', exp: '2026-05-19' },
  { id: 'I6', productId: 'P10', productName: 'Shreya Coconut Oil 500ml', sku: 'SCO-500ML', location: 'Branch Store - Aurangabad', locationId: 'W5', physical: 180, reserved: 20, available: 160, damaged: 5, inTransit: 0, batch: 'BTH-2024-C01', mfg: '2024-10-01', exp: '2025-09-30' },
  { id: 'I7', productId: 'P4', productName: 'Shreya Toor Dal 1kg', sku: 'STD-1KG', location: 'CNF - Pune', locationId: 'W2', physical: 3200, reserved: 150, available: 3050, damaged: 12, inTransit: 80, batch: 'BTH-2024-D01', mfg: '2024-07-15', exp: '2025-07-14' },
  { id: 'I8', productId: 'P5', productName: 'Shreya Wheat Flour 10kg', sku: 'SWF-10KG', location: 'Mother Depot - Mumbai', locationId: 'W1', physical: 1500, reserved: 80, available: 1420, damaged: 10, inTransit: 40, batch: 'BTH-2024-F01', mfg: '2024-11-01', exp: '2025-05-01' },
];

export const TRANSFERS = [
  { id: 'TR001', from: 'Mother Depot - Mumbai', to: 'CNF - Pune', products: 'Ghee 1L (200), Mustard Oil (300)', qty: 500, status: 'In Transit', date: '2024-12-01', requestedBy: 'Warehouse Manager' },
  { id: 'TR002', from: 'CNF - Pune', to: 'SSF - Nagpur', products: 'Toor Dal (150)', qty: 150, status: 'Dispatched', date: '2024-12-02', requestedBy: 'Branch Head' },
  { id: 'TR003', from: 'Mother Depot - Mumbai', to: 'Branch Store - Aurangabad', products: 'Basmati Rice (80)', qty: 80, status: 'Pending', date: '2024-12-03', requestedBy: 'Branch Head' },
  { id: 'TR004', from: 'SSF - Nagpur', to: 'Distributor Hub - Nashik', products: 'Wheat Flour (100)', qty: 100, status: 'Received', date: '2024-11-28', requestedBy: 'Warehouse Manager' },
  { id: 'TR005', from: 'Mother Depot - Mumbai', to: 'CNF - Pune', products: 'Pickle Mixed (240)', qty: 240, status: 'Approved', date: '2024-12-03', requestedBy: 'Admin' },
];

export const EMPLOYEES = [
  { id: 'EMP001', name: 'Rajesh Kumar', avatar: 'RK', phone: '+91 98765 43210', department: 'Operations', designation: 'Warehouse Manager', branch: 'Mumbai HQ', status: 'Active', joining: '2021-03-15', manager: 'CEO', shift: 'Morning' },
  { id: 'EMP002', name: 'Priya Sharma', avatar: 'PS', phone: '+91 98765 43211', department: 'HR', designation: 'HR Manager', branch: 'Mumbai HQ', status: 'Active', joining: '2020-08-01', manager: 'CEO', shift: 'General' },
  { id: 'EMP003', name: 'Amit Patel', avatar: 'AP', phone: '+91 98765 43212', department: 'Sales', designation: 'Branch Head', branch: 'Pune Branch', status: 'Active', joining: '2019-11-20', manager: 'CEO', shift: 'General' },
  { id: 'EMP004', name: 'Sneha Desai', avatar: 'SD', phone: '+91 98765 43213', department: 'Distribution', designation: 'Distributor', branch: 'Nashik Branch', status: 'Active', joining: '2022-01-10', manager: 'Amit Patel', shift: 'Field' },
  { id: 'EMP005', name: 'Vikram Singh', avatar: 'VS', phone: '+91 98765 43214', department: 'Operations', designation: 'Store Keeper', branch: 'Nagpur Branch', status: 'Active', joining: '2023-05-05', manager: 'Rajesh Kumar', shift: 'Morning' },
  { id: 'EMP006', name: 'Ananya Joshi', avatar: 'AJ', phone: '+91 98765 43215', department: 'Sales', designation: 'Sales Executive', branch: 'Aurangabad Branch', status: 'Active', joining: '2023-09-12', manager: 'Amit Patel', shift: 'Field' },
  { id: 'EMP007', name: 'Rahul Mehta', avatar: 'RM', phone: '+91 98765 43216', department: 'Operations', designation: 'Field Staff', branch: 'Pune Branch', status: 'Active', joining: '2024-02-01', manager: 'Amit Patel', shift: 'Field' },
  { id: 'EMP008', name: 'Kavita Nair', avatar: 'KN', phone: '+91 98765 43217', department: 'Finance', designation: 'Accountant', branch: 'Mumbai HQ', status: 'On Leave', joining: '2021-07-18', manager: 'CEO', shift: 'General' },
];

export const ATTENDANCE = [
  { id: 'A1', employeeId: 'EMP001', name: 'Rajesh Kumar', date: '2024-12-04', checkIn: '09:02', checkOut: '18:05', status: 'Present', branch: 'Mumbai HQ' },
  { id: 'A2', employeeId: 'EMP002', name: 'Priya Sharma', date: '2024-12-04', checkIn: '09:15', checkOut: null, status: 'Present', branch: 'Mumbai HQ' },
  { id: 'A3', employeeId: 'EMP003', name: 'Amit Patel', date: '2024-12-04', checkIn: '09:45', checkOut: null, status: 'Late', branch: 'Pune Branch' },
  { id: 'A4', employeeId: 'EMP004', name: 'Sneha Desai', date: '2024-12-04', checkIn: '08:55', checkOut: null, status: 'Present', branch: 'Nashik Branch' },
  { id: 'A5', employeeId: 'EMP005', name: 'Vikram Singh', date: '2024-12-04', checkIn: null, checkOut: null, status: 'Absent', branch: 'Nagpur Branch' },
  { id: 'A6', employeeId: 'EMP006', name: 'Ananya Joshi', date: '2024-12-04', checkIn: '09:10', checkOut: null, status: 'Present', branch: 'Aurangabad Branch' },
  { id: 'A7', employeeId: 'EMP007', name: 'Rahul Mehta', date: '2024-12-04', checkIn: '10:20', checkOut: null, status: 'Late', branch: 'Pune Branch' },
  { id: 'A8', employeeId: 'EMP008', name: 'Kavita Nair', date: '2024-12-04', checkIn: null, checkOut: null, status: 'On Leave', branch: 'Mumbai HQ' },
];

export const GPS_LOCATIONS = [
  { id: 'G1', employeeId: 'EMP004', name: 'Sneha Desai', branch: 'Nashik Branch', lat: 19.9975, lng: 73.7898, status: 'On Visit', lastUpdate: '10:45 AM', address: 'Ambad MIDC, Nashik' },
  { id: 'G2', employeeId: 'EMP006', name: 'Ananya Joshi', branch: 'Aurangabad Branch', lat: 19.8762, lng: 75.3433, status: 'On Visit', lastUpdate: '11:20 AM', address: 'Chikalthana, Aurangabad' },
  { id: 'G3', employeeId: 'EMP007', name: 'Rahul Mehta', branch: 'Pune Branch', lat: 18.5204, lng: 73.8567, status: 'Idle', lastUpdate: '09:50 AM', address: 'Hadapsar, Pune' },
  { id: 'G4', employeeId: 'EMP003', name: 'Amit Patel', branch: 'Pune Branch', lat: 18.5314, lng: 73.8446, status: 'At Office', lastUpdate: '09:40 AM', address: 'Pune Branch Office' },
];

export const SALES_ORDERS = [
  { id: 'SO001', customer: 'Retail Mart - Pune', distributor: 'Sneha Desai', amount: 125000, status: 'Delivered', date: '2024-11-28', items: 12 },
  { id: 'SO002', customer: 'Fresh Foods Store', distributor: 'Ananya Joshi', amount: 87500, status: 'Dispatched', date: '2024-12-01', items: 8 },
  { id: 'SO003', customer: 'Daily Needs Kirana', distributor: 'Sneha Desai', amount: 45200, status: 'Packed', date: '2024-12-02', items: 5 },
  { id: 'SO004', customer: 'City Super Market', distributor: 'Rahul Mehta', amount: 210000, status: 'Confirmed', date: '2024-12-03', items: 18 },
  { id: 'SO005', customer: 'Organic Basket', distributor: 'Ananya Joshi', amount: 32000, status: 'Draft', date: '2024-12-04', items: 4 },
];

export const PURCHASE_ORDERS = [
  { id: 'PO001', supplier: 'Gujarat Dairy Co-op', amount: 850000, status: 'Received', date: '2024-11-15', items: 5 },
  { id: 'PO002', supplier: 'Rajasthan Oils Ltd', amount: 420000, status: 'Dispatched', date: '2024-11-28', items: 3 },
  { id: 'PO003', supplier: 'Punjab Agro Mills', amount: 680000, status: 'Confirmed', date: '2024-12-01', items: 4 },
  { id: 'PO004', supplier: 'Kerala Spices Board', amount: 195000, status: 'Draft', date: '2024-12-03', items: 6 },
];

export const RECENT_ACTIVITY = [
  { id: 1, type: 'transfer', message: 'Stock transfer TR001 dispatched to CNF - Pune', time: '2 hours ago', user: 'Rajesh Kumar' },
  { id: 2, type: 'order', message: 'Sales order SO004 confirmed - ₹2,10,000', time: '3 hours ago', user: 'Amit Patel' },
  { id: 3, type: 'attendance', message: 'Rahul Mehta checked in (Late)', time: '4 hours ago', user: 'System' },
  { id: 4, type: 'stock', message: 'Low stock alert: Coconut Oil 500ml (320 units)', time: '5 hours ago', user: 'System' },
  { id: 5, type: 'transfer', message: 'Transfer TR004 received at Distributor Hub', time: '1 day ago', user: 'Vikram Singh' },
  { id: 6, type: 'order', message: 'Purchase order PO003 confirmed with Punjab Agro', time: '1 day ago', user: 'Admin' },
];

export const KPI_DATA = {
  totalStockQty: 48500,
  totalStockValue: 24550000,
  totalProducts: 10,
  motherDepot: 1,
  branches: 5,
  salesRevenue: 1850000,
  pendingTransfers: 3,
  lowStockProducts: 1,
  nearExpiry: 2,
  todayAttendance: 6,
  totalEmployees: 8,
};
