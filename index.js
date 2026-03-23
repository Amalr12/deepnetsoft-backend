// 10 import dotenv module
require("dotenv").config() // to load environment

// const dotenv = require("dotenv")
// dotenv.config()

// 1. import express
const express = require("express")

// 5. import cors
const cors = require("cors")

// 8. import routes
const routes = require("./router")

// 11 import connection
require("./connection")

// import application specific middleware
// const appMiddleware = require("./middleware/applicationSpecificMiddleware")

// 2. create server
const deepServer = express()

// 6. use cors to connect with frontend
deepServer.use(cors())

// 7. parse the json data - middleware - 
deepServer.use(express.json())

// use appMiddleware
// bookStoreServer.use(appMiddleware)

// 9. tell server to use router
deepServer.use(routes)



// export imageUploads 
// shoeServer.use("/upload", express.static("./imgUploads"))

// deepServer.use('/imgUploads', express.static('imgUploads'));

// export pdfuploads
// shoeServer.use("/pdfUpload", express.static("pdfUploads"))

// 3. set port 
const PORT = 5000 || process.env.PORT

// 4. tell server to listen the port
deepServer.listen(PORT, ()=>{
    console.log(`Server Running Successfull at port Number : ${PORT}`);
    
})

