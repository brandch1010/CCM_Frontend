import { Card } from '../../../../components/ui';
import UploadDropzone  from './components/UploadDropzone';

interface UploadSectionProps {
  onFileSelected: (file: File) => void;
  isProcessing: boolean;
}

/**
 * Section container for file upload functionality
 */
export const UploadSection = ({ 
  onFileSelected, 
  isProcessing 
}: UploadSectionProps) => {
  return (
    <section>
      <Card padding="lg" variant="default">
        <UploadDropzone
          onFileSelected={onFileSelected}
          isProcessing={isProcessing}
        />
      </Card>
    </section>
  );
};