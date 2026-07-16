// A static resource is a file whose content does not change on the server.

// Examples:

// index.html
// style.css
// script.js
// logo.png
// image.jpg

// The server simply reads these files and sends them to the browser.

const http = require("http");
const fs = require("fs");
const path = require("path");

const server = http.createServer((req, res) => {
    let filePath;

    if(req.url == "/") {
        filePath = "index.html";
    }
    else {
        //This line is used to remove the first / from the URL so that it becomes a valid filename on your computer.
        filePath = req.url.substring(1);
    }

    const ext = path.extname(filePath);

    let contentType = "text/plain";

    if(ext == ".html") {
        contentType = "text/html";
    }
    else if(ext == ".css") {
        contentType = "text/css";
    }
    else if(ext == ".js") {
        contentType = "application/javascript";
    }

    fs.readFile(filePath, (err, data) => {
        if(err) {
            res.writeHead(404, { "Content-Type": "text/plain" });
            res.end("File Not Found");
        }
        else {
            res.writeHead(200, { "content-type": contentType });
            res.end(data);
        }
    });
});

server.listen(3000, () => {
    console.log("Server is running at http://localhost:3000");
})