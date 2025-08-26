# BrightHR Technical Test

Hello recruitment team.

This is Feyi's tech test, please contact me if you've got any questions.

## Tech choices

This web app is built with:

- React 18

- Typescript

- Vite

- Tan Router

- React testing library

- Tailwind

## Start up

1. Use the correct Node.js version:

```bash
nvm use
```

2. Install packages:

```bash
npm install
```

3. Open dev server:

```bash
 npm run dev
```

## Test

```bash
npm run test
```

## Notes

- The web app was built with a TDD approach, using tests to form the structure and functionality of this web app, you can view the tests by running npm test or npm run tests.

- Using Redux for state management and Next will be overkill for this small project.

## What I would add/change:

- In the future, I may switch to using the TanStack Router loader method in both the index file and the employeeId file, so that data is fetched before the component renders.

- Test the /employee/{id} page, I didn't feel I needed to here because it would've been similar but less difficult tests as the index page.


- Implement pagination or infinite scrolling to improve performance and user experience

- Add the ability to export absences as CSV or Excel for reporting purposes.
