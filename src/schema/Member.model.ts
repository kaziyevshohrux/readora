import mongoose , {Schema} from "mongoose" 
import { MemberStatus, MemberType } from "../libs/enums/member.enum"

const memberSchema = new Schema({
    memberType:{
        type: String,
        enum: MemberType,
        default: MemberType.USER
    },
    memberStatus:{
        type: String,
        enum: MemberStatus,
        default: MemberStatus.ACTIVE,
    },
    memberNick:{
        type: String,
        index: {unique: true, sparse: true},
        required: true
    },
    memberPassword:{
        type : String,
        select: false,
        required: true
    },
    memberPhone:{
        type: String,
        index: {unique: true, sparse: true},
        required: true

    },
    memberAddress:{
        type: String,

    },
    memberDesc:{
        type: String
    },
    memberImage:{
        type:String
    },
   cashbackBalance: {
    type: Number,
    default: 0,
},
 memberPoints:{
        type:Number,
        default:0,
    },

},
{timestamps: true} // upd, create
);

export default mongoose.model("Member", memberSchema)