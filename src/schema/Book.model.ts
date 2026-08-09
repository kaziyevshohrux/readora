import mongoose, { Schema } from "mongoose";
import {
  BookStatus,
  BookAccessType,
  BookFormat,
} from "../libs/enums/book.enum";

const bookSchema = new Schema(
  {
    bookStatus: {
      type: String,
      enum: BookStatus,
      default: BookStatus.ACTIVE,
    },

    bookAccessType: {
      type: String,
      enum: BookAccessType,
      default: BookAccessType.FREE,
    },

    bookFormat: {
      type: String,
      enum: BookFormat,
      required: true,
    },

    bookTitle: {
      type: String,
      required: true,
      trim: true,
    },

    bookSlug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    bookDescription: {
      type: String,
      default: "",
      required: true
    },

    bookAuthor: {
      type: Schema.Types.ObjectId,
      ref: "Author",
      required: true,
    },

    bookCategories: [
      {
        type: Schema.Types.ObjectId,
        ref: "Category",
        required: true,
      },
    ],

    bookLanguage: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },

    bookPrice: {
      type: Number,
      default: 0,
      min: 0,
    },

    bookPages: {
      type: Number,
      default: 0,
    },

    bookCoverImage: {
  type: String,
  default: [],
},
bookImages:{
  type: [String],
  default: []
},

    bookFile: {
      type: String,
      default: "",
    },

    bookAudio: {
      type: String,
      default: "",
    },

    bookAudioDuration: {
      type: Number,
      default: 0,
    },

    bookViews: {
      type: Number,
      default: 0,
    },

    bookLikes: {
      type: Number,
      default: 0,
    },

    bookSold: {
      type: Number,
      default: 0,
    },

    bookRating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },

    bookReviewCount: {
      type: Number,
      default: 0,
    },

    bookLeftCount:{
      type: Number,
      default: 0,
      required: true,   }
  },
  { timestamps: true }
);

bookSchema.index({
  bookTitle: "text",
  bookDescription: "text",
});

bookSchema.index({
  bookSlug: 1,
});

export default mongoose.model("Book", bookSchema);