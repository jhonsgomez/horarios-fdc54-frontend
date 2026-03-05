// src/components/schedule/TeacherList.jsx
import { useState, useEffect } from "react";
import SearchBar from "./SearchBar";
import TeacherCard from "./TeacherCard";
import { Loading, ErrorMessage, Button } from "../common";
import scheduleApi from "../../api/scheduleApi";

const ITEMS_PER_PAGE = 12;

const TeacherList = ({ onSelectTeacher }) => {
  const [teachers, setTeachers] = useState([]);
  const [filteredTeachers, setFilteredTeachers] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searching, setSearching] = useState(false);

  useEffect(() => {
    loadAllTeachers();
  }, []);

  const loadAllTeachers = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await scheduleApi.getAllTeachers();
      setTeachers(response.data.teachers);
      setFilteredTeachers(response.data.teachers);
    } catch (err) {
      setError(err.message || "Error cargando profesores");
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (searchTerm) => {
    setCurrentPage(1); // Reset a la primera página

    if (!searchTerm || searchTerm.length < 2) {
      setFilteredTeachers(teachers);
      return;
    }

    try {
      setSearching(true);
      const response = await scheduleApi.searchTeachers(searchTerm);
      setFilteredTeachers(response.data.results);
    } catch (err) {
      console.error("Error buscando:", err);
      // Si hay error en la búsqueda, filtrar localmente
      const filtered = teachers.filter(
        (teacher) =>
          teacher.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
          teacher.document.includes(searchTerm) ||
          teacher.email.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredTeachers(filtered);
    } finally {
      setSearching(false);
    }
  };

  // Cálculos de paginación
  const totalPages = Math.ceil(filteredTeachers.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const currentTeachers = filteredTeachers.slice(startIndex, endIndex);

  const goToPage = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const goToPrevious = () => {
    if (currentPage > 1) {
      goToPage(currentPage - 1);
    }
  };

  const goToNext = () => {
    if (currentPage < totalPages) {
      goToPage(currentPage + 1);
    }
  };

  // Generar números de página para mostrar
  const getPageNumbers = () => {
    const pages = [];
    const maxVisible = 5;

    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (currentPage <= 3) {
        for (let i = 1; i <= 4; i++) {
          pages.push(i);
        }
        pages.push("...");
        pages.push(totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(1);
        pages.push("...");
        for (let i = totalPages - 3; i <= totalPages; i++) {
          pages.push(i);
        }
      } else {
        pages.push(1);
        pages.push("...");
        for (let i = currentPage - 1; i <= currentPage + 1; i++) {
          pages.push(i);
        }
        pages.push("...");
        pages.push(totalPages);
      }
    }

    return pages;
  };

  if (loading) {
    return <Loading text="Cargando profesores..." />;
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={loadAllTeachers} />;
  }

  return (
    <div className="space-y-6">
      {/* Buscador */}
      <div>
        <SearchBar
          onSearch={handleSearch}
          placeholder="Buscar profesor por nombre, apellido o documento..."
        />

        {searching && <p className="text-sm text-gray-500 mt-2">Buscando...</p>}
      </div>

      {/* Contador y paginación info */}
      <div className="flex items-center justify-between flex-wrap gap-2">
        <p className="text-sm text-gray-600">
          {filteredTeachers.length === teachers.length
            ? `${teachers.length} profesores en total`
            : `${filteredTeachers.length} de ${teachers.length} profesores`}
          {filteredTeachers.length > ITEMS_PER_PAGE && (
            <span className="ml-2">
              (Página {currentPage} de {totalPages})
            </span>
          )}
        </p>

        {filteredTeachers.length > ITEMS_PER_PAGE && (
          <div className="text-sm text-gray-500">
            Mostrando {startIndex + 1}-
            {Math.min(endIndex, filteredTeachers.length)}
          </div>
        )}
      </div>

      <Button
        size="sm"
        variant="outline"
        onClick={loadAllTeachers}
        disabled={loading}
      >
        <svg
          className="w-4 h-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
          />
        </svg>
        Refrescar
      </Button>

      {/* Lista de profesores */}
      {filteredTeachers.length === 0 ? (
        <div className="text-center py-12">
          <svg
            className="mx-auto h-12 w-12 text-gray-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
            />
          </svg>
          <h3 className="mt-2 text-sm font-medium text-gray-900">
            No se encontraron profesores
          </h3>
          <p className="mt-1 text-sm text-gray-500">
            Intenta con otro término de búsqueda
          </p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {currentTeachers.map((teacher) => (
              <TeacherCard
                key={teacher.id}
                teacher={teacher}
                onViewSchedule={onSelectTeacher}
              />
            ))}
          </div>

          {/* Controles de paginación */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 pt-4">
              {/* Botón anterior */}
              <Button
                variant="outline"
                size="sm"
                onClick={goToPrevious}
                disabled={currentPage === 1}
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </Button>

              {/* Números de página */}
              {getPageNumbers().map((page, idx) =>
                page === "..." ? (
                  <span key={`ellipsis-${idx}`} className="px-2 text-gray-500">
                    ...
                  </span>
                ) : (
                  <button
                    key={page}
                    onClick={() => goToPage(page)}
                    className={`
                      w-10 h-10 rounded-lg font-medium text-sm transition-all
                      ${
                        currentPage === page
                          ? "text-white shadow-md"
                          : "text-gray-700 hover:bg-gray-100"
                      }
                    `}
                    style={
                      currentPage === page ? { backgroundColor: "#556b2f" } : {}
                    }
                  >
                    {page}
                  </button>
                )
              )}

              {/* Botón siguiente */}
              <Button
                variant="outline"
                size="sm"
                onClick={goToNext}
                disabled={currentPage === totalPages}
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default TeacherList;
