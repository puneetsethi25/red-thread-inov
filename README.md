# Movies Discovery App

A mobile-first React + TypeScript application that lets you discover popular movies using the TMDB API. featuring infinite scrolling, deep linking, and a detailed movie view with trailer playback.

## Features

- **Discovery Grid**: Browse popular movies in a responsive grid layout.
- **Infinite Scroll**: Automatically load more movies as you scroll or via a "Load More" button.
- **Movie Details**: View detailed information including synopsis, rating, release year, and duration.
- **Video Trailers**: Watch movie trailers directly within the app (configurable).
- **State Preservation**: seamlessly preserves your scroll position and loaded list when navigating back from details.
- **Clean Architecture**: Built with MVVM and strict separation of concerns (Data, Domain, Presentation).

## Screenshots

![Home Screen](./screenshots/list-page.png)
![Pagination](./screenshots/loadmore.png)
![Details Screen](./screenshots/detail.png)
![Trailers](./screenshots/trailer.png)


## Prerequisites

- **Node.js**: v18 or higher recommended.
- **NPM**: v9 or higher.
- **TMDB Account**: You need an API Key and Read Access Token from [The Movie Database (TMDB)](https://www.themoviedb.org/documentation/api).

## Setup & Installation

1.  **Clone the repository**:
    ```bash
    git clone <repository-url>
    cd movies-app
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

## Configuration

The application requires specific environment variables to function.

1.  **Create the Environment File**:
    Copy the example file to create your local configuration:
    ```bash
    cp .env.example .env
    ```

2.  **Configure Variables**:
    Open `.env` in your text editor and set the following values:

    | Variable | Description | Required | Default |
    | :--- | :--- | :--- | :--- |
    | `VITE_TMDB_API_KEY` | Your TMDB API Key (v3 auth) | **Yes** | - |
    | `VITE_ENABLE_TRAILERS` | Enable/Disable dynamic video trailer fetching | No | `true` |

    **Example `.env` content:**
    ```properties
    VITE_TMDB_API_KEY=123456789abcdef...
    VITE_ENABLE_TRAILERS=true
    ```

## Running the Application

Start the development server:

```bash
npm run dev
```

The app will be available at [http://localhost:5173](http://localhost:5173).

## Build for Production

To create a production-ready build:

```bash
npm run build
```

The output will be in the `dist/` directory.

## Testing

Run the test suite using Jest:

```bash
npm test
```

## Project Structure

- **`core/`**: Shared utilities, network client, and API constants.
- **`features/movies/`**:
    - **`data/`**: API implementation (`tmdbDatasource`), DTOs, and Mappers.
    - **`domain/`**: Business logic entities, repository interfaces, and use cases.
    - **`presentation/`**: React components (`swcreens`, `components`), ViewModels, and State management.
