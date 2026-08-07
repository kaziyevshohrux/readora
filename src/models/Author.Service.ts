import Errors, { Message, HttpCode } from "../libs/Errors";
import { Author, AuthorInput, AuthorUpdateInput } from "../libs/types/author";
import AuthorModel from "../schema/Author.model";
import { shapeIntoMongooseObjectId } from "../libs/config";

class AuthorService {
  private readonly authorModel = AuthorModel;

  constructor() {}

  public async createNewAuthor(
    input: AuthorInput
  ): Promise<Author> {
    try {
      return await this.authorModel.create(input);
    } catch (error) {
      console.log("createNewAuthor: Service.model", error);
      throw new Errors(HttpCode.BAD_REQUEST, Message.CREATE_FAILED);
    }
  }

public async getAuthors():Promise<Author[]>{
    
    const result = await this.authorModel.find().exec()
    if(!result) throw new Errors(HttpCode.NOT_FOUND, Message.NO_DATA_FOUND)
        return result
}

  public async updateChosenUser(input: AuthorUpdateInput): Promise<Author>{
        input._id = shapeIntoMongooseObjectId(input._id)
        const result = await this.authorModel.findByIdAndUpdate({ _id: input._id},input,{new: true}).exec()

                    if(!result) throw new Errors(HttpCode.NOT_MODIFIED , Message.UPDATE_FAILED)
                        return result

    }

}

export default AuthorService;