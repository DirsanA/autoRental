import type { RequestUser } from "../utils/requestContext.js";

declare global {
  namespace Express {
    namespace Multer {
      interface File {
        fieldname: string;
        originalname: string;
        encoding: string;
        mimetype: string;
        size: number;
        buffer: Buffer;
        destination?: string;
        filename?: string;
        path?: string;
      }
    }

    interface Request {
      user?: RequestUser;
      session?: unknown;
      ability?: unknown;
      file?: Multer.File;
      files?: Multer.File[] | Record<string, Multer.File[]>;
    }
  }
}
