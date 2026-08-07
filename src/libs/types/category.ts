import { ObjectId } from "mongoose";
import { CategoryStatus } from "../enums/category.enum";

export interface CategoryInput {
  categoryName: string;

  categoryDescription?: string;

  categoryImage?: string;

  categoryStatus?: CategoryStatus;
}

export interface Category {
  _id: ObjectId;

  categoryName: string;

  categoryDescription?: string;

  categoryImage?: string;

  categoryStatus: CategoryStatus;

  createdAt: Date;

  updatedAt: Date;
}

export interface CategoryUpdateInput {
  _id: ObjectId;

  categoryName?: string;

  categoryDescription?: string;

  categoryImage?: string;

  categoryStatus?: CategoryStatus;
}

