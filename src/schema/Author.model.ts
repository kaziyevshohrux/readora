import mongoose, { Schema } from "mongoose";
import { AuthorStatus } from "../libs/enums/author.enum";

const authorSchema = new Schema(
  {
    authorFullName: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },

    authorBio: {
      type: String,
    },

    authorCountry: {
      type: String,
    },

    authorBirthDate: {
      type: Date,
    },

    authorImage: {
      type: String,
    },

    authorStatus: {
      type: String,
      enum: AuthorStatus,
      default: AuthorStatus.ACTIVE,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Author", authorSchema);