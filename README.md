1) Weather App (React + Vite)
Project Goal
A clean and simple single-page application to display the weather for any city.

Core Features
A search bar to enter a city name.
On search, fetch data from a free weather API (e.g., OpenWeatherMap).
Display the current temperature, weather condition (e.g., "Clouds"), and humidity.
Show a loading indicator while fetching data and a clear error message if the city is not found.
Responsive and user-friendly design.

Evaluation Criteria
Dev Skills & Code Quality: Good component structure (e.g., SearchBar, WeatherDisplay), effective state management (loading, error, data), and clean UI code.
Completion: The application successfully fetches and displays weather data as required.

Bonus Features 
Use localStorage to save and display the last searched city.
Add a 5-day forecast view.
Use of state management (React state, context, or any library).

Tech Stack
React, Vite, Axios
CSS / Tailwind CSS 

2) Employee Data Management App (Next.js)
Project Goal
A straightforward CRUD (Create, Read, Update, Delete) application to manage a list of employees.

Core Features
Backend:
Create CRUD API endpoints for employees (/api/employees).
Each employee has name, email, contact_no, address and position.
Use a simple database like SQLite to persist data.

Frontend:
Display all employees in a table or list.
Provide a form to add a new employee.
Include buttons to "Edit" and "Delete" each employee.
Editing can be done via a modal or a separate component.

Bonus Features 
Add a search bar on the frontend to find employees by name.
Implement frontend form validation.

Tech Stack
Next.js 15, React, Node.js, SQLite, Prisma, Tailwind CSS 

Installation & Setup
For weather App :-
1) git clone <repo-url>
2) cd weather-app
3) npm install
4) npm run dev


For Employee App :-
1) git clone <repo-url>
2) cd employee-management
3) npm install
4) npm run dev
