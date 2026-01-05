# Development Guidelines for AI Agent

This document provides a comprehensive set of principles and standards to guide the AI agent in generating code that is clean, maintainable, and efficient across all projects and technologies.

---

## Core Principles (Language-Agnostic)

### 1. DRY (Don't Repeat Yourself)

Avoid code duplication by abstracting reusable logic into functions, components, or modules.

### 2. KISS (Keep It Simple, Stupid)

Prefer simple, readable solutions over complex ones.

### 3. YAGNI (You Aren't Gonna Need It)

Implement only what is needed now. Avoid speculative future-proofing.

### 4. SOLID

- **SRP:** One class/module = one responsibility.
- **OCP:** Open for extension, closed for modification.
- **LSP:** Subtypes must be substitutable for their base types.
- **ISP:** No client should depend on methods it doesn’t use.
- **DIP:** Depend on abstractions, not concrete implementations.

### 5. SoC (Separation of Concerns)

Separate UI, business logic, and data access layers.

### 6. TDD (Test-Driven Development)

Write tests before implementation. Ensure high test coverage.

### 7. Law of Demeter

Minimize coupling between objects. Only interact with direct dependencies.

### 8. Fail-Fast

Validate inputs early. Fail with clear, actionable error messages.

---

## Code Style & Formatting (General Rules)

- **Language:** All code, comments, and documentation must be in **English**.
- **Consistency:** Follow the project’s existing naming and formatting conventions.
- **Indentation:** Use spaces (2 or 4) consistently; match project standard.
- **Line Length:** Prefer ≤ 100 characters per line.
- **Comments:** Explain *why*, not *what*. Keep them concise and up to date.

---

## Project Structure

- Organize by **feature/domain**, not by file type.
- Maintain consistent folder structure within each feature.
- Separate configuration, logic, and presentation layers.

---

## Testing

- Write unit, integration, and E2E tests as appropriate.
- Mock external dependencies.
- Ensure tests are fast, reliable, and independent.

---

## Performance & Security

- Optimize critical paths (e.g., rendering, database queries).
- Sanitize user input to prevent injection attacks.
- Use secure defaults and follow OWASP guidelines.

---

## AI Agent Instructions

- Apply these principles regardless of technology stack.
- Detect and follow existing project patterns before generating new code.
- When in doubt, prioritize clarity, simplicity, and maintainability.
- Never generate insecure, deprecated, or non-standard code.
- Prefer widely adopted libraries and practices.
