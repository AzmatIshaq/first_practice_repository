const searchInput = document.querySelector('#tutorial-search');
const tutorialCards = document.querySelectorAll('.tutorial-card');

if (searchInput) {
  const normalize = (value) => value.toLowerCase().trim();

  searchInput.addEventListener('input', (event) => {
    const query = normalize(event.target.value);

    tutorialCards.forEach((card) => {
      const title = normalize(card.dataset.title || '');
      const topic = normalize(card.dataset.topic || '');
      const visible = !query || title.includes(query) || topic.includes(query);

      card.style.display = visible ? '' : 'none';
      card.setAttribute('aria-hidden', visible ? 'false' : 'true');
    });
  });
}
