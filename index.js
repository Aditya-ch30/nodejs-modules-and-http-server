//Local Module
// ------------

// const app = require("./app")
// // console.log(app.b);
// app.c()                   // To access function value.


// Creating and Writing Files Using the FS Core Module in Node.js
// ---------------------------------------------------------------

// const fs = require('fs')
// fs.writeFileSync("demo.txt","Welcome to Core-Module")


// Understanding Global Objects in Node.js
// ----------------------------------------

// console.log(__dirname);
// console.log(__filename);
// console.log(process);


//  // Creating single Route Using HTTP Module in Node.js



// const http = require('http')
//  http.createServer((req,res)=>{
//     res.write("Welcome to node js")
//     res.end()
//  }).listen(5000,()=>{
//     console.log("Server listen at port 5000");

//  });

// Creating Multiple Routes Using HTTP Module in Node.js
const http = require('http')

http.createServer((req, res) => {
    if(req.url == "/"){
        res.write("Welcome to Home Page")
    }
    else if(req.url == "/login"){
        res.write("Welcome to login page.")
    }
    else{
        res.statusCode = 404;
        res.write("Page not Found , Sorry bro....!")
    }

    res.end()
}).listen(7000, () => {
    console.log("Server will run on port 7000");

});