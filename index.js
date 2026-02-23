const express = require("express");
const path=require("path");
const fs = require("fs");
const { log } = require("console");


const app=express();
const PORT = 3000;

app.use(express.urlencoded({extended:true}));


app.get("/",(req,res)=> {
   res.send(`<h2>Simple Notes App</h2>
    <form method="POST" action="/add-note">
      <input type="text" name="note" placeholder="Enter your note" required />
      <button type="submit">Add Note</button>
    </form>
    <br/>
    <a href="/notes">View Notes</a>`);
});
app.post("/add-note",(req,res)=>{
    const note=req.body.note;
    fs.appendFile(
        path.join(__dirname,"notes.txt"),
        `\n${note}`,
        (err)=>{
            if (err) throw err;
            res.redirect("/");
        }
    );
});
app.get("/notes",(req,res)=>{
    fs.readFile(
        path.join(__dirname,"notes.txt"),
        "utf8",
        (err,data)=>{
            if(err)return res.send("No notes found");

            const notes = data
        .split("\n")
        .filter(n => n)
        .map(n => `<li>${n}</li>`)
        .join("");

        res.send(`
        <h2>All Notes</h2>
        <ul>${notes}</ul>
        <a href="/">Go Back</a>
        `);

        }
    );
});
app.listen(PORT,()=>{
    console.log(`Server Running on http://localhost:${PORT}`);
    
});