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