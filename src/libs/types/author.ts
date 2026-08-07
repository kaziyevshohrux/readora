import { ObjectId } from "mongoose";
import { AuthorStatus } from "../enums/author.enum";

export interface AuthorInput {
  authorFullName: string;
  authorBio?: string;
  authorCountry?: string;
  authorBirthDate?: Date;
  authorImage?: string;
  authorStatus?: AuthorStatus;
}

export interface Author {
  _id: ObjectId;

  authorFullName: string;
  authorBio?: string;
  authorCountry?: string;
  authorBirthDate?: Date;
  authorImage?: string;
  authorStatus: AuthorStatus;

  createdAt: Date;
  updatedAt: Date;
}

export interface AuthorUpdateInput {
  _id: ObjectId;

  authorFullName?: string;
  authorBio?: string;
  authorCountry?: string;
  authorBirthDate?: Date;
  authorImage?: string;
  authorStatus?: AuthorStatus;
}