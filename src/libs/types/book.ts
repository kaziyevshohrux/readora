import { ObjectId } from "mongoose";
import {
  BookStatus,
  BookAccessType,
  BookFormat,
} from "../enums/book.enum";

export interface Book {
  _id: ObjectId;
 bookStatus: BookStatus;

  bookAccessType: BookAccessType;

  bookFormat: BookFormat;

  bookTitle: string;

  bookSlug: string;

  bookDescription?: string;

  bookAuthor: ObjectId;

  bookCategories: ObjectId[];

  bookLanguage: string;

  bookPrice: number;

  bookPages?: number;

  bookCoverImage: string;
bookImages: string[];

  bookFile?: string;

  bookAudio?: string;

  bookAudioDuration?: number;

  bookViews: number;

  bookLikes: number;

  bookSold: number;

  bookRating: number;

  bookReviewCount: number;

  createdAt: Date;

  updatedAt: Date;
}

export interface BookInquiry {
  page: number;

  limit: number;

  order: string;

  search?: string;

  author?: ObjectId;

  category?: ObjectId;

  language?: string;

  accessType?: BookAccessType;

  format?: BookFormat;
}

export interface BookUpdateInput {
  _id: ObjectId;

  bookStatus?: BookStatus;

  bookAccessType?: BookAccessType;

  bookFormat?: BookFormat;

  bookTitle?: string;

  bookSlug?: string;

  bookDescription?: string;

  bookAuthor?: ObjectId;

  bookCategories?: ObjectId[];

  bookLanguage?: string;

  bookPrice?: number;

  bookPages?: number;

bookCoverImage?: string;
bookImages?: string[];

  bookFile?: string;

  bookAudio?: string;

  bookAudioDuration?: number;
}

export interface BookInput {
  bookStatus?: BookStatus;

  bookAccessType?: BookAccessType;

  bookFormat: BookFormat;

  bookTitle: string;

  bookSlug: string;

  bookDescription?: string;

  bookAuthor: ObjectId;

  bookCategories: ObjectId[];

  bookLanguage: string;

  bookPrice?: number;

  bookPages?: number;

bookCoverImage: string;
bookImages: string[];

  bookFile?: string;

  bookAudio?: string;

  bookAudioDuration?: number;
}