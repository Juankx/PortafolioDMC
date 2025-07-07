// Datos para las métricas del dashboard
export const dashboardMetrics = {
  totalUsers: 1247,
  monthlySales: 45620,
  conversionRate: 3.2,
  productsInStock: 89
};

// Datos para el gráfico de ventas mensuales
export const salesChartData = [
  { month: 'Ene', sales: 12000 },
  { month: 'Feb', sales: 19000 },
  { month: 'Mar', sales: 15000 },
  { month: 'Abr', sales: 22000 },
  { month: 'May', sales: 28000 },
  { month: 'Jun', sales: 32000 },
  { month: 'Jul', sales: 45620 },
];

// Datos de usuarios
export const usersData = [
  {
    id: 1,
    name: 'María González',
    email: 'maria.gonzalez@email.com',
    role: 'Admin',
    status: 'Activo',
    lastLogin: '2024-01-15'
  },
  {
    id: 2,
    name: 'Carlos Rodríguez',
    email: 'carlos.rodriguez@email.com',
    role: 'Editor',
    status: 'Activo',
    lastLogin: '2024-01-14'
  },
  {
    id: 3,
    name: 'Ana Martínez',
    email: 'ana.martinez@email.com',
    role: 'Usuario',
    status: 'Inactivo',
    lastLogin: '2024-01-10'
  },
  {
    id: 4,
    name: 'Luis Pérez',
    email: 'luis.perez@email.com',
    role: 'Editor',
    status: 'Activo',
    lastLogin: '2024-01-15'
  },
  {
    id: 5,
    name: 'Sofia López',
    email: 'sofia.lopez@email.com',
    role: 'Usuario',
    status: 'Activo',
    lastLogin: '2024-01-13'
  },
  {
    id: 6,
    name: 'Diego Silva',
    email: 'diego.silva@email.com',
    role: 'Admin',
    status: 'Activo',
    lastLogin: '2024-01-15'
  }
];

// Datos de ventas
export const salesData = [
  {
    id: 1,
    product: 'Laptop Pro',
    quantity: 2,
    amount: 2400,
    date: '2024-01-15',
    customer: 'Empresa ABC'
  },
  {
    id: 2,
    product: 'Mouse Wireless',
    quantity: 15,
    amount: 450,
    date: '2024-01-14',
    customer: 'Tienda XYZ'
  },
  {
    id: 3,
    product: 'Monitor 4K',
    quantity: 3,
    amount: 1800,
    date: '2024-01-13',
    customer: 'Oficina Central'
  },
  {
    id: 4,
    product: 'Teclado Mecánico',
    quantity: 8,
    amount: 640,
    date: '2024-01-12',
    customer: 'Startup Tech'
  },
  {
    id: 5,
    product: 'Auriculares Pro',
    quantity: 12,
    amount: 1200,
    date: '2024-01-11',
    customer: 'Gaming Store'
  },
  {
    id: 6,
    product: 'Tablet Air',
    quantity: 5,
    amount: 2500,
    date: '2024-01-10',
    customer: 'Escuela Digital'
  }
];

// Notificaciones recientes
export const notifications = [
  {
    id: 1,
    title: 'Nuevo usuario registrado',
    message: 'María González se ha unido a la plataforma',
    time: 'Hace 5 minutos',
    type: 'info'
  },
  {
    id: 2,
    title: 'Venta completada',
    message: 'Se ha procesado una venta de $2,400',
    time: 'Hace 15 minutos',
    type: 'success'
  },
  {
    id: 3,
    title: 'Stock bajo',
    message: 'El producto "Laptop Pro" tiene stock bajo',
    time: 'Hace 1 hora',
    type: 'warning'
  },
  {
    id: 4,
    title: 'Error del sistema',
    message: 'Se ha detectado un error en el servidor',
    time: 'Hace 2 horas',
    type: 'error'
  }
]; 