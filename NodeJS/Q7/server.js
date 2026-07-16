// async and await are used to handle asynchronous operations (operations that take some time to complete), such as:

// Fetching data from a website
// Reading a file
// Accessing a database

// They make asynchronous code look like normal, sequential code.

// async is a keyword used before a function. async is a keyword used before a function to indicate that it performs asynchronous operations and returns a Promise. It also allows the use of the await keyword inside the function.
// A Promise in JavaScript is an object that represents the future result of an asynchronous operation.

// In simple words:

// A Promise is a guarantee that a task will finish later, either successfully or unsuccessfully.

// await means:
//     "Wait here until this asynchronous operation finishes, then continue."
//     It can only be used inside an async function.
//     Without await, the program would not wait for the response.

const http = require("http");

// We use async because we want to use await inside the function.
const server = http.createServer(async (req, res) => {
    if(req.url == "/google") {
        try {
            // fetch() sends an HTTP request to Google's website.

            // await means:
            //     Wait until Google sends the response.
            // Without await, the program would continue before the data is received.
            const response = await fetch("https://www.google.com");
            const data = await response.text();

            res.writeHead(200, { "content-type": text/html });
            res.end(data);
        }

        // If there is:
        //     No internet
        //     Google cannot be reached
        //     Any other network error
        catch(err) {
            res.writeHead(500, { "content-type": "text/plain" });
            res.end("Error: " + err.message);
        }
    }
    else {
        res.writeHead(404, { "content-type": "text/plain" });
        res.end("Page Not Found");
    }
});

server.listen(3000, () => {
    console.log("Server is running at http://localhost:3000");
});