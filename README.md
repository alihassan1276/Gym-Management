# Gym Management System

This is a simple gym management system backend built with FastAPI. It provides API endpoints for managing gym members, classes, and schedules.

## Project Structure

```
gym-management-system
├── main.py               # Entry point of the FastAPI application
├── requirements.txt      # Lists project dependencies
├── .env                  # Environment variables for the application
├── models                # Contains database models
│   └── models.py         # Defines SQLAlchemy models
├── schemas               # Contains Pydantic schemas
│   └── schemas.py        # Defines request and response models
└── database              # Handles database connection
    └── database.py       # Sets up SQLAlchemy engine and session management
```

## Setup Instructions

1. Clone the repository:
   ```
   git clone <repository-url>
   cd gym-management-system
   ```

2. Create a virtual environment and activate it:
   ```
   python -m venv venv
   source venv/bin/activate  # On Windows use `venv\Scripts\activate`
   ```

3. Install the required dependencies:
   ```
   pip install -r requirements.txt
   ```

4. Set up your environment variables in the `.env` file. Make sure to include your database connection string and any other necessary configurations.

## Usage

To run the FastAPI application, execute the following command:
```
uvicorn main:app --reload
```

You can access the API documentation at `http://127.0.0.1:8000/docs`.

## API Endpoints

- **Members**
  - `GET /members` - Retrieve a list of all members
  - `POST /members` - Add a new member
  - `GET /members/{member_id}` - Retrieve a specific member
  - `PUT /members/{member_id}` - Update a member's information
  - `DELETE /members/{member_id}` - Remove a member

- **Classes**
  - `GET /classes` - Retrieve a list of all classes
  - `POST /classes` - Add a new class
  - `GET /classes/{class_id}` - Retrieve a specific class
  - `PUT /classes/{class_id}` - Update class information
  - `DELETE /classes/{class_id}` - Remove a class

- **Schedules**
  - `GET /schedules` - Retrieve a list of all schedules
  - `POST /schedules` - Add a new schedule
  - `GET /schedules/{schedule_id}` - Retrieve a specific schedule
  - `PUT /schedules/{schedule_id}` - Update schedule information
  - `DELETE /schedules/{schedule_id}` - Remove a schedule

## License

This project is licensed under the MIT License. See the LICENSE file for more details.