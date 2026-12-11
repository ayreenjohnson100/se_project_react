# WTWR (What to Wear?)

## About the project

WTWR is a React app that checks the current weather in Phoenix, AZ and recommends clothing for it. It pulls live data from the OpenWeather API, sorts the temperature into hot, warm or cold, and shows only the clothing cards that match.

## Features

- Live weather from the OpenWeather API (temperature, city, condition, day or night)
- Weather card that changes its background and icon based on the condition and time of day
- Clothing cards filtered by weather type
- Item preview popup when a card is clicked
- "Add clothes" form popup with name, image URL and weather type
- Popups close with the close button, the Escape key or a click on the overlay

## Tech

- React 18 (functional components, `useState`, `useEffect`, props)
- Vite
- OpenWeather API with `fetch`
- CSS with BEM naming, normalize.css

## Running the project

```bash
npm install
npm run dev
```

Add your OpenWeather API key to `src/utils/constants.js`.

## Links

- [Figma design](https://www.figma.com/file/F03bTb81Pw8IDPj5Y9rc5i/Sprint-10-%7C-WTWR)
