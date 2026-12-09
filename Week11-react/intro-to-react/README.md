## Getting Started

Installing React

We use Vite to do that. Vite is a front end bundler allowing us to spin up a project quickly

- install it using `npm create vite@latest`
- Specify project name
- Specify project library (React)
- Specify project language (JavaScript)
- Specify project linter (ESLint)

## What is React

- Similar to why bootstrap exist, to build a beautiful UI quickly
- A declarative, component-based library allowing us to quickly build user interface at scale

## Project Structure

- `package.json` same old here. Holds React dependencies
- `vite.config.js` holds Vite configuration file. Used for debugging, additional tools, plugins, and development server settings
- `index.html` gets served to the browser
  - An entire page is served using id="root"
- `eslint.config.js` code checks out project
- `src` folder - meat and gravy of our project
  - `main.jsx` - renders out the main `App` component to the `index.html`
  - `App.jsx` - topmost React component
  - React being component based, we will see component and general .css files
    - index.css and App.css are the same just for organization purpose
  - `public` and `assets` folders are used to store static content (images, etc.)
