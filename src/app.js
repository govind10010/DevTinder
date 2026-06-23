const express=require("express");
const app=express();
app.use("/test",(req,res)=>{
    res.send("helo from the dashboard!");
});
app.use("/",(req,res)=>{
    res.send("helo from the dashboard2");
});
app.use((req,res)=>{
    res.send("helo from the dashboard");
});
app.listen(7777,()=>{
    console.log("server is succusfully listen on 7777....");
});