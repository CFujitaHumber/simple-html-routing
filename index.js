/**
 * @copyright GPL3
 * @author Carson Fujita
 * LAB 1b (basically lab 2)
 */

const http = require("http");
const fs = require("fs");

const server = http.createServer((request, response) => {
  console.log(request.url);
  console.log(request.method);

  /**
   * @param {ErrnoException | null} err
   * @param {NonSharedBuffer} data
   */
  const handleError = (err, data) => {
    if (err) {
      response.statusCode = 500;
      response.end("file does not exist.");
    } else {
      response.setHeader("Content-Type", "text/html");
      response.end(data);
    }
  };

  switch (request.url) {
    case "/":
      fs.readFile("index.html", (err, data) => handleError(err, data));
      break;
    case "/about":
      fs.readFile("about.html", (err, data) => handleError(err, data));
      break;
    case "/contact":
      fs.readFile("contact.html", (err, data) => handleError(err, data));
      break;
    case "/style.css":
      fs.readFile("style.css", (err, data) => {
        if (err) {
          response.statusCode = 500;
          response.end("CSS file missing");
        } else {
          response.setHeader("Content-Type", "text/css");
          response.end(data);
        }
      });
      break;
    default:
      response.statusCode = 404;
      response.setHeader("Content-Type", "text/html");
      response.end("<h1>404: page not found</h1>");
  }
});

//start server
server.listen(3000, () => console.log("running on http://localhost:3000/"));
