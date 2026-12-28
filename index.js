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
// const http = require('http')

// http.createServer((req, res) => {
//     if (req.url == "/") {
//         res.write("Welcome to Home Page")
//     }
//     else if (req.url == "/login") {
//         res.write("Welcome to login page.")
//     }
//     else {
//         res.statusCode = 404;
//         res.write("Page not Found , Sorry bro....!")
//     }

//     res.end()
// }).listen(7000, () => {
//     console.log("Server will run on port 7000");

// });


// Handling URL, HTTP Methods and JSON Response in Node.js



const http = require('http');

http.createServer((req, res) => {

    // Set response header
    res.setHeader("Content-Type", "application/json");

    // Check URL and Method
    if (req.url === "/" && req.method === "GET") {


        res.end(JSON.stringify({
            message: "Welcome to Home Page",
            status: 200
        }));

    }

    else if (req.url === "/login" && req.method === "GET") {


        res.end(JSON.stringify({
            message: "Welcome to login page.",
            status: 200
        }));

    }

    else {

        res.statusCode = 404;

        res.end(JSON.stringify({
            message: "Route Not Found"
        }));
    }

}).listen(7000, () => {
    console.log("Server is running on port 7000");
});



