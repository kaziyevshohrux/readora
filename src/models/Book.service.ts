import Errors from "../libs/Errors";
import { Book, BookInput } from "../libs/types/book";
import BookModel from "../schema/Book.model";
import { HttpCode } from "../libs/Errors";
import { Message } from "../libs/Errors";


class BookService{
    private readonly bookModel= BookModel

    constructor(){}

public async createNewBook(input: BookInput):Promise<Book>{
try{
     return await this.bookModel.create(input)
}
  catch(error){
    console.log("Error:model , createNewBook", error)
    throw new Errors(HttpCode.BAD_REQUEST, Message.CREATE_FAILED)
  }
}
   
}

export default BookService