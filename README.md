# Automation Testing Framework - TestMu AI Selenium Playground

This project serves as a robust, scalable automation testing framework built using **Playwright** and the **Page Object Model (POM)** design pattern. It is designed to provide high behavioral fidelity, maintainability, and reliability when testing the [TestMu AI Selenium Playground](https://www.testmuai.com/selenium-playground/).

## Architectural Overview

*   **Playwright**: Chosen for its native support for multiple browsers (Chromium, Firefox, WebKit), high execution speed, and powerful auto-waiting capabilities.
*   **Page Object Model (POM)**: Implemented to decouple test logic from UI selectors, ensuring that when the application UI changes, only the Page Object files require updates, not the test specifications.
*   **Modular Design**: Tests are organized by functionality, with base classes to handle common page interactions and lifecycle management.

## Setup & Configuration

### Prerequisites
*   **Node.js**: v18+ (Ensure npm is updated to the latest stable version).

### Installation
1.  **Clone the repository**:
    ```bash
    git clone <repository-url>
    cd Assignment_BA
    ```
2.  **Install project dependencies**:
    ```bash
    npm install
    ```
3.  **Install Playwright browsers**:
    ```bash
    npx playwright install
    ```

## Execution Strategy

### Running Tests
Execute all test suites with:
```bash
npx playwright test
```

### Running Specific Suites
To isolate a specific scenario (e.g., Simple Form or Drag & Drop):
```bash
npx playwright test tests/Scenario01.spec.js
```

### Debugging & Reporting
*   **HTML Report**: After execution, view the detailed failure report via:
    ```bash
    npx playwright show-report
    ```
*   **Debug Mode**: To run with UI debugging enabled:
    ```bash
    npx playwright test --ui
    ```

## Quality Assurance Standards

This framework adheres to the following engineering best practices:
1.  **Reliability**: All asynchronous operations use `await` with proper synchronization to avoid race conditions.
2.  **Maintainability**: Centralized selectors and action methods within the `Pages/` directory.
3.  **Cross-Browser Compatibility**: Configuration is set to run tests across Chromium, Firefox, and WebKit to ensure wide platform support.
4.  **Resilience**: Assertions are designed to handle slight UI variations or dynamic loading where necessary.

---
*Maintained by Senior QA Engineering Team.*
