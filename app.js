/*//const dogme=require("dog-me")
//const catme=require("cat-me")
//console.log(dogme());
SERVER:
const http=require('http')

const server=http.createServer((req,res)=>{
//res.end("This is from Server ")
if(req.url=="/home"){
    res.end("This is Home page")
    if(req.url=="/profile"){
    res.end("This is profile page")
}
}
/*if(req.url=="/profile"){
   res.end("This is profile page")}
/*
})
server.listen(3000)
EXPRESS:
*/

const express=require('express')
const app=express()

app.get('/',(req,res)=>{
    res.send("This is from Express")
})//DEFAULT
app.get('/home',(req,res)=>{
    res.send("This is from Home Express")
})
app.get('/home/profile',(req,res)=>{
    res.send("This is from profile Express")
})
app.listen(3000,()=>
{
console.log("The port is running on  3000")
})