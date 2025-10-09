export const reviews = [
    {
        name: "Aceso Ashenburrow",
        stars: 5,
        text: "I LOVE the options they have here. It's nice because I've been looking for the perfect car to use for a project, and they had exactly what I needed."
    },
    {
        name: "Acacios Fairbristle",
        stars: 4,
        text: "Good selection of vehicles and competitive prices. I just wish they sold luxury planes too. It gets cold when you're so high up."
    },
    {
        name: "Galaxy Somnixious",
        stars: 4,
        text: "I was mostly here to window shop since I don't need a car. The place was clean and the staff was courteous. If I ever do buy a car, it will definitely be from here!"
    },
    {
        name: "Willis Marrazo",
        stars: 3,
        text: "I had an okay time. It was extremely loud, everything was covered in weeds, and the staff took a long time changing my oil. I wish I could give them a higher rating, the staff was very kind."
    },
    {
        name: "Lyr Ulrin",
        stars: 4,
        text: "Overal a positive experience. The prices were flexible, and I found a good wagon for my friend to buy."
    }
];
const cardsTarget = document.querySelector('#cards');

if (cardsTarget) {
  reviews.forEach((review) => {
    const section = document.createElement('section');
    section.classList.add('review-card');

    const name = document.createElement('h3');
    name.textContent = review.name;

    const rating = document.createElement('p');
    rating.classList.add('review-stars');
    rating.setAttribute('aria-label', `${review.stars} out of 5 stars`);
    rating.textContent = '★'.repeat(review.stars) + '☆'.repeat(5 - review.stars);

    const text = document.createElement('p');
    text.classList.add('review-text');
    text.textContent = review.text;

    section.append(name, rating, text);
    cardsTarget.append(section);
  });
}