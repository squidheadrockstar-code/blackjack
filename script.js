const DOMdealer = document.querySelector('.dealerhand');
const DOMplayer = document.querySelector('.playerhand');
const DOMresult = document.querySelector('.result');

function getValue(card, acevalue) {
    switch (card[0]) {
        case '2':
        case '3':
        case '4':
        case '5':
        case '6':
        case '7':
        case '8':
        case '9':
            return parseInt(card, 10)
        case '0':
        case 'J':
        case 'Q':
        case 'K':
            return 10
        case 'A':
            return acevalue
    }
}

function calculateScore(hand) {

    let score = 0

    hand.forEach(card => {
        score += getValue(card, 11)
    });

    if (score > 21) {
        score = 0
        hand.forEach(card => {
            score += getValue(card, 1)
        });
    }

    return score
}

function draw() {
    let index = Math.round(Math.random() * (deck.length - 1))
    let returnval = deck[index]
    deck.splice(index, 1)
    return returnval
}

const resetDeck = ['A♥', '2♥', '3♥', '4♥', '5♥', '6♥', '7♥', '8♥', '9♥', '0♥', 'J♥', 'Q♥', 'K♥', 'A♦', '2♦', '3♦', '4♦', '5♦', '6♦', '7♦', '8♦', '9♦', '0♦', 'J♦', 'Q♦', 'K♦','A♣', '2♣', '3♣', '4♣', '5♣', '6♣', '7♣', '8♣', '9♣', '0♣', 'J♣', 'Q♣', 'K♣','A♠', '2♠', '3♠', '4♠', '5♠', '6♠', '7♠', '8♠', '9♠', '0♠', 'J♠', 'Q♠', 'K♠']
let deck = resetDeck;

let playerhand = [];
let dealerhand = [];

let gameover = true;

function startGame() {
    deck = resetDeck
    dealerhand = [draw(), draw()];
    playerhand = [draw(), draw()];
    updateHands();
    gameover = false;
    DOMresult.innerHTML = '<p>Game In Progress...</p>'
}

function Hit() {
    if (!gameover) {
        playerhand.push(draw());
        if (calculateScore(playerhand) > 21) {
            gameOver()
        }
        updateHands();
    }
}

function Stand() {
    while (calculateScore(dealerhand) <= 16) {
        dealerhand.push(draw());
        updateHands()
    }
    gameOver()
}

function updateHands() {
    DOMdealer.innerHTML = turnHandstoCards(dealerhand)
    DOMplayer.innerHTML = turnHandstoCards(playerhand)
}

function turnHandstoCards(hand) {

    let returnval = ''

    hand.forEach(card => {
        returnval += '<div class="card"><p>' + card + '</p></div>';
    });

    return returnval;
}

function gameOver() {
    gameover = true
    DOMresult.innerHTML = '<p>Game Over!</p><p>'

    if (calculateScore(playerhand) > 21) {
        DOMresult.innerHTML += 'You Lose. You busted.'
    } else if (calculateScore(dealerhand) > 21) {
        DOMresult.innerHTML += 'You Win! Dealer busted.'
    } else if (calculateScore(dealerhand) < calculateScore(playerhand)) {
        DOMresult.innerHTML += 'You Win!'
    } else {
        DOMresult.innerHTML += 'You Lose.'
    }

    DOMresult.innerHTML += '</p><p>The Score was ' + calculateScore(playerhand) + ' / ' + calculateScore(dealerhand) + '</p>'
}