# Contract-Based Development Tutorial

This tutorial demonstrates **contract-based development** practices using an Nx monorepo with a NestJS backend and React frontend.

## What is Contract-Based Development?

Contract-based development is an approach where the API contract (interface) is defined first, allowing frontend and backend teams to work independently. This tutorial showcases:

- **API Contract Definition**: Establishing clear API contracts between services
- **Independent Development**: Frontend and backend teams can develop in parallel
- **Type Safety**: Shared types and interfaces ensure consistency
- **Testing Against Contracts**: Validating implementations meet the agreed-upon contracts

## Project Structure

This workspace contains:
- **Backend** (`apps/backend`): NestJS API server
- **Frontend** (`apps/frontend`): React application with Tailwind CSS
- **Shared Contracts**: Type definitions and API specifications

## Add new projects

To generate a new application, use:

```sh
npx nx g @nx/node:app demo
```

To generate a new library, use:

```sh
npx nx g @nx/node:lib mylib
```
