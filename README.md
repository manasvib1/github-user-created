# GitHub User Created

## Summary
GitHub User Created is a static web application that allows users to look up GitHub account creation dates and display relevant information. The app enhances user experience with live announcements, account age display, and caching for efficient lookups.

## Setup (Local)
To set up the project locally, follow these steps:

1. Clone the repository:
   ```bash
   git clone https://github.com/manasvib1/github-user-created.git
   ```
2. Navigate to the project directory:
   ```bash
   cd github-user-created
   ```
3. Open `index.html` in your preferred web browser.

## Usage
1. Enter a GitHub username in the input field.
2. Click the "Lookup" button to fetch the account creation date.
3. The app will announce the status of the lookup and display the account age in years.

## Code Explanation
- The app uses the GitHub API to fetch user data.
- A live region (`#github-status`) announces the status of the lookup.
- The account age is calculated and displayed in `#github-account-age`.
- Successful lookups are cached in `localStorage` for future use.
- The app supports an optional token for authenticated requests via URL parameters.

## Deployment (GitHub Pages)
To deploy the app on GitHub Pages:

1. Push your changes to the `main` branch of your repository.
2. Go to the repository settings.
3. Under the "Pages" section, select the `main` branch as the source.
4. Your app will be available at `https://<username>.github.io/<repository-name>/`.

## License (MIT)
This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.