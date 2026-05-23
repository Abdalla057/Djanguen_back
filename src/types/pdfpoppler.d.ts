/* eslint-disable prettier/prettier */
declare module 'pdf-poppler' {
  export function convert(
    filePath: string,
    options: any,
  ): Promise<void>;
}