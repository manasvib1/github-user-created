# GitHub User Info Form

## Summary
This static web app utilizes Bootstrap 5 to create a user-friendly form that fetches and displays the creation date of a GitHub user based on their username. The app is designed to be simple and efficient, ensuring a seamless experience for users.

## Setup (Local)
1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/github-user-info-form.git
   cd github-user-info-form
   ```
2. Open `index.html` in your preferred web browser.

## Usage
1. Enter a GitHub username in the input field.
2. Click the submit button to fetch the user's creation date.
3. The creation date will be displayed in the format YYYY-MM-DD.

## Code Explanation
- The form is dynamically assigned an ID of `github-user-${seed}` where `${seed}` can be an empty string.
- On form submission, a fetch request is made to the GitHub API to retrieve user data.
- The `created_at` field from the API response is parsed and converted to UTC format, then displayed in the `#github-created-at` element.
- Bootstrap 5 is used for styling to ensure a responsive and modern layout.

## Deployment (GitHub Pages)
1. Push your code to a GitHub repository.
2. Navigate to the repository settings.
3. Under the "Pages" section, select the branch you want to deploy from (usually `main` or `gh-pages`).
4. Your site will be published at `https://<username>.github.io/<repository-name>/`.

## License (MIT)
This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.