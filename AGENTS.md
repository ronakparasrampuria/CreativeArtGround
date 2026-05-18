<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.

## Architecture Overview
- **Modular Structure**: The project is organized into distinct directories:
  - `app/`: Contains application pages and API routes.
  - `components/`: Reusable UI components.
  - `context/`: Context providers for state management.
  - `lib/`: Utility functions and types.
  - `public/`: Static assets like images and SVGs.

## Conventions
- **File Naming**:
  - `page.tsx`: Represents a page in the application.
  - `route.ts`: Defines API endpoints.
- **CSS**: Tailwind CSS is used for styling. Configuration is in `tailwind.config.ts`.

## Workflow
- **Development**:
  - Start the development server with `npm run dev`.
  - Access the app at `http://localhost:3000`.
- **Build**:
  - Create a production build with `npm run build`.
  - Serve the build locally with `npm run start`.

<!-- END:nextjs-agent-rules -->
