/* eslint-disable prettier/prettier */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-call */
import * as path from 'path';
import * as fs from 'fs';
import * as Poppler from 'pdf-poppler';

export async function splitPdf(pdfPath: string, outputDir: string): Promise<string[]> {
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  const options = {
    format: 'png',
    out_dir: outputDir,
    out_prefix: path.basename(pdfPath, path.extname(pdfPath)),
    page: null,
  };

  try {
    await Poppler.convert(pdfPath, options);

    // Récupère tous les fichiers créés
    const files = fs.readdirSync(outputDir);
    return files
      .filter(file => file.endsWith('.png'))
      .map(file => path.join(outputDir, file));
  } catch (err) {
    console.error('Erreur conversion PDF:', err);
    throw new Error('Impossible de convertir le PDF');
  }
}
