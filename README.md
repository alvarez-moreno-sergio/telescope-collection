# Telescope Collection

## Project Overview

Telescope Collection is a modern, responsive web application built for managing astronomical objects, including planets, satellites, and Messier objects. The application provides a full CRUD (Create, Read, Update, Delete) interface, complete with image upload, preview, and responsive display on both desktop and mobile devices. The project leverages React, Tailwind CSS, and a Node.js/Express backend with a modular API structure.

## Features

### General

* Fully responsive UI with mobile-first design.
* Dynamic image previews with safe URL object handling.
* Modal-based forms for creating and editing items.
* Full CRUD operations for multiple astronomical object types.
* Sidebar navigation that adapts to mobile screens (hamburger menu with slide-in/out).
* Live data fetching with caching and cleanup for image object URLs.
* API health endpoint for backend status verification.

### CRUD Operations

* **Create**: Upload a title, subtitle, and image.
* **Read**: Fetch all items with image previews.
* **Update**: Edit existing items with live image preview updates.
* **Delete**: Remove items with confirmation via modal interactions.

### Components

* `EntityPage`: Generic page component for any object type.
* `CrudGallery`: Displays gallery grid, modals for editing/creating items, and full-size image viewing.
* `GalleryGrid`: Renders a responsive grid of `GalleryItem`s.
* `GalleryItem`: Represents an individual object with title, subtitle, image, and action buttons.
* `Modal`: Generic modal component for forms or image viewing.
* `Sidebar`: Responsive navigation with mobile hamburger menu and off-canvas behavior.

### Hooks

* `useCrudEntity`: Custom hook managing fetching, updating, creating, deleting items with proper cleanup and state management.

### Backend

* Node.js with Express server.
* Routes for `planets`, `satellites`, `messier`.
* Full CORS support with optional network-restricted configuration.
* Modular controllers and models for easy expansion.
* Health check endpoint: `/api/health`.

### Frontend Tech Stack

* React 18+ with hooks
* Tailwind CSS for styling
* React Router DOM for routing
* Custom hooks for data management
* Functional component architecture

### Backend Tech Stack

* Node.js with Express
* CORS configuration for network restrictions
* Modular controllers and routes
* Database integration with migrations

## Development Setup

### Prerequisites

* Node.js >= 18
* npm or yarn
* A modern browser (Chrome, Safari, Firefox)

### Clone and Install

```bash
git clone <repo-url>
cd telescope-collection
npm install
```

### Set up
`.env` file is required at `client/`.
Example configuration:
```
VITE_API_BASE=/api
VITE_HOST=192.168.1.10:5050
```
- Replace `VITE_HOST` value with your local IP

### Running

```bash
cd telescope-collection
npm run dev
```

Alternatively, you can trigger a `seed` action to populate the database with example data with:
```bash
cd telescope-collection
npm run mock
```

Frontend Server runs on `http://localhost:5173`
Backend Server runs on `http://localhost:5050`

## Data structure
A `server/data/data.sqlite` database is created at startup.
Alternatively, example data is introduced when running with `npm run mock`.

Data structure can be found at https://github.com/alvarez-moreno-sergio/telescope-collection/blob/main/server/src/db/migrate.js