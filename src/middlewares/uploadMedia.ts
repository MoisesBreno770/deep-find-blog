import multer, { FileFilterCallback } from 'multer';
import { Request, Response, NextFunction } from 'express';
import fs from 'fs';
import path from 'path';

const uploadDir = path.join(__dirname, '..', '..', 'uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const validMimeTypes = [
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
  'video/mp4',
  'video/x-m4v',
  'video/x-msvideo',
];

const limits = {
  fileSize: 100 * 1024 * 1024,
};

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueName = `${Date.now()}-${file.originalname}`;
    cb(null, uniqueName);
  },
});

const fileFilter = (
  req: Request,
  file: Express.Multer.File,
  cb: FileFilterCallback
) => {
  if (validMimeTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Invalid file format. Only images and videos are allowed.'));
  }
};

const upload = multer({ storage, limits, fileFilter });

const uploadMedia = (req: Request, res: Response, next: NextFunction) => {
  upload.single('media')(req, res, (err: any) => {
    if (err) {
      if (err.code === 'LIMIT_FILE_SIZE') {
        return res.status(413).json({ message: 'File size exceeds the 100MB limit.' });
      }
      return res.status(400).json({ message: err.message || 'Upload error.' });
    }

    if (req.method === 'PUT') {
      return next();
    }

    return next();
  });
};

export default uploadMedia;
