const express = require('express');
const jwt = require('jsonwebtoken');
let books = require("./booksdb.js");
const regd_users = express.Router();

let users = [];

const isValid = (username)=>{ //returns boolean
//write code to check is the username is valid
    if (username) {
        if(users.find((user) => user.username === username )) {
            return false;
        }
        return true;
    }
    return false;
      
}

const authenticatedUser = (username,password)=>{ //returns boolean
    //console.log(`checking user array for users with username ${username} and password ${password}`);
    // check user array for a user with the same username and password
    return users.find((user) => user.username === username && user.password === password)
     ? true : false;
}

//only registered users can login
regd_users.post("/login", (req,res) => {
    const username = req.body.username;
    const password = req.body.password;

    // check to see if user exists in the system
    if (authenticatedUser(username, password)) {
        // if the user exists create a JWT and store in the session
        let accessToken = jwt.sign({ username }, 'accessToken', { expiresIn: 60 * 60 });
        req.session.authorization = { accessToken, username };
        return res.status(200).json({message: "User sucessfully logged in"});
    } else {
        // if the user does not exist or if the password is invalid send back an error in the response
        return res.status(300).json({message: "Invalid login credentials."});
    }
});

// Add a book review
regd_users.put("/auth/review/:isbn", (req, res) => {
    const isbn = req.params.isbn;
    const review = req.query.review;

    // retrieve the book using the isbn in the header
    if (books[isbn]) {
        // add the review in the reviews object using the username as the property key
        const username = req.session.authorization.username;
        books[isbn].reviews[username] = review;
        return res.json({message: `Review for ${books[isbn].title} successfully added`});
    }
  //Write your code here
  return res.status(404).json({message: `Review not added: ISBN ${isbn} not found`});
});

// delete user review for the requested isbn
regd_users.delete("/auth/review/:isbn", (req, res) => {
    const isbn = req.params.isbn;

    if (books[isbn]) {
        // delete the user review for the user on the session
        const user = req.session.authorization.username;
        delete books[isbn].reviews[user];
        return res.json({message: `User review for ${books[isbn].title} deleted`});
    }
    return res.status(404).json({message: `Unable to delete review: book for ISBN ${isbn} not found.`})
});

module.exports.authenticated = regd_users;
module.exports.isValid = isValid;
module.exports.users = users;
