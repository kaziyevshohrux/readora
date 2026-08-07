import Errors, { Message, HttpCode } from "../libs/Errors";
import { Author, AuthorInput } from "../libs/types/author";
import AuthorModel from "../schema/Author.model";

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




}

export default AuthorService;