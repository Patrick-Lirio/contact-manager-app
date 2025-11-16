# Contact Manager App

This is a full-stack web application built with Next.js that allows users to manage a personal list of contacts.

## What is this for?

This project serves as a practical example of building a modern, server-rendered web application. It demonstrates a complete CRUD (Create, Read, Update, Delete) workflow for managing contacts, including user session management to ensure that users can only see their own contacts.

## What does this teach?

This application is a great learning resource for understanding key concepts in the Next.js App Router paradigm and modern web development practices. Key takeaways include:

- **Full-Stack Development with Next.js**: Building both the frontend and backend in a single, cohesive framework.
- **Server Components & Client Components**: Understanding the difference between components that render on the server versus the client, and how they work together. The main contact page is a Server Component for fast, static rendering, while interactive elements like the `DeleteButton` are Client Components.
- **Server Actions**: Implementing data mutations (create, update, delete) using Server Actions for a seamless user experience without manually writing API endpoint boilerplate.
- **Data Fetching**: Fetching data directly within Server Components for efficient data loading.
- **Prisma ORM**: Interacting with a database in a type-safe way using Prisma.
- **Session & State Management**: Handling user sessions and using React hooks like `useActionState` to manage form state between the client and server.
- **File-based Routing**: Structuring the application's routes using the App Router's directory conventions (e.g., `app/contact/page.tsx`).
- **Styling with Tailwind CSS**: Using a utility-first CSS framework for rapid UI development.

## Tech Stack

- **Framework**: Next.js (with App Router)
- **Language**: TypeScript
- **UI Library**: React
- **Styling**: Tailwind CSS
- **Database ORM**: Prisma
- **Icons**: React Icons

## Project Structure

The project follows the standard Next.js App Router structure. Key directories and files are explained below:

```
contact-manager-app/
├── .env                # Environment variables (DATABASE_URL) - Ignored by Git
├── prisma/
│   └── schema.prisma   # Prisma schema defining the database models
└── src/
    └── app/
        ├── _actions/
        │   └── contact.ts # Server Actions for creating, updating, and deleting data
        ├── _component/
        │   ├── ContactList.tsx # Component to display the list of contacts
        │   └── DeleteButton.tsx # Client component to handle user interactions
        ├── _lib/
        │   ├── db.ts        # Prisma client initialization and database utilities
        │   └── session.ts   # User session management logic
        ├── _types/
        │   └── contact.ts   # Shared TypeScript type definitions
        ├── api/
        │   └── ...          # API routes for server-side logic
        ├── contact/
        │   ├── edit/[id]/
        │   │   └── page.tsx # Dynamic route for editing a specific contact
        │   ├── new/
        │   │   └── page.tsx # Page for adding a new contact
        │   └── page.tsx     # Main page to display all contacts
        ├── login/
        │   └── page.tsx     # User login page
        ├── layout.tsx       # Root layout for the application
        └── page.tsx         # Home page of the application
```

**Note**: Folders prefixed with an underscore (e.g., `_component`) are private folders. Their contents are not publicly routable, making them ideal for organizing internal logic, components, and utilities.

## Getting Started

### 1. Prerequisites

Make sure you have Node.js and a package manager (npm, yarn, or pnpm) installed.

### 2. Installation

Clone the repository and install the dependencies:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
