import utsLogo from '../../assets/Logo-UTS-1.png'; // ← Importamos el logo UTS

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-br from-uts-700 to-uts-800 text-white mt-auto">
      <div className="container mx-auto px-4 py-8">
        {/* Contenido Principal */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-6">
          {/* Info de la UTS */}
          <div className="text-center md:text-left space-y-2">
            <div className="flex items-center justify-center md:justify-start gap-3 mb-3">
              
              {/* 🔹 Logo oficial UTS */}
              <img 
                src={utsLogo} 
                alt="Logo UTS" 
                className="w-12 h-12 object-contain rounded-md bg-white p-1"
              />
              
              {/* 🔹 Texto institucional */}
              <div>
                <p className="font-bold text-lg">Unidades Tecnológicas de Santander</p>
                <p className="text-sm text-uts-200">Excelencia Tecnológica</p>
              </div>
            </div>
          </div>

          {/* Info del Sistema */}
          <div className="text-center md:text-right space-y-1">
            <p className="text-uts-100 text-sm">Sistema de Gestión de Horarios</p>
            <p className="text-uts-200 text-sm">Versión 1.0 • {currentYear}</p>
            <p className="text-xs text-uts-300 mt-2">
              © {currentYear} UTS - Todos los derechos reservados
            </p>
          </div>
        </div>

        {/* Línea divisoria */}
        <div className="border-t border-uts-600 pt-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-2">
            <p className="text-sm text-uts-200 flex items-center gap-2">
              <svg className="w-4 h-4 text-uts-300" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              Optimiza tu tiempo, maximiza tu productividad
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;