# StreamVibe — Interactive Media & Video Streaming Hub

StreamVibe is a Netflix-inspired media browsing application
developed using React and Vite as part of my four-week
React Frontend Development Internship at SkillMe.

## Week 1 — Show Catalogue with Components & Props

### Features

- Cinematic dark-themed user interface
- Featured hero section with a playable sample video
- Catalogue of 12 popular TV shows
- Reusable React components
- Genre-based show categories
- Horizontally scrolling show cards
- Show ratings and release years
- Interactive hover animations
- Responsive layout

## Technologies Used

- React.js
- Vite
- JavaScript
- HTML5
- CSS3
- Git and GitHub

## React Concepts Implemented

- Functional components
- Props
- JSX
- List rendering using map()
- Array filtering
- Unique keys
- Component reusability

## Project Structure

src/
  components/
    Navbar.jsx
    Hero.jsx
    ShowCard.jsx
    ShowRow.jsx
  data/
    shows.js
  App.jsx
  App.css
  index.css

## Run Locally

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

## Upcoming Features

- Interactive genre filtering
- Show details modal
- Personal watchlist
- TVMaze API integration
- React Router
- Personal star ratings
- Live deployment

## Media Credits

Poster images sourced through TVMaze.
Sample video sourced from MDN's CC0 video examples.
The sample video is not an official TV show trailer.
Catalogue ratings are illustrative.

## Developer

Shambhavi Bhosale

React Frontend Development Intern at SkillMe

Developed for educational and portfolio purposes.
## Week 2 – Genre Filters, Details & Watchlist

### Features Implemented

- Interactive genre filtering using React useState.
- Dynamic show catalogue based on selected genres.
- Cinematic show details modal with blurred background.
- Add and remove shows from a personal watchlist.
- Real-time watchlist counter in the navigation bar.
- Shared watchlist state across multiple components.
- Duplicate prevention and empty watchlist handling.
- Keyboard support for opening and closing show details.
- Responsive interface with smooth hover animations.

### React Concepts Applied

- useState Hook
- useEffect Hook
- Event Handling
- Conditional Rendering
- Lifting State Up
- Passing Functions Through Props
- Dynamic Array Filtering

### Testing and Validation

- Functional testing completed.
- ESLint validation passed.
- Production build completed successfully.

### Upcoming Week 3 Features

- Live TV show data using TVMaze API.
- Dynamic show search.
- React Router navigation.
- Individual show details pages.

Note: Watchlist data is currently stored in React state
and resets on page refresh. Persistent storage will be
implemented in Week 4.
