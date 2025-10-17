document.addEventListener('DOMContentLoaded', () => {
    const seed = '${seed}';
    const form = document.querySelector(`#github-user-${seed}`);
    const statusDiv = document.querySelector('#github-status');
    const ageDiv = document.querySelector('#github-account-age');

    const cachedUser = localStorage.getItem(`github-user-${seed}`);
    if (cachedUser) {
        const { username, created_at } = JSON.parse(cachedUser);
        document.querySelector('#username').value = username;
        fetchUserData(username);
    }

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const username = document.querySelector('#username').value;
        statusDiv.textContent = 'Looking up...';
        try {
            const response = await fetch(`https://api.github.com/users/${username}${getToken()}`);
            if (!response.ok) throw new Error('User not found');
            const data = await response.json();
            const createdAt = new Date(data.created_at);
            const age = new Date().getFullYear() - createdAt.getFullYear();
            ageDiv.textContent = `Account Age: ${age} years`;
            statusDiv.textContent = 'Lookup succeeded';
            localStorage.setItem(`github-user-${seed}`, JSON.stringify({ username, created_at: data.created_at }));
        } catch (error) {
            statusDiv.textContent = 'Lookup failed';
        }
    });

    function getToken() {
        const urlParams = new URLSearchParams(window.location.search);
        return urlParams.has('token') ? `?token=${urlParams.get('token')}` : '';
    }
});