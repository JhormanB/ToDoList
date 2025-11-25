# To-Do List Component

## Project Overview
This project aims to build a **reusable, modular To-Do List component** strictly adhering to **Clean Architecture** and **SOLID principles**. It is designed to be easily integrated into other React applications. The core focus is on separation of concerns, ensuring that the UI, business logic (Domain), and data persistence (Infrastructure) are decoupled. This structure allows for future scalability, such as swapping the current LocalStorage persistence with Firebase without modifying the UI or Application logic.

## Architectural Decisions

### Clean Architecture
The project follows Clean Architecture principles to ensure separation of concerns and maintainability.

- **Domain Layer (`src/domain`)**: Contains the core business logic, entities, and repository interfaces. It has no external dependencies.
- **Application Layer (`src/application`)**: Contains use cases that orchestrate the flow of data between the UI and the Domain. Depends only on Domain.
- **Infrastructure Layer (`src/infrastructure`)**: Contains concrete implementations of repositories (e.g., LocalStorage). Depends on Domain.
- **UI Layer (`src/ui`)**: Contains React components and hooks. Depends on Application.

### Tech Stack
- **React**: UI Library.
- **TypeScript**: Type safety.
- **Vite**: Build tool.
- **TailwindCSS**: Styling.
- **Vitest**: Testing.

### Persistence
- Currently using **LocalStorage** via `LocalStorageTaskRepository`.
- Storage Key Format: `todo_list_YYYY-MM-DD`.
- Designed to be replaceable by Firebase or other providers by implementing `TaskRepository`.

## Project Structure
```
src/
  domain/        # Entities, Interfaces
  application/   # Use Cases
  infrastructure/# Implementations (LocalStorage)
  ui/            # Components, Hooks
```
