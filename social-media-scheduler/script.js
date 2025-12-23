
const postForm = document.getElementById("postForm");
const postsList = document.getElementById("postsList");
const emptyMessage = document.getElementById("emptyMessage");
const platformButtons = document.querySelectorAll(".platform-btn");
const imageInput = document.getElementById("imageUpload");
const imagePreview = document.getElementById("imagePreview");

let selectedPlatforms = [];
let scheduledPosts = [];
let imageData = null;

const savedPosts = localStorage.getItem("scheduledPosts");

if (savedPosts) {
  scheduledPosts = JSON.parse(savedPosts);
  renderPosts();
}

platformButtons.forEach(button => {
    button.addEventListener("click", () => {
      const platform = button.dataset.platform;
  
      if (selectedPlatforms.includes(platform)) {
        selectedPlatforms = selectedPlatforms.filter(p => p !== platform);
        button.classList.remove("active");
      } else {
        selectedPlatforms.push(platform);
        button.classList.add("active");
      }
    });
  });

  // Image upload + preview logic for the useer interface
imageInput.addEventListener("change", function () {
    const file = imageInput.files[0];
  
    if (!file) {
      imageData = null;
      imagePreview.style.display = "none";
      return;
    }
  
    const reader = new FileReader();
  
    reader.onload = function () {
      imageData = reader.result;
      imagePreview.src = imageData;
      imagePreview.style.display = "block";
    };
  
    reader.readAsDataURL(file);
  });
  

  postForm.addEventListener("submit", function (e) {
    e.preventDefault();
  
    const title = document.getElementById("title").value.trim();
    const content = document.getElementById("content").value.trim();
    const date = document.getElementById("scheduleDate").value;
    const time = document.getElementById("scheduleTime").value;

    if (
        title === "" ||
        content === "" ||
        selectedPlatforms.length === 0 ||
        date === "" ||
        time === ""
      ) {
        alert("Please fill all fields and select at least one platform.");
        return;
      }
      const post = {
        id: Date.now(),              // unique id for each secheduled post acc to timestamp
        title,
        content,
        platforms: [...selectedPlatforms],
        date,
        time,
        image: imageData
      };
    
      scheduledPosts.push(post);
      localStorage.setItem("scheduledPosts", JSON.stringify(scheduledPosts))

      // Reset form fields
    postForm.reset();
      // Reset platforms
    selectedPlatforms = [];
    platformButtons.forEach(btn => btn.classList.remove("active"));
// Reset image
    imageData = null;

    renderPosts();
    });

    function deletePost(id) {
        scheduledPosts = scheduledPosts.filter(post => post.id !== id);
        localStorage.setItem("scheduledPosts", JSON.stringify(scheduledPosts));
        renderPosts();
      }      
         console.log("ALL POSTS:", scheduledPosts);

    function renderPosts() {
        postsList.innerHTML = "";
      
        if (scheduledPosts.length === 0) {
          postsList.innerHTML = `<p id="emptyMessage">No posts scheduled. Create your first post!</p>`;
          return;
        }
      
        scheduledPosts.forEach(post => {
          const postDiv = document.createElement("div");
          postDiv.classList.add("post-card");
      
          postDiv.innerHTML = `
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <h3>${post.title}</h3>
            <button onclick="deletePost(${post.id})" style="border:none; background:none; cursor:pointer;">
              🗑️
            </button>
          </div>
        
          <p>${post.content}</p>
          <p><strong>Platforms:</strong> ${post.platforms.join(", ")}</p>
          <p><strong>Scheduled:</strong> ${post.date} at ${post.time}</p>
        `;
        
          postsList.appendChild(postDiv);
        });
      }
      