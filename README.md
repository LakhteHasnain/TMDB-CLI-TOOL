# TMDB CLI Tool

A command-line interface (CLI) tool to fetch movie data from The Movie Database (TMDB) API. Easily get information about currently playing, popular, top-rated, and upcoming movies right in your terminal.

## 🚀 Features

- Fetch different types of movie data:
  - 🎬 Currently playing movies
  - 🔥 Popular movies
  - ⭐ Top-rated movies
  - 📅 Upcoming movies
- Simple and intuitive command-line interface
- Lightweight and fast

## 📦 Installation

1. Make sure you have [Node.js](https://nodejs.org/) (v14 or higher) installed
2. Clone this repository:
   ```bash
   git clone https://github.com/your-username/tmdb-cli-tool.git
   cd tmdb-cli-tool
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Create a `.env` file in the root directory and add your TMDB API key:
   ```
   TMDB_API_KEY=your_api_key_here
   ```
   > **Note**: Get your API key from [TMDB API](https://www.themoviedb.org/settings/api)

## 🛠 Usage

```bash
# Show help
node index.js --help

# Get currently playing movies
node index.js --type playing

# Get popular movies
node index.js --type popular

# Get top-rated movies
node index.js --type top

# Get upcoming movies
node index.js --type upcoming

# Using shorthand
node index.js -t playing

# Filter by minimum rating
node index.js --type popular --min-rating 7.5
node index.js -t top -r 8
```

## 📝 Options

- `--type`, `-t`: Type of movies to fetch (required)
  - `playing`: Currently playing in theaters
  - `popular`: Popular movies
  - `top`: Top-rated movies
  - `upcoming`: Upcoming releases
- `--min-rating`, `-r`: Filter movies by minimum rating (0-10, optional)
  - Example: `--min-rating 7.5` shows only movies rated 7.5 or higher



