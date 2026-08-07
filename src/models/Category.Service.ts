import Errors, { Message, HttpCode } from "../libs/Errors";
import { Author, AuthorInput, AuthorUpdateInput } from "../libs/types/author";
import AuthorModel from "../schema/Author.model";
import { shapeIntoMongooseObjectId } from "../libs/config";
import CategoryModel from "../schema/Category.model";
import { Category, CategoryInput } from "../libs/types/category";
import { CategoryUpdateInput } from "../libs/types/category";
import { CategoryStatus } from "../libs/enums/category.enum";

class CategoryService {
  private readonly categoryModel = CategoryModel

  constructor(){}


public async createNewCategory(input: CategoryInput): Promise<Category> {
  try {
    const slug = input.categoryName.toLowerCase().trim().replace(/\s+/g, "-");

    return await this.categoryModel.create({ ...input, categorySlug: slug });
  } catch (error) {
    console.log("createNewCategory: Service.model", error);
    throw new Errors(HttpCode.BAD_REQUEST, Message.CREATE_FAILED);
  }
}

public async getCategories():Promise<Category[]>{
    
    const result = await this.categoryModel.find().exec()
    if(!result) throw new Errors(HttpCode.NOT_FOUND, Message.NO_DATA_FOUND)
        return result
}

  public async updateChosenCategory(input: CategoryUpdateInput): Promise<Category>{
        input._id = shapeIntoMongooseObjectId(input._id)
        const result = await this.categoryModel.findByIdAndUpdate({ _id: input._id},input,{new: true}).exec()

                    if(!result) throw new Errors(HttpCode.NOT_MODIFIED , Message.UPDATE_FAILED)
                        return result

    }


    public async removeChosenCategory(id: string): Promise<Category> {
    const categoryId = shapeIntoMongooseObjectId(id);

    const result = await this.categoryModel.findByIdAndUpdate(
        categoryId,
        {
            categoryStatus: CategoryStatus.DELETE,
        },
        { new: true }
    ).exec();

    if (!result) {
        throw new Errors(
            HttpCode.NOT_MODIFIED,
            Message.REMOVE_FAILED
        );
    }

    return result;
}

  
}

export default CategoryService
