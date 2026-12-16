declare module "pdfkit" {
  const PDFDocument: any;
  export default PDFDocument;
}

declare module "multer" {
  namespace multer {
    interface Options {
      storage?: unknown;
      limits?: {
        fileSize?: number;
        files?: number;
      };
      fileFilter?: (
        req: any,
        file: Express.Multer.File,
        cb: (error: Error | null, acceptFile?: boolean) => void,
      ) => void;
    }
  }

  function multer(options?: multer.Options): {
    single: (fieldName: string) => any;
    array: (fieldName: string, maxCount?: number) => any;
    fields: (fields: Array<{ name: string; maxCount?: number }>) => any;
    none: () => any;
    any: () => any;
  };

  namespace multer {
    function memoryStorage(): unknown;
    function diskStorage(options?: unknown): unknown;
  }

  export = multer;
}
