# purpose of this repo

- Following along with the live examples in the lesson "NodeJS: Forms and Data Handling"

- This lesson goes over the basics of HTML forms and how they work, but also using express-validator
  to validate and sanitize submission/inputs.

## basic HTML form refresher

- The structure of the HTML form starts with the "form" tag. The form tag contains 2 attributes:

        - action : This is the URL the data gets sent to for data processing. If this is not set, then the data is submitted back to the current page URL.

        - method : This defines the HTTP verb/operation the form is
        doing upon submission. Usually a POST or a GET method.

            - note: POST is for forms that modify or create data, it also hides data from the search bar; and GET is for forms that DO NOT modify data, like search bars and such.

## PRG pattern (POST/redirect/GET)

- When a form is submitted, the "action" attribute in the form will tell the form where to send the form data for processing (usually a controller), then the controller will talk to the database and handle the data that way.

- Instead of immediately showing the client the updated page, we do the PRG pattern which means we first generate the new updated view based on the user's form submission or a different view altogether, then we redirect the user to the view. This is to make sure if the client accidentally refreshes during the POST request on form submission it doesn't send the POST request twice. Redirecting immediately after form submission is the way to go to prevent issues like this.

## Validation and sanitation

- Validation : checks user input to make sure it meets submission criteria. Input validation and required fields.

- Sanitation : cleans the user input to prevent any malicious data from the server by removing or encoding malicious characters. Checks for specific coded submissions that could break the server.

- The library "express-validator" is going to be used to help simplify both of these processes.

## how to run this file

- in CLI run the node command on app.js like so:

  node app.js

## notes during this project

- To setup the debugger in VS code to automatically mount and run, this requires a launch.json config file to be made inside the root of the project. The debugger will automatically detect the config and mount on run. The config file has a "program" field attribute that tells the debugger what file to run the application from.

- Express validator has three main functions:
  - body("variableName"): used to define which input fields need validation and allows the use of the validator chain. Usually stored in an array format to list validation chains.

  - validationResult(req): used to run the validator array with the incoming request object in the controller. Returns an array of errors if any of the validations fail.

  - matchedData(req): used to get the form data after validation. Getting the form data this way with matchedData() also applies any sanitization functions used during the validation functions, like .trim().

- Forms usually do two HTTP methods:
  - POST: used with forms submitting data to the server for processing and storage, or updating/modifying data. Stores the form data inside the req.body.variableName object.

  - GET: used when forms do not modify or create data, but will need to provide data for a query. Usually used for search bars and things that do not modify data. Form data is stored as req.query.variableName (query parameters).

- I can repopulate input fields if they error out on form submissions if I save the current, incorrectly submitted data in the req.body POST method to a variable, then just pass the varaible on the HTML template error render. In "createUser.ejs", I used a conditional ternary operator to check the existence of the previous input. If it exists, then the value of the input will be repopulated with the previous input from the last submission. If not, then the form stays blank. This is to make sure that if one input field is incorrect, it doesn't reset the entire inputs upon page re-render on submission.

- To correctly tell express to fill req.body with the form data, I need to include the app-level encoder.
  - app.use(express.urlencoded({extended: true}));

  - This lets express take form data on a POST request and send it to the req.body for data processing in the middlewares.

- Static assets in express have an explicitly defined location this time around. When I define the location with the constructed path of path.join(\_\_dirname, "public"), then telling express that the static assets are located at:
  - app.use(express.static(publicPath));

  - This tells express to treat the location of the statics assets folder (usually, the public folder) as if it was at the root of the website.

  - Since static assets are now defined as if they were at the root of the project, I have to explicitly define the static resource url as an absolute path, but at the root. Ex:
    - instead of

            href = "./style.css"

            it's absolute now from the root:

            href = "/style.css"

  - if I used a relative path like I've been doing, ./style.css, the URL takes into account the current path URL which would cause incorrect resource URL locations. If I was currently on a route that had: localhost:3000/something1/something2, then ./style.css would try to find style.css in this url instead of the root:

          // style.css not found at /something1/something2/style.css

          ./style.css = localhost:3000/something1/something2/style.css

  - But in an absolute path to the root, no matter the route we are in, the static resource URL will be correct since it's always explicitly starting at the root in an absolute path to the static resource:

          // style.css is found at the root as per express.static(path)

          /style.css = localhost:3000/style.css

  - The reason I didn't have to worry about static resource URL linking before is because REACT and VITE automatically did that for me in javascript. Now that I am working with backend servers, the server needs direction on where to go to locate the static assets explicitly. (at least for express as far as I know).
