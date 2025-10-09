// current year in footer
const theTime = new Date();
document.querySelector('#year').textContent = theTime.getFullYear();

const navElement = document.querySelector('#theNav');
const btnElement = document.querySelector('#theButton');

btnElement.addEventListener('click', () => {
    btnElement.classList.toggle('open');
    navElement.classList.toggle('open');
});

// JSON Reviews - render into #review
import { reviews } from '../data/review.js';

const reviewsContainer = document.querySelector('#review');
if (!reviewsContainer) {
    console.warn('No #review container found in the DOM');
} else if (Array.isArray(reviews)) {
    reviews.forEach((r) => {
        const section = document.createElement('section');
        section.className = 'review-card';

        const name = document.createElement('h3');
        name.textContent = r.name || 'Anonymous';

        const rating = document.createElement('div');
        rating.className = 'rating';
        const starCount = Number.isFinite(Number(r.rating)) ? Number(r.rating) : (Number.isFinite(Number(r.stars)) ? Number(r.stars) : 0);
        for (let i = 0; i < starCount; i++) {
            const s = document.createElement('img');
            s.src = './images/star.svg';
            s.alt = 'star';
            s.className = 'star';
            rating.appendChild(s);
        }

        const text = document.createElement('p');
        text.textContent = r.text || '';

        section.appendChild(name);
        section.appendChild(rating);
        section.appendChild(text);

        reviewsContainer.appendChild(section);
    });
} else {
    console.warn('reviews is not an array');
}
