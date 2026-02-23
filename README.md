# Lab 3 - Lists, Keys, and Conditionals

This project implements a Task Management application using React and TypeScript.

## Setup

npm install
npm run dev

## Features

- Dynamic list rendering using unique keys
- Filtering by status and priority
- Conditional styling based on task status
- Status updates
- Task deletion
- Type-safe components using TypeScript interfaces

## How It Works

TaskList renders tasks using task.id as a unique key.
Filtering is handled using useState and array.filter().
Status updates use immutable updates with map().
Deletion uses filter() to remove tasks safely.
Conditional rendering displays a fallback message when no tasks match filters.

## Reflection

Unique Keys:
Each task uses a unique id as its key to ensure proper React reconciliation.

Filtering:
Filters are stored in local state and combined safely before rendering.

State Updates:
All updates are handled immutably using setState with map and filter.

Conditional Rendering:
Conditional styles and fallback UI were implemented to handle task states and empty results.
