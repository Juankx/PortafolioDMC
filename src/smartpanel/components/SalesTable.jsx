export default function SalesTable({ sales }) {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-gray-200">
            <th className="text-left py-3 px-4 font-medium text-gray-700">Producto</th>
            <th className="text-left py-3 px-4 font-medium text-gray-700">Cantidad</th>
            <th className="text-left py-3 px-4 font-medium text-gray-700">Monto</th>
            <th className="text-left py-3 px-4 font-medium text-gray-700">Fecha</th>
            <th className="text-left py-3 px-4 font-medium text-gray-700">Cliente</th>
          </tr>
        </thead>
        <tbody>
          {sales.map((sale) => (
            <tr key={sale.id} className="border-b border-gray-100 hover:bg-gray-50">
              <td className="py-3 px-4">
                <div className="font-medium text-gray-900">{sale.product}</div>
              </td>
              <td className="py-3 px-4 text-gray-600">{sale.quantity}</td>
              <td className="py-3 px-4">
                <span className="font-medium text-green-600">
                  ${sale.amount.toLocaleString()}
                </span>
              </td>
              <td className="py-3 px-4 text-gray-600">{formatDate(sale.date)}</td>
              <td className="py-3 px-4 text-gray-600">{sale.customer}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {sales.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          No se encontraron ventas en el período seleccionado
        </div>
      )}
    </div>
  );
} 