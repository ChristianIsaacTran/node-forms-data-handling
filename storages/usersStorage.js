/*  
This is going to be a storage class to store users, 
but instead of this a database would be used here.

This is just for demonstration purposes, otherwise I'll learn 
databases later
*/

class UsersStorage {
  constructor() {
    this.storage = {};
    this.id = 0;
  }

  addUser({ firstName, lastName, email, age = undefined, bio = undefined}) {
    const id = this.id;
    this.storage[id] = { id, firstName, lastName, email, age, bio};
    this.id++;
  }

  getUsers() {
    return Object.values(this.storage);
  }

  getUser(id) {
    return this.storage[id];
  }

  updateUser(id, { firstName, lastName, email, age = undefined, bio = undefined}) {
    this.storage[id] = {id, firstName, lastName, email, age, bio};
  }

  deleteUser(id) {
    // "delete" keyword removes the property from the object
    delete this.storage[id];
  }
}

/*
So to prevent the UsersStorage from getting accidentally 
duplicated, an single instance is returned rather than the class itself.
This ensures that there can only be one existance of the UsersStorage()
*/
module.exports = new UsersStorage();
