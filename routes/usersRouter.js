const {Router} = require("express");
const usersController = require("../controllers/usersController");
const usersRouter = Router();

// creating users route
usersRouter.get("/", usersController.usersListGet);
usersRouter.get("/create", usersController.usersCreateGet);
usersRouter.post("/create", usersController.usersCreatePost);

// updating users route
usersRouter.get("/:id/update", usersController.usersUpdateGet);
usersRouter.post("/:id/update", usersController.usersUpdatePost);

// delete users route
usersRouter.post("/:id/delete", usersController.usersDeletePost);

// search users route
usersRouter.get("/search", usersController.searchGet);


module.exports = usersRouter;