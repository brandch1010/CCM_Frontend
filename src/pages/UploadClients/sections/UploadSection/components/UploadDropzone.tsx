import { useRef, useState } from 'react';
import type { DragEvent } from 'react';
import { Upload, FileText, AlertCircle } from 'lucide-react';

interface UploadDropzoneProps {
  onFileSelected: (file: File) => void;
  isProcessing?: boolean;
}

const UploadDropzone = ({ onFileSelected, isProcessing = false }: UploadDropzoneProps) => {
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const MAX_FILE_SIZE = 50 * 1024 * 102400;

  const validateFile = (file: File): boolean => {
    setError('');

    if (!file.name.endsWith('.csv')) {
      setError('Solo se permiten archivos CSV');
      return false;
    }

    if (file.size > MAX_FILE_SIZE) {
      setError('El archivo excede el tamaño máximo de 50MB');
      return false;
    }

    return true;
  };

  const handleFile = (file: File) => {
    if (validateFile(file)) {
      onFileSelected(file);
    }
  };

  const handleDragEnter = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      handleFile(files[0]);
    }
  };

  const handleClick = () => {
    if (!isProcessing) {
      fileInputRef.current?.click();
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFile(files[0]);
    }
    // Reset input value to allow selecting the same file again
    e.target.value = '';
  };

  return (
    <div
      onDragEnter={handleDragEnter}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={handleClick}
      className={`
    flex flex-col items-center
    border-2 border-dashed rounded-3xl
    px-8 py-3                   {/* Padding muy reducido */}
    transition-all duration-200
    ${isProcessing ? 'cursor-not-allowed opacity-60' : 'cursor-pointer'}
    ${isDragging
          ? 'border-slate-400 bg-slate-50'
          : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
        }
    ${error ? 'border-rose-300 bg-rose-50' : ''}
  `}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept=".csv"
        onChange={handleFileInputChange}
        disabled={isProcessing}
        className="hidden"
      />

      <div className="flex flex-col items-center gap-4 text-center">  {/* gap-4 muy pequeño */}
        <div
          className={`
        w-16 h-16 rounded-full                {/* Icono más pequeño: 64px */}
        flex items-center justify-center
        transition-colors duration-200
        ${error
              ? 'bg-rose-100'
              : isDragging
                ? 'bg-slate-200'
                : 'bg-slate-900'
            }
      `}
        >
          {error ? (
            <AlertCircle className="w-8 h-8 text-rose-600" />
          ) : (
            <Upload className={`w-8 h-8 ${isDragging ? 'text-slate-600' : 'text-white'}`} />
          )
          }
        </div>

        <div className="space-y-1">  {/* Espacio mínimo entre título y subtítulo */}
          <h3 className="text-xl font-semibold text-slate-900">  {/* Título un poco más pequeño */}
            {error
              ? 'Error en el archivo'
              : isDragging
                ? 'Suelta el archivo aquí'
                : 'Arrastra tu archivo aquí'}
          </h3>
          <p className="text-sm text-slate-500">  {/* Subtítulo más pequeño */}
            {error ? error : 'o haz clic para seleccionar un archivo'}
          </p>
        </div>

        {!error && (
          <button
            type="button"
            disabled={isProcessing}
            className={`
          flex items-center gap-2 px-6 py-3 rounded-2xl text-sm font-medium transition-colors duration-200
          ${isProcessing
                ? 'bg-slate-300 text-slate-500 cursor-not-allowed'
                : 'bg-slate-900 text-white hover:bg-slate-800'
              }
        `}
          >
            <FileText className="w-4 h-4" />
            {isProcessing ? 'Procesando...' : 'Seleccionar Archivo CSV'}
          </button>
        )}

        <p className="text-xs text-slate-400">Tamaño máximo: 50MB</p>  {/* Texto final más pequeño */}
      </div>
    </div>
  );
};

export default UploadDropzone;