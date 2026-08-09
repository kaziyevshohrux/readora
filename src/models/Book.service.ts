import Errors from "../libs/Errors";
import { Book, BookInput, BookUpdateInput } from "../libs/types/book";
import BookModel from "../schema/Book.model";
import { HttpCode } from "../libs/Errors";
import { Message } from "../libs/Errors";
import { shapeIntoMongooseObjectId } from "../libs/config";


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

public async updateChosenBook(id: string , input: BookUpdateInput){
    id = shapeIntoMongooseObjectId(id)

    const result = await this.bookModel.findOneAndUpdate({_id: id}, input , {new: true}).exec()

    if(!result) throw new Errors(HttpCode.NOT_MODIFIED, Message.UPDATE_FAILED)

        return result
}


public async getAllBooks():Promise<Book[]>{
    const result = await this.bookModel.find().exec()
    if(!result) throw new Errors(HttpCode.NOT_FOUND, Message.NO_DATA_FOUND)
        return result
    
}
   
}

export default BookService