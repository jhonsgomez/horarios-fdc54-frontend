// Importamos componentes base
import { Card } from '../components/common';
import { CompareSchedules } from '../components/schedule';

// Página principal de comparación de horarios
const CompareSchedulesPage = () => {
  return (
    <div className="space-y-6">
      {/* Encabezado */}
      <Card header={<h2 className="text-2xl font-bold" style={{ color: '#556b2f' }}>Comparar Horarios</h2>}>
        <p className="text-gray-600">Encuentra franjas horarias comunes entre múltiples docentes</p>
      </Card>

      {/* Componente principal de comparación */}
      <CompareSchedules />
    </div>
  );
};

export default CompareSchedulesPage;