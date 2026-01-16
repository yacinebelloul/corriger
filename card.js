function createCard(title, price, features) {
    const featuresList = features.map(feature => `<li>${feature}</li>`).join('');
    return `
        <div class="pricing">
            <h2 class="title">${title}</h2>
            <p class="price">${price}</p>
            <ul class="features">
                ${featuresList}
            </ul>
            <button class="btn">Start Trial</button>
        </div>
    `;
}

// Example usage:
// document.body.innerHTML += createCard('Basic Plan', '$9.99 /month', ['1 GB Storage', 'Basic Support', 'All Core Features']);