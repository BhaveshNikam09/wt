const API_URL = '/api/posts';

// DOM Elements
const postsContainer = document.getElementById('posts-container');
const blogForm = document.getElementById('blog-form');
const postIdInput = document.getElementById('post-id');
const titleInput = document.getElementById('title');
const authorInput = document.getElementById('author');
const contentInput = document.getElementById('content');
const formTitle = document.getElementById('form-title');
const submitBtn = document.getElementById('submit-btn');
const cancelBtn = document.getElementById('cancel-btn');

// Initial Load
document.addEventListener('DOMContentLoaded', fetchPosts);

// Fetch all posts from the API
async function fetchPosts() {
    try {
        const response = await fetch(API_URL);
        const posts = await response.json();
        renderPosts(posts);
    } catch (error) {
        console.error('Error fetching posts:', error);
        postsContainer.innerHTML = '<div class="no-posts">Failed to load posts. Please try again later.</div>';
    }
}

// Render posts to the DOM
function renderPosts(posts) {
    if (posts.length === 0) {
        postsContainer.innerHTML = '<div class="no-posts">No posts found. Write your first post above!</div>';
        return;
    }

    postsContainer.innerHTML = '';
    
    // Reverse array to show newest first conceptually, though backend returns in creation order
    [...posts].reverse().forEach(post => {
        const date = new Date(post.createdAt).toLocaleDateString('en-US', {
            year: 'numeric', month: 'long', day: 'numeric',
            hour: '2-digit', minute: '2-digit'
        });

        const postElement = document.createElement('article');
        postElement.className = 'post-card';
        postElement.innerHTML = `
            <div class="post-header">
                <h3 class="post-title">${escapeHTML(post.title)}</h3>
                <div class="post-meta">By ${escapeHTML(post.author)} &bull; ${date}</div>
            </div>
            <div class="post-content">${escapeHTML(post.content)}</div>
            <div class="post-actions">
                <button class="edit-btn" onclick="editPost(${post.id})">Edit</button>
                <button class="delete-btn" onclick="deletePost(${post.id})">Delete</button>
            </div>
        `;
        postsContainer.appendChild(postElement);
    });
}

// Handle form submit (Create or Update)
blogForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const id = postIdInput.value;
    const postData = {
        title: titleInput.value.trim(),
        author: authorInput.value.trim() || 'Anonymous',
        content: contentInput.value.trim()
    };

    try {
        if (id) {
            // Update existing post
            await fetch(`${API_URL}/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(postData)
            });
        } else {
            // Create new post
            await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(postData)
            });
        }
        
        resetForm();
        fetchPosts();
    } catch (error) {
        console.error('Error saving post:', error);
        alert('Failed to save the post.');
    }
});

// Populate form for editing
async function editPost(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`);
        const post = await response.json();

        if (post) {
            postIdInput.value = post.id;
            titleInput.value = post.title;
            authorInput.value = post.author === 'Anonymous' ? '' : post.author;
            contentInput.value = post.content;

            formTitle.textContent = 'Edit Post';
            submitBtn.textContent = 'Update Post';
            cancelBtn.style.display = 'inline-block';
            
            // Scroll to form
            document.querySelector('.form-section').scrollIntoView({ behavior: 'smooth' });
        }
    } catch (error) {
        console.error('Error fetching post for edit:', error);
    }
}

// Cancel edit and reset form
cancelBtn.addEventListener('click', resetForm);

function resetForm() {
    blogForm.reset();
    postIdInput.value = '';
    formTitle.textContent = 'Write a New Post';
    submitBtn.textContent = 'Publish Post';
    cancelBtn.style.display = 'none';
}

// Delete a post
async function deletePost(id) {
    if (!confirm('Are you sure you want to delete this post?')) {
        return;
    }

    try {
        await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });
        fetchPosts();
        
        // If deleting the post currently being edited, reset the form
        if (postIdInput.value == id) {
            resetForm();
        }
    } catch (error) {
        console.error('Error deleting post:', error);
        alert('Failed to delete the post.');
    }
}

// Basic HTML escaping to prevent XSS in rendering
function escapeHTML(str) {
    const div = document.createElement('div');
    div.innerText = str;
    return div.innerHTML;
}
