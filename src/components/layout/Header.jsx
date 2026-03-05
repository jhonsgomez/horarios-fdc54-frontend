import { Link, useLocation } from 'react-router-dom';
import { useState } from 'react';
import acreditacionLogo from '../../assets/Acreditacion.png'; // ← Importa tu imagen

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  
  const isActive = (path) => location.pathname === path;

  const NavLink = ({ to, children, mobile = false }) => {
    const active = isActive(to);
    const baseClasses = mobile
      ? "block px-4 py-3 text-base font-medium rounded-lg transition-all duration-200"
      : "px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200";
    
    const activeClasses = active
      ? "bg-white/20 text-white shadow-sm"
      : "text-uts-50 hover:bg-white/10 hover:text-white";

    return (
      <Link
        to={to}
        className={`${baseClasses} ${activeClasses}`}
        onClick={() => mobile && setMobileMenuOpen(false)}
      >
        {children}
      </Link>
    );
  };

  return (
    <header className="bg-gradient-to-r from-uts-600 via-uts-500 to-uts-600 shadow-lg sticky top-0 z-50 backdrop-blur-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo y Título */}
          <Link 
            to="/" 
            className="flex items-center gap-3 hover:opacity-90 transition-opacity group"
          >
            {/* 🔹 Reemplazamos el reloj por la imagen de acreditación */}
            <div className="w-11 h-11 rounded-xl overflow-hidden flex items-center justify-center shadow-md group-hover:shadow-lg group-hover:scale-105 transition-all duration-200 bg-white">
              <img 
                src={acreditacionLogo} 
                alt="Logo Acreditación UTS" 
                className="object-contain w-full h-full"
              />
            </div>

            <div>
              <h1 className="text-white font-bold text-lg leading-tight tracking-tight">
                Sistema de Horarios
              </h1>
              <p className="text-uts-100 text-xs font-medium">
                Unidades Tecnológicas de Santander
              </p>
            </div>
          </Link>

          {/* Navegación Desktop */}
          <nav className="hidden md:flex items-center gap-2">
            <NavLink to="/">Inicio</NavLink>
            <NavLink to="/buscar">Buscar Horario</NavLink>
            <NavLink to="/comparar">Comparar Horarios</NavLink>
          </nav>

          {/* Botón Menú Móvil */}
          <button 
            className="md:hidden text-white p-2 hover:bg-white/10 rounded-lg transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Menú Móvil */}
        {mobileMenuOpen && (
          <nav className="md:hidden py-4 space-y-2 border-t border-uts-400">
            <NavLink to="/" mobile>Inicio</NavLink>
            <NavLink to="/buscar" mobile>Buscar Horario</NavLink>
            <NavLink to="/comparar" mobile>Comparar Horarios</NavLink>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;