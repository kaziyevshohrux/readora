import mongoose, { Schema } from "mongoose";
import { CategoryStatus } from "../libs/enums/category.enum";

const categorySchema = new Schema(
  {
    categoryName: {
      type: String,
      required: true,
      trim: true,
      unique: true,
      index: true,
    },

    categoryDescription: {
      type: String,
    },

    categoryImage: {
      type: String,
    },

    categoryStatus: {
      type: String,
      enum: CategoryStatus,
      default: CategoryStatus.ACTIVE,
    },
    categorySlug: {
    type: String,
    unique: true,
    lowercase: true,
    trim: true,
}
  },
  { timestamps: true }
);

export default mongoose.model("Category", categorySchema);