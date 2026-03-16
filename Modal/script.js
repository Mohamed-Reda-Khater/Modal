'use strict';

// Selecting elements
const showModalBtn = document.querySelectorAll('.show-modal');
const closeModalBtn = document.querySelector('.close-modal');
const modal = document.querySelector('.modal');
const overlay = document.querySelector('.overlay');

// Show Modal
const showModal = function () {
  modal.classList.remove('hidden');
  overlay.classList.remove('hidden');
};

// close Modal
const closeModal = function () {
  modal.classList.add('hidden');
  overlay.classList.add('hidden');
};

// Show Modal when click on show modal button
for (let i = 0; i < showModalBtn.length; i++)
  showModalBtn[i].addEventListener('click', showModal);

// Close Modal when click on close modal button
closeModalBtn.addEventListener('click', closeModal);

// Close Modal when click on overlay
overlay.addEventListener('click', closeModal);

// Close Modal when press Escape key
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
    closeModal();
  }
});
