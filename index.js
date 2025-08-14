const express=require("express");
const app=express();
const urlRoute=require('./routes/url');
const URL=require("./models/url");
const {connectToMongoDB}=require("./connect");



app.use(express.json());


const port =8001;
app.listen(port,()=>console.log("server started at port"));
app.get('/shortId',async(req,res)=>{
const shortId=req.params.shortId;
const entry= await URL.findOneAndUpdate({
  shortId
},{$push:{
    visitHistory:{
        timestamp:Date.now()}
}})
res.redirect(entry.redirectURL);
})

connectToMongoDB('mongodb://127.0.0.1:27017/short-url').then(()=>console.log("mongodb connected"));

app.use("url",urlRoute);