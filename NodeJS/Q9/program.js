const fs = require("fs");

// Without Nested Functions:-

// Node.js starts writeFile().

// Before it finishes creating the file, readFile() may execute immediately.

// Flow:
// Start writeFile()
//         │
//         ├──────────► Start readFile()
//         │
//         ▼
// File created later

// If readFile() runs first, it may give an error


// With Nested Functions:-

// the flow is:
// writeFile()
//       │
//       ▼
// File created
//       │
//       ▼
// readFile()
//       │
//       ▼
// Display content

// The readFile() function starts only after writeFile() has completed.

// Write data to a file
fs.writeFile("test.txt", "Hello Node JS", (err) => {
    if(err) throw err;
    console.log("File created successfully");
    
    // Read data from file
    // "utf8" converts the data into readable text.
    fs.readFile("test.txt", "utf-8", (err, data) => {
        if(err) throw err;
        console.log("File content: ", data);

        // Append data
        fs.appendFile("test.txt", "\nWelcome to FS Module", (err) => {
            if(err) throw err;
            console.log("Data Appended");

            // Rename the file
            fs.rename("test.txt", "rename.txt", (err) => {
                if(err) throw err;
                console.log("File Renamed");

                // Delete the file
                fs.unlink("rename.txt", (err) => {
                    if(err) throw err;
                    console.log("File Deleted");
                });
            });
        });
    });
});


// 2nd option

// const fs = require("fs").promises;

// async function demo() {
//     await fs.writeFile("example.txt", "Hello NodeJS");
//     const data = await fs.readFile("example.txt", "utf8");
//     console.log(data);
//     await fs.appendFile("example.txt", "\nWelcome");
//     await fs.rename("example.txt", "newfile.txt");
//     await fs.unlink("newfile.txt");
// }

// demo();
