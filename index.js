// document.getElementById('theme-toggle').addEventListener('click', () => {
//   document.body.classList.toggle('dark');
// });

// // Simulate loading more content as the user scrolls
// window.addEventListener('scroll', () => {
//   if (window.innerHeight + window.scrollY >= document.body.offsetHeight) {
//     loadMorePosts();
//   }
// });

// function loadMorePosts() {
//   const container = document.querySelector('.infinite-scroll');
//   for (let i = 0; i < 3; i++) {
//     const post = document.createElement('div');
//     post.className = 'post';
//     post.textContent = `Post ${container.children.length + 1}`;
//     container.appendChild(post);
//   }
// }

// let currentPage = 1;
// const postsPerPage = 3;
// const totalPosts = 9; 
// const totalPages = Math.ceil(totalPosts / postsPerPage);
// const container = document.querySelector('.pagination');
// const prevButton = document.querySelector('.prev');
// const nextButton = document.querySelector('.next'); 

// function renderPosts() {
//   container.innerHTML = '';
//   const start = (currentPage - 1) * postsPerPage;
//   const end = start + postsPerPage;
//   for (let i = start; i < end && i < totalPosts; i++) {
//     const post = document.createElement('div');
//     post.className = 'post';
//     post.textContent = `Post ${i + 1}`;
//     container.appendChild(post);
//   }
//   prevButton.disabled = currentPage === 1;
//   nextButton.disabled = currentPage === totalPages;
// }

// prevButton.addEventListener('click', () => {
//   if (currentPage > 1) {
//     currentPage--;
//     renderPosts();
//   }
// });

// nextButton.addEventListener('click', () => {
//   if (currentPage < totalPages) {
//     currentPage++;
//     renderPosts();
//   }
// });

// renderPosts();

// const loadMoreButton = document.querySelector('.load-more');
// const container = document.querySelector('.infinite-scroll');   
// loadMoreButton.addEventListener('click', () => {
//   loadMorePosts();
// });

// const dialog = document.querySelector('dialog');
// const closeButton = dialog.querySelector('button:last-of-type');
// const openModalButton = document.getElementById('open-modal');

// closeButton.addEventListener('click', () => {
//   dialog.close();
// });

// openModalButton.addEventListener('click', () => {
//   dialog.showModal();
// });

// // Close the modal when clicking outside of it
// dialog.addEventListener('click', (event) => {
//   const rect = dialog.getBoundingClientRect();
//   const isInDialog = (
//     event.clientX >= rect.left &&
//     event.clientX <= rect.right &&
//     event.clientY >= rect.top &&
//     event.clientY <= rect.bottom
//   );
//   if (!isInDialog) {
//     dialog.close();
//   }
// }); 


// function loadMorePosts() {
//   for (let i = 0; i < 3; i++) {
//     const post = document.createElement('div');
//     post.className = 'post';
//     post.textContent = `Post ${container.children.length + 1}`;
//     container.appendChild(post);
//   }
// }

const dialog = document.querySelector('dialog');
const closeButton = dialog.querySelector('button:last-of-type');
const openModalButton = document.getElementById('open-modal');

closeButton.addEventListener('click', () => {
  dialog.close();
});

openModalButton.addEventListener('click', () => {
  dialog.showModal();
});

// Close the modal when clicking outside of it
dialog.addEventListener('click', (event) => {
  const rect = dialog.getBoundingClientRect();
  const isInDialog = (
    event.clientX >= rect.left &&
    event.clientX <= rect.right &&
    event.clientY >= rect.top &&
    event.clientY <= rect.bottom
  );
  if (!isInDialog) {
    dialog.close();
  }
}); 
