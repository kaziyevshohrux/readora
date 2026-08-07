export enum HttpCode {
  OK = 200,
  CREATED = 201,
  NOT_MODIFIED = 304,

  BAD_REQUEST = 400,
  UNAUTHORIZED = 401,
  FORBIDDEN = 403,
  NOT_FOUND = 404,

  INTERNAL_SERVER_ERROR = 500,
}

export enum Message {
  library_already_exist = "LIBRARY ALREADY EXIST",
  SOMETHING_WENT_WRONG = "Something went wrong!",
  NO_DATA_FOUND = "No data is found",
  CREATE_FAILED = "Create failed",
  UPDATE_FAILED = "Update failed",
  BLOCKED_USER = "You have been blocked , contavt admin", 
  NO_MEMBER_NICK = "NO Member with that nickname",
  NO_MEMBER_PASSWORD = "WRONG PASSWORD",
  NO_MEMBER_PHONE = "YOU ARE ALREADY USED NICK OR PHONE",
  NOT_AUTHENTICATION = "YOU ARE NOT AUTHENTICATE , PLEASE LOGIN FIRST!",
  TOKEN_CREATION_FAILED = "Token creation error",
  REMOVE_FAILED = "removed failed"
}

class Errors extends Error {
 
  public code: HttpCode;
  public message: Message;

  static standard = {
    code: HttpCode.INTERNAL_SERVER_ERROR,
    massage: Message.SOMETHING_WENT_WRONG
  }

  constructor(statusCode: HttpCode, statusMessage: Message) {
    super(statusMessage);

    this.code = statusCode;
    this.message = statusMessage;
  }
}

export default Errors;
