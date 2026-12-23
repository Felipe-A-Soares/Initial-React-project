# Project

A React user-registration interface built with Vite. The application lists users,
allows new registrations, formats CPF input, validates form values, and marks
users as inactive through a REST API.

## Features

- List users from the API
- Register users with name, CPF, age, and email
- Validate names, CPF length, age, and email format
- Format CPF values as `000.000.000-00`
- Deactivate users using a soft-delete request
- Responsive registration form and user cards

## Tech Stack

- React 19
- Vite 8
- Axios
- Oxlint

## Requirements

- Node.js 20 or newer
- npm
- A REST API running on `http://localhost:3000`

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the development server:

   ```bash
   npm run dev
   ```

3. Open the local URL printed by Vite in your browser.

The frontend expects a backend API at `http://localhost:3000`. To use another
URL, update `baseURL` in `src/services/api.js`.

## API Contract

The frontend uses the following endpoints:

| Method    | Endpoint      | Purpose 
|-----------|---------------|------------------------     
| `GET`     | `/users`      | Retrieve the user list 
| `POST`    | `/users`      | Create a user 
| `PATCH`   | `/users/:id`  | Mark a user as inactive 

The POST request body has this shape:

```json
{
  "name": "Full Name",
  "age": 30,
  "cpf": "12345678901",
  "email": "user@example.com"
}
```

The POST response must include a `userId` field:

```json
{
  "userId": "generated-user-id"
}
```

The PATCH request used for deactivation sends:

```json
{
  "active": false
}
```

## Available Scripts

| Command           | Description                             |
| ----------------- | --------------------------------------- |
| `npm run dev`     | Start the Vite development server       |
| `npm run build`   | Create a production build in `dist/`    |
| `npm run preview` | Preview the production build locally    |
| `npm run lint`    | Run Oxlint                              |

## Project Structure

```text
src/
├── Hooks/
│   └── Home.jsx          # API calls and user actions
├── Pages/
│   └── Home/
│       ├── index.jsx     # Main registration interface
│       └── styles.css    # Page styles
├── assets/              # Edit and delete icons
├── services/
│   └── api.js           # Axios API configuration
├── utils/
│   └── Home.js          # Validation helpers
├── index.css            # Global styles
└── main.jsx             # React entry point
```
