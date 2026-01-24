# Development Platforms Course Assignment

A backend REST API for a News Platform built using Hono and Supabase (as vanilla PostgrSQL and no RLS policies used). This project demonstrates backend development capabilities, including authentication, database relationships, and secure route handling.

## Links

[Project Report](https://docs.google.com/document/d/1meiKYlq0rfJpXiD7TLWfFFWO5k2bRXQhoYbQhFSsuSA/edit?usp=sharing)
[Project Report](https://docs.google.com/document/d/1meiKYlq0rfJpXiD7TLWfFFWO5k2bRXQhoYbQhFSsuSA/edit?usp=sharing)
[Project Report](https://docs.google.com/document/d/1meiKYlq0rfJpXiD7TLWfFFWO5k2bRXQhoYbQhFSsuSA/edit?usp=sharing)

## Features

- **User Authentication**: Secure registration and login using JWT and bcrypt.
- **News Management**: Create, read (paginated), and delete news articles.
- **Access Control**: Public access for reading news; protected routes for creating/deleting content.
- **Data Validation**: Strict schema validation using Zod.
- **Relational Database**: PostgreSQL (via Supabase) with Foreign Key integrity.

## Tech Stack

- **Server Framework**: Hono
- **Database**: Supabase (Vanilla PostgreSQL)
- **Language**: TypeScript
- **Validation**: Zod
- **Testing**: Vitest

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm (v9 or higher)
- A Supabase project with `SUPABASE_URL` and `SUPABASE_KEY`

### Installation

1. Clone the repository:

   ```bash
   git clone <repo-url>
   cd development-platforms-ca-santorg
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Set up Environment Variables:
   Create a `.env` file in the root and add:
   ```
   SUPABASE_URL=your_url
   SUPABASE_KEY=your_key
   JWT_SECRET=your_secret
   ```

### Development

Start the development server:

```bash
npm run dev
```

The API will be available at `http://localhost:3000`.

### Testing

Run unit tests:

```bash
npm run test
```

## Project Structure

```
src/
├── db/             # Database connection (Supabase)
├── modules/        # Feature modules (Auth, News)
│   ├── auth/       # Authentication routes and schemas
│   └── news/       # News CRUD and schemas
├── scripts/        # Utility scripts (e.g., seeding)
├── utils/          # Helper functions (JWT, Dates)
├── app.ts          # App configuration
└── index.ts        # Server entry point
```

## Author

Sander Dorgan Torgersen
