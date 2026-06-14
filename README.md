# To-do List
## Project Overview
- This website is supposed to be a to-do list. A user comes in to the website, and they will be able to see a list of the tasks that they wrote down. Users can create their own task, creating a title, description, due date, and a priority level for the task. Once created, tasks will show up on the home page where users can edit, delete or complete the task. 
- This app is intended for everyone who wants to keep track of the tasks they have to do. All the user needs to do is write down the information of their task. No specific jargon, just a friendly app that shows what the user writes down.
## Features/Behaviors
### Home
- The home page is where the user will be able to see the tasks they created. If there are no tasks, there should be a message saying "You have no tasks." 
- Alongside the home page, there should be a button that leads to the task creation page, so users can write down more tasks.
- Finally, there should be another button that when clicked, will show 3 options: Home, Deleted, and Completed. Clicking home will go to the home page. Deleted will go to the Deleted page. Completed will go to the Completed page.
### Task Creation
- The Task Creation page will be where users can add their tasks. This will be a form that has 4 fields for the user to fill out before submitting. 
- The first field will be the title, whatever the user writes here will be shown on the task in bold letters.
- The 2nd field will be the description.
- The 3rd field will be the due date. This should open a calendar for the user to go through and click on a specific date. 
- The 4th field will be the priority level. This will be a dropdown where the user can pick between low, medium and high. 
- Once the user is done, they can click on the submit button to submit their task. This will redirect the user to the home page where their new task will show up first in the list. 
- EDGE CASE: If a user tries to submit the form without filling out any field, the form should not be submitted. It should only submit when each field has been filled out.
### Task Card
- The task that shows up on the home page should be in it's own card. This card should contrast with the background for visibility.
- The task card will show all the information that the user filled out. A title in bold words, along with the description, date and priority level.
- Each task will have an edit button. When clicked, a user will be able to edit the information by submitting another form. The user can fill out the same fields, and when submitted will update the task to reflect the new information. This still can't be submitted until all fields are filled out.
- Each task will have a delete button. When clicked, this task will be removed from the home page and instead will show in the Deleted page.
- Each task will have a complete button. When clicked, this task will be removed from the home page and instead will show in the Completed page.
### Deleted Page
- When the user navigates to this page, this will show all the tasks that the user deleted.
- In case this was a mistake, each task card will only have one button on the deleted page. This button will be able to restore the task and have it removed from the deleted page, relocating it to the home page.
### Completed Page
- When the user navigates to this page, this will show all the tasks taht the user completed.
- In case this was a mistake, each task card will only have one button on the completed page. This button will be able to restore the task and have it removed from the completed page, relocating it to the home page.
## The Stack
- There will be a frontend folder, and a backend folder. 
### Frontend
- React will make up the content of the UI.
- React files will use .jsx (ex. App.jsx)
- CSS will make up the design of the app.
- Vite will be used to run React and the frontend.
### Backend
- Node will be used.
- Express will be installed to handle routes and controllers.
- Routes and controllers will be in their own folders for clear separation. 
- Data will not be saved in a database and will instead be saved in memory. This can be saved in its own JS file in an array. 
- 3 different data points will be used. HomeTask will be active tasks on the home page. DeletedTask will be for tasks that are deleted. CompletedTask will be for tasks that are completed. 
## E2E Testing
- Playwright will be used to test the E2E workflow of the app. 
- 1st test will test the user's first time using the website. The test will validate that they are on the homepage with a message displaying "You have no tasks."
- 2nd test will test the user's new task. The test will navigate to the task creation page, fill out the required fields, and verify that the app has redirected back to home with the new task's information.
- 3rd test will test the edit functionality. The test will create a new task, navigate to the edit button of a task, edit the task with new information, and verify that the app has redirected back to home with the task's information updated. 
- 4th test will test the delete functionality. The test will create a new task, click on the delete button of the task, navigate to the Deleted page, and verify that the task that was deleted on the home page shows up on the Deleted page. Then, the test will click the restore button on the task, navigate back to home, and verify that the same task shows up on the home page.
- 5th test will test the complete functionality. The test will create a new task, click on the complete button of the task, navigate to the Completed page, and verify that the task that was completed on the home page shows up on the Completed page. Then, the test will click the restore button on the task, navigate back to home, and verify that the same task shows up on the home page.
## Miscellaneous
- There should be no database, data for tasks will be saved in memory in an array. 
- There should be no login page, users should be able to add tasks immediately. 
- The server and the frontend should be active in separate consoles to run.
- This is only successful if the features are implemented and all tests pass. If a test fails for it's restrospective feature, then the feature is not done. 
## How to Run
- Open two separate terminals:

### Terminal 1 — Backend:
- cd backend
- npm start

### Terminal 2 — Frontend:
- cd frontend
- npm run dev

- Then open http://localhost:5173 in your browser.

### Tests
- Run tests (from project root — starts both servers automatically):
- npm run test:e2e