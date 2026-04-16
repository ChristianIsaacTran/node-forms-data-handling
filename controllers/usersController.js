const usersStorage = require("../storages/usersStorage");

// express-validator to help validation and sanitation checks
const { body, validationResult, matchedData } = require("express-validator");

const alphaErr = "must only contain letters";
const lengthErr = "must be between 1 and 10 characters";
const emailErr =
  "must be a valid email address with an @ separating email and email provider. Ex: something@gmail.com";
const ageErr = "must be valid number (integer) value between 18 to 120";
const bioLengthErr = "must not exceed 200 characters";

const validateUser = [
  body("firstName")
    .trim()
    .isAlpha()
    .withMessage(`First name ${alphaErr}`)
    .isLength({ min: 1, max: 10 })
    .withMessage(`First name ${lengthErr}`),
  body("lastName")
    .trim()
    .isAlpha()
    .withMessage(`Last name ${alphaErr}`)
    .isLength({ min: 1, max: 10 })
    .withMessage(`Last name ${lengthErr}`),
  body("email").trim().isEmail().withMessage(`Email ${emailErr}`),
  body("age")
    .optional({ values: "falsy" })
    .trim()
    .isInt({ min: 18, max: 120 })
    .withMessage(`Age ${ageErr}`),
  body("bio")
    .optional({ values: "falsy" })
    .trim()
    .isLength({ max: 200 })
    .withMessage(`Bio ${bioLengthErr}`),
];

exports.usersCreatePost = [
  // pass validation array to middleware
  validateUser,
  (req, res) => {
    // during request, validate results with validationResults()
    const errors = validationResult(req);

    // if there are ANY errors with validation, send a 400 status
    if (!errors.isEmpty()) {
      return res.status(400).render("createUser", {
        title: "Create user",
        errors: errors.array(),
        prevInput: req.body, //used to repopulate input fields with previous input upon error
      });
    }

    // matchedData() is used to extract the data WITH sanitation added to it
    const { firstName, lastName, email, age, bio } = matchedData(req);

    // add user to usersStorage then redirect user back to root
    usersStorage.addUser({ firstName, lastName, email, age, bio });
    res.redirect("/");
  },
];

exports.usersListGet = (req, res) => {
  //   renders the page with current array of users
  res.render("index", {
    title: "User list",
    users: usersStorage.getUsers(),
  });
};

exports.usersCreateGet = (req, res) => {
  res.render("createUser", {
    title: "Create user",
    prevInput: undefined,
  });
};

// exports.usersCreatePost = (req, res) => {

//     // extract firstName and lastName from submitted form data (req.body from encoder)
//     const { firstName, lastName } = req.body;

//     // use the class instance to call addUser method
//     usersStorage.addUser({ firstName, lastName });

//     // redirect user back to the index page after adding user to prevent duplicate POST requests
//     res.redirect("/");
// };

exports.usersUpdateGet = (req, res) => {
  const user = usersStorage.getUser(req.params.id);

  res.render("updateUser", {
    title: "Update user",
    user: user,
  });
};

exports.usersUpdatePost = [
  validateUser,
  (req, res) => {
    // get userID through request params and get the user object
    const user = usersStorage.getUser(req.params.id);

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).render("updateUser", {
        title: "Update user",
        user: user,
        errors: errors.array(),
      });
    }

    // get matchedData from form submission
    const { firstName, lastName, email, age, bio } = matchedData(req);

    // update the user in the usersStorage instance
    usersStorage.updateUser(req.params.id, {
      firstName,
      lastName,
      email,
      age,
      bio,
    });
    res.redirect("/");
  },
];

exports.usersDeletePost = (req, res) => {
  usersStorage.deleteUser(req.params.id);
  res.redirect("/");
};

exports.searchGet = (req, res) => {
  if (Object.keys(req.query).length !== 0) {
    const requestEmail = req.query.email;
    const fullName = req.query.name;

    const userFound = usersStorage.searchUser({ fullName, requestEmail });

    // if a user is found successfully, then redner the results. if not found, render error message
    if(userFound) {
        return res.render("searchResults", {title: "Search Results", user: userFound, found: true});
    } else {
        return res.status(404).render("searchResults", {title: "Search Results", user: undefined, found: false});
    }
  }

  res.render("search", { title: "Search User" });
};
