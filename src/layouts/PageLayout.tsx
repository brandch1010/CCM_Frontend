import type { ReactNode } from 'react';

interface PageLayoutProps {
  /** Contenido del header de página */
  header: ReactNode;
  /** Contenido principal (secciones) */
  children: ReactNode;
  /** Clase adicional para el contenedor de contenido */
  contentClassName?: string;
}

/**
 * Layout reutilizable para páginas dentro del Dashboard
 * Proporciona estructura consistente: Header de página + Área de contenido
 * 
 * @example
 * <PageLayout
 *   header={
 *     <PageHeader 
 *       title="Mi Página" 
 *       subtitle="Descripción" 
 *     />
 *   }
 * >
 *   <MiSeccion1 />
 *   <MiSeccion2 />
 * </PageLayout>
 */
export const PageLayout = ({ 
  header, 
  children,
  contentClassName = ''
}: PageLayoutProps) => {
  return (
    <div className="min-h-full -m-6 lg:-m-8">
      {/* Header de página - ancho completo del área de contenido */}
      <header className="bg-white border-b border-slate-200 px-6 lg:px-8 py-5">
        <div className="max-w-7xl mx-auto">
          {header}
        </div>
      </header>

      {/* Área de contenido - donde van las secciones */}
      <main className={`max-w-7xl mx-auto px-6 lg:px-8 py-8 space-y-6 ${contentClassName}`}>
        {children}
      </main>
    </div>
  );
};