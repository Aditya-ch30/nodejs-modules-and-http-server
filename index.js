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



// const { log } = require('console');
// const http = require('http');

// http.createServer((req, res) => {

//     // Set response header
//     res.setHeader("Content-Type", "application/json");

//     // Check URL and Method
//     if (req.url === "/" && req.method === "GET") {


//         res.end(JSON.stringify({
//             message: "Welcome to Home Page",
//             status: 200
//         }));

//     }

//     else if (req.url === "/login" && req.method === "GET") {


//         res.end(JSON.stringify({
//             message: "Welcome to login page.",
//             status: 200
//         }));

//     }

//     else {

//         res.statusCode = 404;

//         res.end(JSON.stringify({
//             message: "Route Not Found"
//         }));
//     }

// }).listen(7000, () => {
//     console.log("Server is running on port 7000");
// });

// ---------------------------------------------------



// Fixing CORS Policy Error using "CORS Response Header"


// const http = require('http')

// const users = [
//     {
//         "id": 1,
//         "name": "Aditya",
//         "username": "Bret",
//         "email": "aditya@april.biz",
//         "address": {
//             "street": "Kulas Light",
//             "suite": "Apt. 556",
//             "city": "Gwenborough",
//             "zipcode": "92998-3874",
//             "geo": {
//                 "lat": "-37.3159",
//                 "lng": "81.1496"
//             }
//         },
//         "phone": "1-770-736-8031 x56442",
//         "website": "hildegard.org",
//         "company": {
//             "name": "Romaguera-Crona",
//             "catchPhrase": "Multi-layered client-server neural-net",
//             "bs": "harness real-time e-markets"
//         }
//     },
//     {
//         "id": 2,
//         "name": "surya",
//         "username": "Antonette",
//         "email": "surya@melissa.tv",
//         "address": {
//             "street": "Victor Plains",
//             "suite": "Suite 879",
//             "city": "Wisokyburgh",
//             "zipcode": "90566-7771",
//             "geo": {
//                 "lat": "-43.9509",
//                 "lng": "-34.4618"
//             }
//         },
//         "phone": "010-692-6593 x09125",
//         "website": "anastasia.net",
//         "company": {
//             "name": "Deckow-Crist",
//             "catchPhrase": "Proactive didactic contingency",
//             "bs": "synergize scalable supply-chains"
//         }
//     },
//     {
//         "id": 3,
//         "name": "Clementine Bauch",
//         "username": "Samantha",
//         "email": "Nathan@yesenia.net",
//         "address": {
//             "street": "Douglas Extension",
//             "suite": "Suite 847",
//             "city": "McKenziehaven",
//             "zipcode": "59590-4157",
//             "geo": {
//                 "lat": "-68.6102",
//                 "lng": "-47.0653"
//             }
//         },
//         "phone": "1-463-123-4447",
//         "website": "ramiro.info",
//         "company": {
//             "name": "Romaguera-Jacobson",
//             "catchPhrase": "Face to face bifurcated interface",
//             "bs": "e-enable strategic applications"
//         }
//     },
//     {
//         "id": 4,
//         "name": "Patricia Lebsack",
//         "username": "Karianne",
//         "email": "Julianne.OConner@kory.org",
//         "address": {
//             "street": "Hoeger Mall",
//             "suite": "Apt. 692",
//             "city": "South Elvis",
//             "zipcode": "53919-4257",
//             "geo": {
//                 "lat": "29.4572",
//                 "lng": "-164.2990"
//             }
//         },
//         "phone": "493-170-9623 x156",
//         "website": "kale.biz",
//         "company": {
//             "name": "Robel-Corkery",
//             "catchPhrase": "Multi-tiered zero tolerance productivity",
//             "bs": "transition cutting-edge web services"
//         }
//     },
//     {
//         "id": 5,
//         "name": "Chelsey Dietrich",
//         "username": "Kamren",
//         "email": "Lucio_Hettinger@annie.ca",
//         "address": {
//             "street": "Skiles Walks",
//             "suite": "Suite 351",
//             "city": "Roscoeview",
//             "zipcode": "33263",
//             "geo": {
//                 "lat": "-31.8129",
//                 "lng": "62.5342"
//             }
//         },
//         "phone": "(254)954-1289",
//         "website": "demarco.info",
//         "company": {
//             "name": "Keebler LLC",
//             "catchPhrase": "User-centric fault-tolerant solution",
//             "bs": "revolutionize end-to-end systems"
//         }
//     },
// ]
// http.createServer((req, res) => {
//     res.writeHead(200, {
//         "Content-Type": "application/json",
//         "Access-Control-Allow-Origin": "*"       //CORS Response Header
//     })
//     res.end(JSON.stringify(users))
// }).listen(7000, () => {
//     console.log(("port 7000 is running."));

// });




// Fixing CORS Policy Error using Third Party Module "CORS"


// const http = require('http')
// const cors = require('cors')

// const users = [

//     {
//         "id": 1,
//         "name": "Leanne Graham",
//         "username": "Bret",
//         "email": "Sincere@april.biz",
//         "address": {
//             "street": "Kulas Light",
//             "suite": "Apt. 556",
//             "city": "Gwenborough",
//             "zipcode": "92998-3874",
//             "geo": {
//                 "lat": "-37.3159",
//                 "lng": "81.1496"
//             }
//         },
//         "phone": "1-770-736-8031 x56442",
//         "website": "hildegard.org",
//         "company": {
//             "name": "Romaguera-Crona",
//             "catchPhrase": "Multi-layered client-server neural-net",
//             "bs": "harness real-time e-markets"
//         }
//     },
//     {
//         "id": 2,
//         "name": "Ervin Howell",
//         "username": "Antonette",
//         "email": "Shanna@melissa.tv",
//         "address": {
//             "street": "Victor Plains",
//             "suite": "Suite 879",
//             "city": "Wisokyburgh",
//             "zipcode": "90566-7771",
//             "geo": {
//                 "lat": "-43.9509",
//                 "lng": "-34.4618"
//             }
//         },
//         "phone": "010-692-6593 x09125",
//         "website": "anastasia.net",
//         "company": {
//             "name": "Deckow-Crist",
//             "catchPhrase": "Proactive didactic contingency",
//             "bs": "synergize scalable supply-chains"
//         }
//     },
//     {
//         "id": 3,
//         "name": "Clementine Bauch",
//         "username": "Samantha",
//         "email": "Nathan@yesenia.net",
//         "address": {
//             "street": "Douglas Extension",
//             "suite": "Suite 847",
//             "city": "McKenziehaven",
//             "zipcode": "59590-4157",
//             "geo": {
//                 "lat": "-68.6102",
//                 "lng": "-47.0653"
//             }
//         },
//         "phone": "1-463-123-4447",
//         "website": "ramiro.info",
//         "company": {
//             "name": "Romaguera-Jacobson",
//             "catchPhrase": "Face to face bifurcated interface",
//             "bs": "e-enable strategic applications"
//         }
//     },
//     {
//         "id": 4,
//         "name": "Patricia Lebsack",
//         "username": "Karianne",
//         "email": "Julianne.OConner@kory.org",
//         "address": {
//             "street": "Hoeger Mall",
//             "suite": "Apt. 692",
//             "city": "South Elvis",
//             "zipcode": "53919-4257",
//             "geo": {
//                 "lat": "29.4572",
//                 "lng": "-164.2990"
//             }
//         },
//         "phone": "493-170-9623 x156",
//         "website": "kale.biz",
//         "company": {
//             "name": "Robel-Corkery",
//             "catchPhrase": "Multi-tiered zero tolerance productivity",
//             "bs": "transition cutting-edge web services"
//         }
//     },
// ]


// const corsMiddleWare = cors()  //yaha pe origin likha jayega

// const server = http.createServer((req, res) => {
//     corsMiddleWare(req, res, () => {
//         res.writeHead(200, {
//             "Content-Type": "application/json",

//         })
//         res.end(JSON.stringify(users))
//     })
// })

// server.listen(7000, () => {
//     console.log("port 7000 is running.");
// });

// --------------------------------------------------

//---------Crud in file system-----------

// const fs = require('fs')
// const path = require('path')

// let pathDir = path.join(__dirname, "crud")        //Path ko jodna 
// console.log(pathDir);
// let filePath = `${pathDir}/demo.txt`  //crud folder ke ander file banana
// console.log(filePath);
// fs.writeFileSync(filePath, "Data inserted by node file system.")


// const data = fs.readFileSync(filePath, 'utf8')    //Reading file data without buffer.
// console.log(data);

// OR

// fs.readFileSync(filePath, 'utf8', (err,item)=>{
//     console.log(item);

// })

// fs.appendFile(filePath, "New data append", (err) => {  //File me new data add karnaa.
//     if (!err) console.log("data Append");

// })

// fs.rename(filePath, path.join(pathDir, "demo2.txt"), (err) => {  //RENAME FILE
//     if (!err) {
//         console.log("file renamed.....")
//     } else {
//         console.error("Error renaming file:", err)
//     }
// })


// fs.unlinkSync(path.join(pathDir, "demo2.txt"))  //FILE DELETE KRNA
// ------------------------------------------------------------------------------------------------

// --------------process----------------------

console.log(process.argv);
// console.log(process.argv[0]);  
// console.log(process.argv[1]);     //reserved keys[0,1]

// console.log(process.argv[2]);            // add new value , in terminal (node index.js "aadi")


// const fs = require('fs')
// let data = process.argv
// let filePath = __dirname + "/crud/" + data[3]

// if (data[2] == "add") {
//     fs.writeFileSync(filePath, data[4])
//     console.log(data[4])
// } else if (data[2] == "remove") {
//     fs.unlinkSync(filePath)
// } else {
//     console.log("invalid cmd input");

// }


// for (index = 2; index < process.argv.length; index ++){
//     console.log(process.argv[index]);

// }


// OR 
// let result = process.argv.slice(2)     //It gives the value in array.
// console.log(result);
// ---------------------------------------------------------------------------------

// QUESTION - find out the sum of 10 20 -5 30 40 after removing the negative(-) value .
// node index.js 10 20 30 -5 40  - (In Terminal)
let data = process.argv
let sum = 0
let result = process.argv.slice(2).flatMap((num) => {
    return Number(num)

});
let dataa = result.filter(num => num > 0)
console.log(dataa);

dataa.forEach((num => {
    sum = sum + num
}));
console.log(sum);
