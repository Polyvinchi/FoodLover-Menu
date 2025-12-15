
const allButtons = document.querySelectorAll('.filter-btn');
const allCards = document.querySelectorAll('.food-card');

allButtons.forEach((btn) => {
    btn.addEventListener('click', (e) => {
        
        allButtons.forEach(b => b.classList.remove('active'));
        e.currentTarget.classList.add('active');

        const categoryId = e.currentTarget.dataset.id;

        allCards.forEach((card) => {
            if (categoryId === 'all' || card.dataset.category === categoryId) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    });
});