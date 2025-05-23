# Remind Me Later

A web application that allows users to set up reminders with custom messages to be delivered via SMS or Email at a specified date and time.

## Features

- Schedule reminders with a message for future delivery
- Support for SMS and Email notifications
- User-friendly interface with date and time pickers
- Form validation for complete and valid data
- Responsive design for all devices

## Tech Stack

### Frontend
- React with TypeScript
- Tailwind CSS for styling
- Lucide React for icons
- Axios for API requests
- date-fns for date manipulation

### Backend
- Express.js (Node.js) for the API
- SQLite for data storage
- Alternative implementations provided for:
  - Django (Python)
  - Flask (Python)

## Getting Started

### Prerequisites
- Node.js (v14 or later)
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone https://github.com/yourusername/remind-me-later.git
cd remind-me-later
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
# Start frontend
npm run dev

# In a separate terminal, start the backend
npm run server
```

4. The application will be available at http://localhost:5173

## API Endpoints

### Create Reminder
- **URL**: `/api/reminders`
- **Method**: `POST`
- **Body**:
  ```json
  {
    "date": "2023-12-01",
    "time": "09:00",
    "message": "Remember to attend the meeting",
    "notificationType": "email",
    "contactInfo": "user@example.com"
  }
  ```
- **Response**: `201 Created` with the created reminder object

### Get All Reminders
- **URL**: `/api/reminders`
- **Method**: `GET`
- **Response**: `200 OK` with an array of reminder objects

## Database Schema

The application uses a simple database schema with a single `reminders` table:

```
reminders
---------
id (INTEGER, PRIMARY KEY)
date (TEXT)
time (TEXT)
message (TEXT)
notification_type (TEXT)
contact_info (TEXT)
created_at (TIMESTAMP)
```

## Note on Delivery Implementation

This application focuses on storing reminder data and does not implement the actual delivery of notifications. In a production environment, you would need to implement a job scheduler (like node-cron, Celery, etc.) to check for due reminders and send the notifications via the appropriate channels.

## License

MIT