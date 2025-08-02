document.addEventListener('DOMContentLoaded', () => {
    const postForm = document.getElementById('post-form');
    const postIdInput = document.getElementById('post-id');
    const postTitleInput = document.getElementById('post-title');
    const postContentInput = document.getElementById('post-content');
    const adminPostsList = document.getElementById('admin-posts-list');
    const apiBase = '/.netlify/functions/server';

    const fetchPosts = async () => {
        const response = await fetch(`${apiBase}/posts`);
        const posts = await response.json();
        adminPostsList.innerHTML = '';
        posts.forEach(post => {
            const postElement = document.createElement('div');
            postElement.innerHTML = `
                <p><strong>${post.title}</strong></p>
                <button onclick="editPost(${post.id})">Edit</button>
                <button onclick="deletePost(${post.id})">Delete</button>
                <hr>
            `;
            adminPostsList.appendChild(postElement);
        });
    };

    postForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const id = postIdInput.value;
        const body = {
            title: postTitleInput.value,
            content: postContentInput.value,
            date: new Date().toISOString().split('T')[0]
        };
        const url = id ? `${apiBase}/posts/${id}` : `${apiBase}/posts`;
        const method = id ? 'PUT' : 'POST';

        await fetch(url, {
            method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body)
        });

        postForm.reset();
        fetchPosts();
    });

    window.editPost = async (id) => {
        const response = await fetch(`${apiBase}/posts/${id}`);
        const post = await response.json();
        postIdInput.value = post.id;
        postTitleInput.value = post.title;
        postContentInput.value = post.content;
        window.scrollTo(0, 0);
    };

    window.deletePost = async (id) => {
        if (confirm('Are you sure you want to delete this post?')) {
            await fetch(`${apiBase}/posts/${id}`, { method: 'DELETE' });
            fetchPosts();
        }
    };

    fetchPosts();
});
