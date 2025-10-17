document.querySelector('form').addEventListener('submit', async function(event) {
    event.preventDefault();
    const username = this.username.value;
    const token = 'XYZ'; // Replace with actual token if needed
    const url = `https://api.github.com/users/${username}${token ? '?token=XYZ' : ''}`;
    
    const response = await fetch(url, {
        headers: token ? { 'Authorization': `token ${token}` } : {}
    });
    const data = await response.json();
    const createdAt = new Date(data.created_at).toISOString().split('T')[0];
    document.querySelector('#github-created-at').textContent = createdAt;
    hljs.highlightAll();
});