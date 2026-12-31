const express = require('express');
let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;
const public_users = express.Router();


public_users.post("/register", (req,res) => {
    const username = req.body.username;
    const password = req.body.password;

    // check to see if username and password were provided
    if (username && password) {
        if (isValid(username)) {
            users.push({ "username": username, "password": password});
            return res.send(`User ${username} sucessfully registered`);
        } else {
            return res.status(300).send("User not registered. User name already in use");
        }
    } else {
        return res.status(300).send("User not registerd. Username or password missing.");
    }



  //Write your code here
  return res.status(300).json({message: "Yet to be implemented"});
});

// Get the book list available in the shop
public_users.get('/',function (req, res) {
  return res.send(JSON.stringify(books));
});

// Get book details based on ISBN
public_users.get('/isbn/:isbn',function (req, res) {
  return res.send(JSON.stringify(books[req.params.isbn]))
 });
  
// Get book details based on author
public_users.get('/author/:author',function (req, res) {
    const author = req.params.author;
    // search the book array matches on the author
    let matches = [];
    Object.keys(books).forEach((key) => {
        if (books[key].author === author) {
            matches.push(books[key]);
        }
    });


    return res.send(JSON.stringify(matches));
});

// Get all books based on title
public_users.get('/title/:title',function (req, res) {
    const title = req.params.title;
    // search the book array matches on the title
    let matches = [];
    Object.keys(books).forEach((key) => {
        if (books[key].title === title) {
            matches.push(books[key]);
        }
    });

    return res.send(JSON.stringify(matches));
});

//  Get book review
public_users.get('/review/:isbn',function (req, res) {
  const isbn = req.params.isbn;
  // TODO: check to see if any reviews exist
  if(books[isbn]) {
    if (Object.keys(books[isbn].reviews).length === 0) {
        return res.status(404).json({"message": "No reviews found for this book"});
    }

    return res.send(JSON.stringify(books[isbn].reviews));
  } else {
    return res.status(404).json({message: "No reviews found: book not found"});
  }
});

module.exports.general = public_users;
