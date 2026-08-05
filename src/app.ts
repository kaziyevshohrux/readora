import express from "express"
import path from "path"
import routerAdmin from "./routerAdmin";
import morgan from "morgan"
import { MORGAN_FORMAT } from "./libs/config";
import router from "./router"
import session from "express-session";
import ConnectMongoDB from "connect-mongodb-session";
import { T } from "./libs/types/common";
import cors from "cors"
/** 1-ENTRENCE**/
const MongoStore = ConnectMongoDB(session)
const store = new MongoStore({
    uri: String(process.env.MONGO_URL), 
    collection: "session"
})

const app = express();

console.log('__dirname', __dirname );
app.use(express.static(path.join(__dirname, "public")))
app.use(express.urlencoded( {extended: true}))
app.use(cors({
  credentials:true,
  origin:true
}))
app.use(express.json())
app.use(morgan(MORGAN_FORMAT));

/*2-SESSIONS*/

app.use(
  session({
  secret: String(process.env.SESSION_SECRET),
  cookie: {
    maxAge: 1000 * 3600 *10 // 10hours
  },
  store: store,
  resave: true,
  saveUninitialized: true
}));


app.use(function (req, res, next){
  const sessionInstance = req.session as T;
  res.locals.member = sessionInstance.member
  next()
})



/** 3-VIEWS**/

app.set("views", path.join(__dirname, "views"))
app.set("view engine", "ejs")



/**4-ROUTERS**/

app.use("/",  router) //   SPA -> REACT
app.use("/admin", routerAdmin)


export default app