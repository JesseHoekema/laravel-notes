# Laravel Notes Application

A lightweight and secure notes application built with Laravel, React, Inertia.js, and modern UI components. It features markdown support, a full-page editor, community sharing, and collaborative edit requests.

## Prerequisites

- PHP 8.2 or higher
- Composer
- Node.js and npm
- SQLite (included with standard PHP installations)

## Getting Started

Follow these steps to set up and run the application locally.

### 1. Repository Setup

Navigate into the project directory after downloading or cloning the code:

```bash
cd laravel-app
```

### 2. Install PHP Dependencies

Install the Laravel framework dependencies using Composer:

```bash
composer install
```

### 3. Install Node Dependencies

Install the frontend dependencies required for React and TailwindCSS:

```bash
npm install --legacy-peer-deps
```

### 4. Environment Configuration

Copy the example environment file:

```bash
cp .env.example .env
```

Generate a new application key:

```bash
php artisan key:generate
```

By default, the application is configured to use SQLite. Ensure your `.env` file uses SQLite by verifying `DB_CONNECTION=sqlite` is set.

### 5. Database Setup

Create the blank SQLite database file:

```bash
touch database/database.sqlite
```

Run the database migrations to build the tables:

```bash
php artisan migrate
```

### 6. Run the Application

You need to run both the Laravel backend server and the Vite frontend build tool simultaneously.

Start the frontend asset pipeline:

```bash
npm run dev
```

In a separate terminal window, start the Laravel local development server:

```bash
php artisan serve
```

The application will be accessible at http://localhost:8000.
