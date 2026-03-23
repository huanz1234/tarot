import tarotCards from '../data/tarot-cards.json';

export function drawCards(count = 3) {
    const shuffled = [...tarotCards].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
}

export function getCardById(id) {
    return tarotCards.find(card => card.id === id);
}

export function getAllCards() {
    return tarotCards;
}
