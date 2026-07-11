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

// const form = document.getElementById('multiStepForm');
// const steps = form.querySelectorAll('.form-step');
// const progressBar = form.querySelector('.progress-bar');
// const progressText = form.querySelector('.progress-text');
// const totalSteps = steps.length;

// let currentStep = 0;

// function updateProgress() {
//   const percent = ((currentStep + 1) / totalSteps) * 100;
//   progressBar.style.width = percent + '%';
//   progressText.textContent = `Step ${currentStep + 1} of ${totalSteps}`;
// }

// function showStep(index) {
//   steps.forEach((step, i) => {
//     step.classList.toggle('active', i === index);
//   });
//   updateProgress();
// }

// form.querySelectorAll('.next-btn').forEach(btn => {
//   btn.addEventListener('click', () => {
//     if (currentStep < totalSteps - 1) {
//       currentStep++;
//       showStep(currentStep);
//     }
//   });
// });

// form.querySelectorAll('.prev-btn').forEach(btn => {
//   btn.addEventListener('click', () => {
//     if (currentStep > 0) {
//       currentStep--;
//       showStep(currentStep);
//     }
//   });
// });

// showStep(currentStep);

// form.addEventListener('submit', e => {
//   e.preventDefault();
//   alert('Form submitted!');
// });

const form = document.getElementById('progressForm');
const steps = form.querySelectorAll('.form-step');
const progressBar = form.querySelector('.progress-bar');
const currentStepSpan = document.getElementById('currentStep');
const totalStepsSpan = document.getElementById('totalSteps');
const percentageSpan = document.getElementById('percentage');

const totalSteps = steps.length;
let currentStep = 0;

totalStepsSpan.textContent = totalSteps;

function updateProgress() {
  const percent = Math.round(((currentStep + 1) / totalSteps) * 100);
  progressBar.style.width = percent + '%';
  currentStepSpan.textContent = currentStep + 1;
  percentageSpan.textContent = percent + '%';

  // Update ARIA attribute
  form.querySelector('.progress-container').setAttribute('aria-valuenow', percent);
}

function showStep(index) {
  steps.forEach((step, i) => {
    step.classList.toggle('active', i === index);
  });
  updateProgress();
}

form.querySelectorAll('.next-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    if (currentStep < totalSteps - 1) {
      currentStep++;
      showStep(currentStep);
    }
  });
});

form.querySelectorAll('.prev-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    if (currentStep > 0) {
      currentStep--;
      showStep(currentStep);
    }
  });
});

form.addEventListener('submit', e => {
  e.preventDefault();
  alert('Form submitted! Thanks!');
});

showStep(currentStep);

const btn = document.getElementById('show-details-btn');
const content = document.getElementById('extra-content');

btn.addEventListener('click', () => {
  const isHidden = content.classList.toggle('hidden');
  btn.setAttribute('aria-expanded', !isHidden);
  if (!isHidden) {
    content.focus();
  }
});

document.querySelectorAll('.details-btn').forEach(button => {
  button.addEventListener('click', () => {
    const product = button.closest('.product');
    const details = product.querySelector('.product-details');
    const isHidden = details.classList.toggle('hidden');
    product.setAttribute('aria-expanded', !isHidden);
    if (!isHidden) {
      details.focus();
      button.textContent = 'Hide details';
    } else {
      button.textContent = 'More details';
    }
  });
});

const toggleBtn = document.querySelector('.info-toggle');
const infoPanel = document.getElementById('product-info');

toggleBtn.addEventListener('click', () => {
  const isHidden = infoPanel.classList.toggle('hidden');
  toggleBtn.setAttribute('aria-expanded', !isHidden);
  toggleBtn.textContent = isHidden ? 'More Info' : 'Hide Info';

  if (!isHidden) {
    infoPanel.focus();
  }
});