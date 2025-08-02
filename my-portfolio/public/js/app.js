document.addEventListener('DOMContentLoaded', () => {
    const postsContainer = document.getElementById('posts-container');
    const postContent = document.getElementById('post-content');

    if (postsContainer) {
        fetch('/.netlify/functions/server/posts')
            .then(response => response.json())
            .then(posts => {
                posts.forEach(post => {
                    const postElement = document.createElement('div');
                    postElement.className = 'post';
                    postElement.innerHTML = `
                        <h2><a href="/post.html?id=${post.id}">${post.title}</a></h2>
                        <p>${post.date}</p>
                    `;
                    postsContainer.appendChild(postElement);
                });
            });
    }

    if (postContent) {
        const postId = new URLSearchParams(window.location.search).get('id');
        if (postId) {
            fetch(`/.netlify/functions/server/posts/${postId}`)
                .then(response => response.json())
                .then(post => {
                    postContent.innerHTML = `
                        <h1>${post.title}</h1>
                        <p><em>Posted on ${post.date}</em></p>
                        <div>${post.content}</div>
                    `;
                });
        }
    }
});
