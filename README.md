# CS-465-Full-Stack-Development

## Travlr Getaways - Project Reflection

## Architecture
Throughout this course, I developed a full stack web application for Travlr Getaways using the MEAN stack, which consists of MongoDB, Express, Angular, and Node.js.
The customer-facing website was developed using Express, HTML, JavaScript, and Handlebars templates. Express uses the Model-View-Controller (MVC) architecture to 
separate application logic, data, and presentation. The customer-facing website relies on server-side rendering, while the Angular administrative single-page 
application (SPA) uses client-side rendering and reusable components. Unlike a traditional website that reloads pages when navigating, the SPA dynamically updates 
content without requiring the entire webpage to reload. This provides a faster and more responsive experience for administrators managing trip information.

MongoDB was selected for the backend because it is a NoSQL database that stores information in  flexible, document-based structures. MongoDB works well with JavaScript applications because its documents use a BSON format similar to JSON. This makes it easier to exchange information between the database, backend, and frontend. MongoDB also provides flexibility and scalability, while Mongoose allows development to define schemas and validate data to maintain consistency.

## Functionality
JavaScript is programming language used to implement application logic and interactive functionality, while JavaScript Object Notation (JSON) is a lightweight data format used to store and exchange information. JSON connects the frontend and backend by providing a standardized format for transferring data through RESTful API request and responses. 
In the Travlr Getaways application, trip information is retrieved from MongoDB through the Express API and returned as JSON, allowing both the customer-facing website and the Angular administrative single-page application (SPA) uses client-side rendering and reusable components. Unlike a traditional website that reloads pages when navigating, the SPA dynamically updates content without requiring the entire webpage to reload. This provides a faster and more responsive experience for administrators managing trip information.

Throughout the development process, I refactored code to improve functionality, efficiency, and maintainability. One example was converting the original static HTML website into an MVC architecture using Handlebars templates and dynamic trip information. Another example was separating database access from the customer-facing application by creating a RESTful API. I also developed reusable Angular components, including the trip-list, trip-card, add-trip, and edit-trip components, while using a shared trip service to communicate with the API. Reusable UI components reduce duplicate code, improve consistency, simplify maintenance, and make it easier to expand the application in the future.

## Testing

Testing a full stack application requires understanding HTTP methods, API endpoints, and security protocols. HTTP methods such as GET, POST, PUT, and DELETE allow applications to retrieve, create, update, and remove information. API endpoints provide specific locations where these request are processed. Throughout this course, I used Postman to test API requests, verify responses, review HTTP status codes, and confirm that the application communicated correctly with the MongoDB database.

Adding security introduced additional testing requirement because protected endpoints require authentication before allowing access to certain functionality. In the final iteration of the application, I implemented secure administrative login authentication using JSON Web Token (JWT). Testing involved verifying login credentials, token handling, protected endpoints, and administrative functionality after successful authentication. I also tested the Angular administrative interface to confirm that administrators could add, edit, and delete trips after logging in. This process helped me understand the importance of testing both successful and unsuccessful requests to ensure that an application functions correctly while protecting sensitive operations.

## Reflection

This course has helped me progress toward my professional goal of becoming a software engineer by providing practical experience in developing a complete full stack web application. Before this course, I had experience with individual programming concepts and application development, but this project helped me understand how frontend development, backend development, databases, APIs, and security work together within a complete application. 

Throughout this course, I developed skills in JavaScript, NOde.js, Express, Angular, MongoDB, Mongoose, RESTful API development, authentication, and application testing. I also strengthened my understanding of software architecture, separation of concerns, reusable components, troubleshooting, and version control using Git and GitHub. These skills will help me become a more marketable candidate by demonstrating my ability to develop, test, maintain, and secure full stack web applications.

With my previous experiences in management and entrepreneurship, I can combine my business knowledge, problem-solving abilities, and technical skills to better understand organizational needs and develop practical software solutions. Completing the Travlr Getaways project has increased my confidence in full stack development and provided me with a valuable project to showcase to potential employers through my professional portfolio.
