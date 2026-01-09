import { Card, Badge } from '../../../../components/ui';
import { FileText, Code, AlertCircle, CheckCircle, Download, ChevronDown, Copy } from 'lucide-react';
import { useState } from 'react';

interface FieldSpec {
  name: string;
  required: boolean;
  type: string;
  description: string;
  example: string;
}

const fieldSpecs: FieldSpec[] = [
  { name: 'Teléfono', required: true, type: 'string(10)', description: 'Número de teléfono a 10 dígitos', example: '5551234567' },
  { name: 'Nombre', required: true, type: 'string(100)', description: 'Nombre completo del cliente', example: 'Juan Pérez' },
  { name: 'Dirección', required: true, type: 'string(200)', description: 'Dirección completa', example: 'Av Principal 123' },
  { name: 'CP', required: true, type: 'string(5)', description: 'Código postal', example: '01000' },
  { name: 'Email', required: false, type: 'string(100)', description: 'Correo electrónico', example: 'juan@ejemplo.com' },
  { name: 'Ciudad', required: false, type: 'string(50)', description: 'Ciudad', example: 'Ciudad de México' },
];

const formatExamples = {
  minimal: `5551234567|Juan Pérez|Av Principal 123|01000
5559876543|María López|Calle Norte 456|02100`,
  
  withHeaders: `TELEFONO|NOMBRE|DIRECCION|CP|EMAIL|CIUDAD
5551234567|Juan Pérez|Av Principal 123|01000|juan@ejemplo.com|CDMX
5559876543|María López|Calle Norte 456|02100||Guadalajara`
};

const validationRules = [
  'Formato: CSV con encoding UTF-8',
  'Separador: | (pipe)',
  'Una línea por registro',
  'Sin espacios extras alrededor del separador',
  'Sin encabezados a menos que uses el formato extendido',
  'Teléfono debe tener 10 dígitos',
  'CP debe tener 5 dígitos'
];

export const FormatHelpSection = () => {
  const [expandedSections, setExpandedSections] = useState({
    fields: true,
    examples: false,
    rules: false,
    advanced: false
  });

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    // Aquí podrías agregar un toast de confirmación
  };

  return (
    <section className="space-y-6">
      <Card padding="lg">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-slate-900">Formato requerido</h2>
            <p className="text-slate-600 mt-1">Especificaciones para importar datos correctamente</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm">
            <Download className="w-4 h-4" />
            Descargar plantilla
          </button>
        </div>

        {/* Sección 1: Campos */}
        <div className="mb-6">
          <button
            onClick={() => toggleSection('fields')}
            className="flex items-center justify-between w-full py-3 text-left"
          >
            <div className="flex items-center gap-3">
              <FileText className="w-5 h-5 text-blue-600" />
              <h3 className="font-semibold text-slate-900">Campos del archivo</h3>
            </div>
            <ChevronDown className={`w-5 h-5 text-slate-500 transition-transform ${expandedSections.fields ? 'rotate-180' : ''}`} />
          </button>
          
          {expandedSections.fields && (
            <div className="mt-4 overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b border-slate-200">
                    <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">Campo</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">Requerido</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">Tipo</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">Descripción</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">Ejemplo</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {fieldSpecs.map((field) => (
                    <tr key={field.name} className="hover:bg-slate-50 transition-colors">
                      <td className="py-3 px-4 font-medium text-slate-900">{field.name}</td>
                      <td className="py-3 px-4">
                        {field.required ? (
                          <Badge variant="error" size="sm">Obligatorio</Badge>
                        ) : (
                          <Badge variant="neutral" size="sm">Opcional</Badge>
                        )}
                      </td>
                      <td className="py-3 px-4 text-sm text-slate-600">{field.type}</td>
                      <td className="py-3 px-4 text-sm text-slate-600">{field.description}</td>
                      <td className="py-3 px-4">
                        <code className="text-xs bg-slate-100 px-2 py-1 rounded">{field.example}</code>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Sección 2: Ejemplos */}
        <div className="mb-6">
          <button
            onClick={() => toggleSection('examples')}
            className="flex items-center justify-between w-full py-3 text-left"
          >
            <div className="flex items-center gap-3">
              <Code className="w-5 h-5 text-green-600" />
              <h3 className="font-semibold text-slate-900">Ejemplos de formato</h3>
            </div>
            <ChevronDown className={`w-5 h-5 text-slate-500 transition-transform ${expandedSections.examples ? 'rotate-180' : ''}`} />
          </button>
          
          {expandedSections.examples && (
            <div className="mt-4 space-y-6">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Badge variant="success" size="sm">Recomendado</Badge>
                  <h4 className="font-medium text-slate-900">Formato básico (solo campos obligatorios)</h4>
                </div>
                <div className="relative">
                  <pre className="bg-slate-900 text-emerald-400 p-4 rounded-lg text-sm overflow-x-auto font-mono">
                    {formatExamples.minimal}
                  </pre>
                  <button 
                    onClick={() => copyToClipboard(formatExamples.minimal)}
                    className="absolute top-2 right-2 px-3 py-1 bg-slate-800 text-white text-xs rounded opacity-0 hover:opacity-100 transition-opacity flex items-center gap-1"
                  >
                    <Copy className="w-3 h-3" />
                    Copiar
                  </button>
                </div>
                <p className="text-slate-600 text-sm mt-2">Separa cada campo con | y cada registro en una nueva línea</p>
              </div>

              <div>
                <h4 className="font-medium text-slate-900 mb-3">Formato con encabezados (opcional)</h4>
                <div className="relative">
                  <pre className="bg-slate-900 text-blue-400 p-4 rounded-lg text-sm overflow-x-auto font-mono">
                    {formatExamples.withHeaders}
                  </pre>
                  <button 
                    onClick={() => copyToClipboard(formatExamples.withHeaders)}
                    className="absolute top-2 right-2 px-3 py-1 bg-slate-800 text-white text-xs rounded opacity-0 hover:opacity-100 transition-opacity flex items-center gap-1"
                  >
                    <Copy className="w-3 h-3" />
                    Copiar
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Sección 3: Reglas de validación */}
        <div className="mb-6">
          <button
            onClick={() => toggleSection('rules')}
            className="flex items-center justify-between w-full py-3 text-left"
          >
            <div className="flex items-center gap-3">
              <AlertCircle className="w-5 h-5 text-amber-600" />
              <h3 className="font-semibold text-slate-900">Reglas de validación</h3>
            </div>
            <ChevronDown className={`w-5 h-5 text-slate-500 transition-transform ${expandedSections.rules ? 'rotate-180' : ''}`} />
          </button>
          
          {expandedSections.rules && (
            <div className="mt-4">
              <div className="grid gap-3">
                {validationRules.map((rule, index) => (
                  <div key={index} className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-700">{rule}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* Sección de formato avanzado */}
      <Card padding="md">
        <button
          onClick={() => toggleSection('advanced')}
          className="flex items-center justify-between w-full py-2 text-left"
        >
          <span className="font-semibold text-slate-900">Ver estructura completa (formato extendido)</span>
          <ChevronDown className={`w-5 h-5 text-slate-500 transition-transform ${expandedSections.advanced ? 'rotate-180' : ''}`} />
        </button>
        
        {expandedSections.advanced && (
          <div className="mt-4 pt-4 border-t border-slate-200">
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-4">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0" />
                <div>
                  <p className="font-medium text-amber-900">Nota importante</p>
                  <p className="text-amber-800 text-sm mt-1">
                    Este formato incluye todos los campos posibles. Solo los primeros 4 son obligatorios.
                    Los campos adicionales son opcionales y se procesarán si están presentes.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <pre className="bg-slate-900 text-slate-300 p-4 rounded-lg text-xs overflow-x-auto font-mono leading-relaxed">
{`TELEFONO|NOMBRE|DIRECCION|CP|EMAIL|CIUDAD|COLONIA|REFERENCIAS
5551234567|Juan Pérez|Av Principal 123|01000|juan@ejemplo.com|CDMX|Centro|Entre calles 5 y 6
5559876543|María López|Calle Norte 456|02100||Guadalajara|Moderno|Casa color azul`}
              </pre>
              <button 
                onClick={() => copyToClipboard(`TELEFONO|NOMBRE|DIRECCION|CP|EMAIL|CIUDAD|COLONIA|REFERENCIAS\n5551234567|Juan Pérez|Av Principal 123|01000|juan@ejemplo.com|CDMX|Centro|Entre calles 5 y 6\n5559876543|María López|Calle Norte 456|02100||Guadalajara|Moderno|Casa color azul`)}
                className="absolute top-2 right-2 px-3 py-1 bg-slate-800 text-white text-xs rounded opacity-0 hover:opacity-100 transition-opacity flex items-center gap-1"
              >
                <Copy className="w-3 h-3" />
                Copiar
              </button>
            </div>
          </div>
        )}
      </Card>
    </section>
  );
};