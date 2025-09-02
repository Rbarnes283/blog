const form = document.getElementById("blogForm");
const postList = document.getElementById("postList");

// Load posts from localStorage
let posts = JSON.parse(localStorage.getItem("posts")) || [];

function renderPosts() {
  postList.innerHTML = "";
  posts.forEach((post, index) => {
    const postDiv = document.createElement("div");
    postDiv.className = "post";
    postDiv.innerHTML = `
      <h3>${post.title}</h3>
      <p>${post.content}</p>
    `;
    postList.prepend(postDiv); // newest first
  });
}

if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const title = document.getElementById("title").value.trim();
    const content = document.getElementById("content").value.trim();

    if (title && content) {
      const newPost = { title, content };
      posts.push(newPost);
      localStorage.setItem("posts", JSON.stringify(posts));
      renderPosts();
      form.reset();
    }
  });
}

// Render on load
renderPosts();
