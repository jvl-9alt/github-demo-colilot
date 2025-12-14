# Tailspin Toys

This repository contains the project for a 1 hour guided workshop to explore GitHub Copilot Agent Mode and related features in Visual Studio Code. The project is a website for a fictional game crowd-funding company, with a [Flask](https://flask.palletsprojects.com/en/stable/) backend using [SQLAlchemy](https://www.sqlalchemy.org/) and [Astro](https://astro.build/) frontend using [Svelte](https://svelte.dev/) for dynamic pages.

## Start the workshop

**To begin the workshop, start at [docs/README.md](./docs/README.md)**

Or, if just want to run the app...

## Launch the site

A script file has been created to launch the site. You can run it by:

```bash
./scripts/start-app.sh
```

Then navigate to the [website](http://localhost:4321) to see the site!

## API Endpoints

The Flask backend provides the following REST API endpoints:

### Games

- `GET /api/games` - Returns all games with their details
  - Query Parameters:
    - `category_id` (optional) - Filter games by category ID
    - `publisher_id` (optional) - Filter games by publisher ID
  - Example: `/api/games?category_id=1&publisher_id=2`
- `GET /api/games/{id}` - Returns a specific game by ID

### Categories

- `GET /api/categories` - Returns all categories with their id and name

### Publishers

- `GET /api/publishers` - Returns all publishers with their id and name

## Features

### Game Filtering

The game catalog supports filtering by category and publisher:
- Select a category from the dropdown to view games in that category
- Select a publisher from the dropdown to view games from that publisher
- Use both filters together to narrow down results
- Click "Clear Filters" to reset and view all games
- Filter selections are preserved in the URL for easy sharing

## License

This project is licensed under the terms of the MIT open source license. Please refer to the [LICENSE](./LICENSE) for the full terms.

## Maintainers

You can find the list of maintainers in [CODEOWNERS](./.github/CODEOWNERS).

## Support

This project is provided as-is, and may be updated over time. If you have questions, please open an issue.
