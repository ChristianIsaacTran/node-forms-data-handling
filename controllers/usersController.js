const usersStorage = require("../storages/usersStorage");

exports.usersListGet = (req, res) => {
    // dynamically re-renders the index with the current array of users
  res.render("index", {
    title: "User list",
    users: usersStorage.getUsers(),
  });
};

exports.usersCreateGet = (req, res) => {
    res.render("createUser", {
        title: "Create user",
    });
};

exports.usersCreatePost = (req, res) => {

    // extract firstName and lastName from submitted form data (req.body from encoder)
    const { firstName, lastName } = req.body;

    // use the class instance to call addUser method
    usersStorage.addUser({ firstName, lastName }); 

    // redirect user back to the index page after adding user to prevent duplicate POST requests
    res.redirect("/");
};