# Math Level 3 Multiplication

A modern, interactive multiplication practice application built with **Angular 21** and designed for kids to practice their multiplication skills.

## Overview

This app provides a structured way for children to practice multiplication in organized into 4 sets based on The Good and the Beautiful's Math Level 3 curriculum. To see examples of the sets, see [here](https://cdn.shopify.com/s/files/1/0881/0522/2430/files/Multiplication-Practice-Sheets.pdf?v=1734608407).

### Features

✨ **Interactive Learning**
- Clean, kid-friendly interface with colorful design
- One problem at a time with immediate feedback
- Congratulations message on correct answers, encouragement to try again on incorrect ones

📊 **Progress Tracking**
- Real-time score tracking during practice
- Visual progress bar showing completion status
- Final score summary at the end of each set

🔀 **Smart Practice**
- Problems are shuffled each time a set is started
- Users can retry a set with a new shuffle
- Easy navigation back to home to switch sets

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher)
- npm (comes with Node.js)

### Installation

1. Clone this repository:
```bash
git clone https://github.com/zzboncak/math-level-3-multiplication.git
cd math-level-3-multiplication
```

2. Install dependencies:
```bash
npm install
```

## Running the Application

Start the development server:

```bash
npm start
```

The application will be available at `http://localhost:4200/` (or the first available port shown in the terminal). The app automatically reloads whenever you modify any source files.

## Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── home/              # Landing page to select a practice set
│   │   └── practice/          # Practice page with problems and scoring
│   ├── services/
│   │   └── problem.service.ts # Service providing multiplication problems
│   ├── app.ts                 # Root component
│   ├── app.routes.ts          # Routing configuration
│   ├── app.config.ts          # Application configuration
│   └── app.html               # Root template
├── main.ts                    # Application entry point
└── styles.css                 # Global styles
```

## Technology Stack

- **Framework**: [Angular 21](https://angular.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Routing**: Angular Router for single-page navigation
- **State Management**: Angular Signals for reactive state
- **Forms**: Angular Forms (FormsModule) with `ngModel`

## Building for Production

To build an optimized production version:

```bash
npm run build
```

Build artifacts will be stored in the `dist/` directory.

## Running Tests

To execute unit tests:

```bash
npm test
```

## Development Commands

| Command | Description |
|---------|-------------|
| `npm start` | Start development server |
| `npm run build` | Build for production |
| `npm run watch` | Build in watch mode for development |
| `npm test` | Run unit tests |

## License

This project is open source and available under the MIT License.

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
