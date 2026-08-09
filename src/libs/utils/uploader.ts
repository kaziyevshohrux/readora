import fs from "fs";
import path from "path";
import multer, { FileFilterCallback } from "multer";
import { Request } from "express";
import { v4 } from "uuid";

/* ==================== UMUMIY STORAGE ==================== */

function createDiskStorage(address: string) {
  return multer.diskStorage({
    destination: function (req, file, cb) {
      const dir = `./uploads/${address}`;
      fs.mkdirSync(dir, { recursive: true }); // papka yo'q bo'lsa — yaratadi
      cb(null, dir);
    },
    filename: function (req, file, cb) {
      const extension = path.parse(file.originalname).ext;
      cb(null, v4() + extension);
    },
  });
}

/* ==================== 1) RASM ==================== */

const IMAGE_MIME_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];

export const makeImageUploader = (address: string) =>
  multer({
    storage: createDiskStorage(address),
    limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
    fileFilter: (req: Request, file, cb: FileFilterCallback) => {
      if (IMAGE_MIME_TYPES.includes(file.mimetype)) cb(null, true);
      else cb(new Error("Faqat rasm fayllari qabul qilinadi (jpg, png, webp, gif)"));
    },
  });

/* ==================== 2) ELEKTRON KITOB (PDF / EPUB) ==================== */

const EBOOK_MIME_TYPES = ["application/pdf", "application/epub+zip"];

export const makeEbookUploader = (address: string) =>
  multer({
    storage: createDiskStorage(address),
    limits: { fileSize: 100 * 1024 * 1024 }, // 100MB
    fileFilter: (req: Request, file, cb: FileFilterCallback) => {
      if (EBOOK_MIME_TYPES.includes(file.mimetype)) cb(null, true);
      else cb(new Error("Faqat PDF yoki EPUB fayllar qabul qilinadi"));
    },
  });

/* ==================== 3) AUDIOKITOB ==================== */

const AUDIO_MIME_TYPES = [
  "audio/mpeg", // mp3
  "audio/mp4", // m4a/m4b — audiokitoblar uchun eng ko'p ishlatiladigan format
  "audio/x-m4a",
  "audio/wav",
  "audio/ogg",
];

export const makeAudioUploader = (address: string) =>
  multer({
    storage: createDiskStorage(address),
    limits: { fileSize: 700 * 1024 * 1024 }, // 700MB
    fileFilter: (req: Request, file, cb: FileFilterCallback) => {
      if (AUDIO_MIME_TYPES.includes(file.mimetype)) cb(null, true);
      else cb(new Error("Faqat audio fayllar qabul qilinadi (mp3, m4a, wav, ogg)"));
    },
  });



  /**boooook*/

 const BOOK_UPLOAD_FIELDS: Record<
    string,
    { mimeTypes: string[]; folder: string }
> = {
  bookCoverImage: {
        mimeTypes: IMAGE_MIME_TYPES,
        folder: "books/covers",
    },
    bookImages: {
        mimeTypes: IMAGE_MIME_TYPES,
        folder: "books/images",
    },

    bookFile: {
        mimeTypes: EBOOK_MIME_TYPES,
        folder: "books/files",
    },

    bookAudio: {
        mimeTypes: AUDIO_MIME_TYPES,
        folder: "books/audio",
    },
};

export const makeBookUploader = () => {
    const storage = multer.diskStorage({
        destination: (req, file, cb) => {
            const config = BOOK_UPLOAD_FIELDS[file.fieldname];

            const dir = `./uploads/${
                config?.folder ?? "books/other"
            }`;

            fs.mkdirSync(dir, { recursive: true });

            cb(null, dir);
        },

        filename: (req, file, cb) => {
            const extension = path.parse(file.originalname).ext;

            cb(null, v4() + extension);
        },
    });

    return multer({
        storage,

        limits: {
            fileSize: 700 * 1024 * 1024,
        },

        fileFilter: (req, file, cb) => {
            const config = BOOK_UPLOAD_FIELDS[file.fieldname];

            if (!config) {
                return cb(
                    new Error(`Kutilmagan maydon: ${file.fieldname}`)
                );
            }

            if (!config.mimeTypes.includes(file.mimetype)) {
                return cb(
                    new Error(
                        `${file.fieldname} uchun noto'g'ri fayl turi`
                    )
                );
            }

            cb(null, true);
        },
    });
};