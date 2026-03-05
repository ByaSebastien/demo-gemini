# AI Development Demos with Angular

![Angular](https://img.shields.io/badge/Angular-DD0031?style=for-the-badge&logo=angular&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Google Gemini](https://img.shields.io/badge/Google%20Gemini-4285F4?style=for-the-badge&logo=google&logoColor=white)

This repository presents a hands-on collection of demonstrations and exercises focused on integrating advanced Artificial Intelligence capabilities into modern Angular applications. Designed for developers eager to explore the frontier of AI in web development, this project covers key areas such as AI vision, structured data output, function calling, and leveraging embeddings with Retrieval-Augmented Generation (RAG).

## Table of Contents

- [Features](#features)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Environment Configuration](#environment-configuration)
  - [Running the Application](#running-the-application)
- [Ateliers (Workshops)](#ateliers-workshops)
- [Contributing](#contributing)
- [License](#license)

## Features

This project provides practical examples and exercises for:

-   **Atelier 1: Fundamentals:** Grasping the basic concepts and setting up your AI development environment.
-   **Atelier 2: Vision:** Exploring AI capabilities to process and understand visual information.
-   **Atelier 3: Structured Output:** Learning to extract and work with structured data efficiently from AI models, including a demonstration with a `Ticket` component.
-   **Atelier 4: Function Calling:** Implementing AI models to interact with external tools and services through function calls.
-   **Atelier 5: Embeddings & RAG:** Diving into vector embeddings and their application in Retrieval-Augmented Generation for enhanced AI responses.

## Project Structure

The core of the application is organized as follows:

```
src/
	app/
		atelier-1-fundamentals/   # Basic AI concepts and initial setup.
			exercice1.ts            # Hands-on exercise for fundamentals.
		atelier-2-vision/           # Demos and exercises for AI-powered vision tasks.
			exercice2.ts            # Hands-on exercise for vision.
		atelier-3-structured-output/ # Working with AI models to generate structured data.
			components/
				ticket/               # A reusable component demonstrating structured output.
					ticket.component.ts   # Component logic.
					ticket.component.html # Component template.
				ticket.model.ts       # TypeScript interface/model for the structured ticket data.
			exercice3.ts            # Hands-on exercise for structured output.
		atelier-4-function-calling/ # Examples of integrating AI models with external functions.
			exercice4.ts            # Hands-on exercise for function calling.
		atelier-5-embeddings-rag/   # Introduction to vector embeddings and RAG implementations.
			exercice5.ts            # Hands-on exercise for embeddings and RAG.
		core/
			components/
				nav/                  # Global navigation component for the application.
					nav.component.ts      # Navigation logic.
			interceptors/
				gemini.interceptor.ts # HTTP interceptor to manage API keys or request modifications for Gemini API.
			models/
				gemini.models.ts      # TypeScript interfaces and models for Gemini API responses and requests.
			services/
				gemini.service.ts     # Service layer for interacting with the Google Gemini AI API.
				loading.service.ts    # Utility service for managing and displaying loading indicators across the application.
	assets/                     # Static assets like images.
	environments/               # Environment-specific configuration files (development, production, example).
```

## Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

Ensure you have the following software installed:

-   **Node.js**: [LTS version recommended](https://nodejs.org/en/download/)
-   **Angular CLI**: Install globally using npm: `npm install -g @angular/cli`

### Installation

1.  **Clone the repository**:
    ```bash
    git clone <repository-url>
    cd test-gemini
    ```
2.  **Install npm dependencies**:
    ```bash
    npm install
    ```

### Environment Configuration

1.  **API Keys**: This project requires an API key for the Google Gemini AI. Locate the `src/environments/environment.example.ts` file.
2.  **Rename**: Duplicate this file and rename the new copy to `src/environments/environment.ts`.
3.  **Update**: Open `src/environments/environment.ts` and replace the placeholder `YOUR_GEMINI_API_KEY` with your actual Gemini API key.

### Running the Application

To launch the development server and view the application in your browser:

```bash
npm start
```

Navigate to `http://localhost:4200/`. The application will automatically reload if you change any of the source files.

## Ateliers (Workshops)

Each `atelier` directory corresponds to a workshop module, containing a dedicated `exerciceX.ts` file. These files provide step-by-step instructions and code challenges to guide you through implementing various AI features. It is highly recommended to follow these exercises in order.

## Contributing

Contributions are what make the open-source community such an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

If you have a suggestion that would make this better, please fork the repo and create a pull request. You can also simply open an issue with the tag "enhancement".

1.  Fork the Project
2.  Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3.  Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4.  Push to the Branch (`git push origin feature/AmazingFeature`)
5.  Open a Pull Request

## License

Distributed under the MIT License. See `LICENSE` for more information. If you intend to distribute this project, please consider adding a `LICENSE` file to your repository.
