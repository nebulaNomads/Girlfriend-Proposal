// FULL SCREEN INTERACTIVE STORY LOGIC
const storyScreen = document.getElementById('storyScreen');
const mainContainer = document.getElementById('mainContainer');
const storyMessage = document.getElementById('storyMessage');
const nextBtn = document.getElementById('nextBtn');
const dots = [document.getElementById('dot1'), document.getElementById('dot2'), document.getElementById('dot3'), document.getElementById('dot4')];

const storyMessages = [
    { text: "I know I messed up...", icon: "💔" },
    { text: "I didn't ask you out last Valentine's Day.", icon: "💔" },
    { text: "I've been thinking about you every day since.", icon: "💗" },
    { text: "So now... I need to ask you something important.", icon: "💖" }
];

let currentStep = 0;

function updateStory(step) {
    storyMessage.style.opacity = '0';
    storyMessage.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
        storyMessage.textContent = storyMessages[step].text;
        document.querySelector('.story-icon').textContent = storyMessages[step].icon;
        storyMessage.style.opacity = '1';
        storyMessage.style.transform = 'translateY(0)';
    }, 150);
    
    dots.forEach((dot, index) => {
        if(index <= step) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });
    
    if(step === storyMessages.length - 1) {
        nextBtn.innerHTML = 'Let\'s Go →';
    } else {
        nextBtn.innerHTML = 'Next →';
    }
}

nextBtn.addEventListener('click', function() {
    if(currentStep < storyMessages.length - 1) {
        currentStep++;
        updateStory(currentStep);
        
        nextBtn.style.transform = 'scale(0.95)';
        setTimeout(() => {
            nextBtn.style.transform = 'scale(1)';
        }, 100);
        
    } else {
        storyScreen.style.animation = 'fadeOut 0.5s ease forwards';
        setTimeout(() => {
            storyScreen.style.display = 'none';
            mainContainer.style.display = 'block';
            mainContainer.style.animation = 'fadeIn 0.6s ease';
        }, 500);
    }
});

const fadeOutStyle = document.createElement('style');
fadeOutStyle.textContent = `
    @keyframes fadeOut {
        from { opacity: 1; }
        to { opacity: 0; visibility: hidden; }
    }
`;
document.head.appendChild(fadeOutStyle);

// Floating hearts during story
function addStoryFloatingHearts() {
    setInterval(() => {
        if(storyScreen.style.display !== 'none') {
            const heart = document.createElement('div');
            heart.innerHTML = '❤️';
            heart.style.position = 'fixed';
            heart.style.left = Math.random() * 100 + '%';
            heart.style.bottom = '-20px';
            heart.style.fontSize = Math.random() * 25 + 15 + 'px';
            heart.style.opacity = Math.random() * 0.5 + 0.2;
            heart.style.pointerEvents = 'none';
            heart.style.zIndex = '9999';
            heart.style.animation = `floatUpStory ${Math.random() * 4 + 3}s linear forwards`;
            document.body.appendChild(heart);
            setTimeout(() => heart.remove(), 6000);
        }
    }, 800);
}

const floatStoryStyle = document.createElement('style');
floatStoryStyle.textContent = `
    @keyframes floatUpStory {
        0% { transform: translateY(0) rotate(0deg); opacity: 0.6; }
        100% { transform: translateY(-100vh) rotate(360deg); opacity: 0; }
    }
`;
document.head.appendChild(floatStoryStyle);

addStoryFloatingHearts();

// HEART TAP COUNTER
let tapCount = 0;
const tapHeart = document.getElementById('tapHeart');
const tapCountDisplay = document.getElementById('tapCount');

if(tapHeart) {
    tapHeart.addEventListener('click', function() {
        tapCount++;
        
        if(tapCount === 1) {
            tapCountDisplay.innerHTML = 'You tapped my heart 1 time';
        } else if(tapCount <= 5) {
            tapCountDisplay.innerHTML = `You tapped my heart ${tapCount} times`;
        } else if(tapCount <= 10) {
            tapCountDisplay.innerHTML = `${tapCount} taps - you really love me`;
        } else {
            tapCountDisplay.innerHTML = `${tapCount} taps - okay I get it, you love me`;
            tapHeart.style.animation = 'pulse 0.3s ease';
            setTimeout(() => {
                tapHeart.style.animation = '';
            }, 300);
        }
        
        tapHeart.style.transform = 'scale(0.9)';
        setTimeout(() => {
            tapHeart.style.transform = 'scale(1)';
        }, 100);
    });
}

// PASSWORD UNLOCK - EXPANDED KEYWORDS
const magicInput = document.getElementById('magicInput');
const yesBtn = document.getElementById('yesBtn');
const passwordLabel = document.getElementById('passwordLabel');

if(yesBtn) {
    yesBtn.disabled = true;
}

if(magicInput) {
    magicInput.addEventListener('input', function() {
        const value = magicInput.value.toLowerCase().trim();
        
        const magicWords = [
            'love', 'loves', 'lovely', 'loving', 'loved',
            'i love you', 'ily', 'iloveyou', 'love you',
            'jesse', 'jesi', 'jesy', 'jess', 'j',
            'baby', 'babe', 'babes', 'sweetheart', 'sweetie', 'honey',
            'darling', 'dear', 'cutie', 'beautiful', 'gorgeous',
            'yes', 'yeah', 'yep', 'yup', 'yea', 'yas', 'yess',
            'heart', 'soul', 'forever', 'always', 'together',
            'miss you', 'want you', 'need you', 'thinking of you',
            'girlfriend', 'mine', 'yours', 'boo', 'bae',
            'true', 'sure', 'definitely', 'absolutely', 'totally',
            'of course', 'duh', 'obviously',
            '❤️', '❤', '<3', ':heart:',
            'maybe', 'perhaps', 'you know it', 'you already know'
        ];
        
        let isUnlocked = false;
        for(let word of magicWords) {
            if(value.includes(word)) {
                isUnlocked = true;
                break;
            }
        }
        
        if(value.length > 8 && !isUnlocked) {
            isUnlocked = true;
        }
        
        if(isUnlocked) {
            yesBtn.disabled = false;
            yesBtn.style.opacity = '1';
            yesBtn.style.cursor = 'pointer';
            magicInput.style.borderColor = '#28a745';
            passwordLabel.innerHTML = 'Correct! You unlocked the YES button.';
            passwordLabel.style.color = '#28a745';
            magicInput.style.backgroundColor = '#e8f5e9';
        } else {
            yesBtn.disabled = true;
            yesBtn.style.opacity = '0.5';
            yesBtn.style.cursor = 'not-allowed';
            magicInput.style.borderColor = '#ffb3c6';
            magicInput.style.backgroundColor = 'white';
            passwordLabel.innerHTML = 'Type something sweet to unlock YES';
            passwordLabel.style.color = '#ff6699';
        }
    });
}

// YES BUTTON with confetti and memes
const happyMemes = [
    "https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExb2EwczNvOTVjMXY5eDVvaHVlMDZ6cnJsb3M1b2h0ZzhsNWFpMzZnbSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/3rgXBxX4myufzT6N2w/giphy.gif",
];

let memeIndex = 0;
const joyMeme = document.getElementById('joyMeme');
const memeContainer = document.getElementById('memeContainer');

function createConfetti() {
    for(let i = 0; i < 150; i++) {
        const confetti = document.createElement('div');
        confetti.innerHTML = ['❤️','💖','💗','🎉','💕'][Math.floor(Math.random()*5)];
        confetti.style.position = 'fixed';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.top = '-20px';
        confetti.style.fontSize = Math.random() * 20 + 15 + 'px';
        confetti.style.opacity = Math.random() * 0.8 + 0.2;
        confetti.style.pointerEvents = 'none';
        confetti.style.zIndex = '9999';
        confetti.style.animation = `fall ${Math.random() * 3 + 2}s linear forwards`;
        document.body.appendChild(confetti);
        setTimeout(() => confetti.remove(), 4000);
    }
}

const confettiStyle = document.createElement('style');
confettiStyle.textContent = `
    @keyframes fall {
        0% { transform: translateY(0) rotate(0deg); opacity: 1; }
        100% { transform: translateY(100vh) rotate(360deg); opacity: 0; }
    }
`;
document.head.appendChild(confettiStyle);

function showNextMeme() {
    if(memeIndex >= happyMemes.length) {
        return;
    }
    
    const memeImg = document.createElement('img');
    memeImg.src = happyMemes[memeIndex];
    memeImg.alt = "Happy Meme";
    memeImg.style.width = "100%";
    memeImg.style.borderRadius = "1rem";
    
    joyMeme.innerHTML = '';
    joyMeme.appendChild(memeImg);
    
    memeIndex++;
    
    if(memeIndex < happyMemes.length) {
        setTimeout(showNextMeme, 1800);
    }
}

if(yesBtn) {
    yesBtn.addEventListener('click', function() {
        if(yesBtn.disabled) return;
        
        yesBtn.style.transform = 'scale(1.3)';
        setTimeout(() => {
            yesBtn.style.transform = 'scale(1)';
        }, 200);
        
        createConfetti();
        
        memeIndex = 0;
        mainContainer.style.display = 'none';
        memeContainer.style.display = 'flex';
        showNextMeme();
    });
}

// ========== NO BUTTON - STAYS INSIDE THE CARD ==========
const noBtn = document.getElementById('noBtn');
const card = document.getElementById('mainCard');
let moveCount = 0;

function moveNoButton(mouseX, mouseY) {
    if (!card) return;
    
    // Get card boundaries
    const cardRect = card.getBoundingClientRect();
    const btnWidth = noBtn.offsetWidth;
    const btnHeight = noBtn.offsetHeight;
    
    // Calculate boundaries INSIDE the card (with padding)
    const padding = 15;
    const minX = cardRect.left + padding;
    const maxX = cardRect.right - btnWidth - padding;
    const minY = cardRect.top + padding;
    const maxY = cardRect.bottom - btnHeight - padding;
    
    let newX, newY;
    
    if (mouseX !== undefined && mouseY !== undefined) {
        // Move to a position away from cursor but within card
        const directions = [
            { x: -70, y: 0 },   // left
            { x: 70, y: 0 },    // right
            { x: 0, y: -70 },   // up
            { x: 0, y: 70 },    // down
            { x: -50, y: -50 }, // up-left
            { x: 50, y: -50 },  // up-right
            { x: -50, y: 50 },  // down-left
            { x: 50, y: 50 }    // down-right
        ];
        
        const dir = directions[Math.floor(Math.random() * directions.length)];
        
        newX = mouseX + dir.x - (btnWidth / 2);
        newY = mouseY + dir.y - (btnHeight / 2);
        
        // Clamp to card boundaries
        newX = Math.min(maxX, Math.max(minX, newX));
        newY = Math.min(maxY, Math.max(minY, newY));
    } else {
        // Random position within card
        newX = Math.random() * (maxX - minX) + minX;
        newY = Math.random() * (maxY - minY) + minY;
    }
    
    // Apply position (relative to viewport)
    noBtn.style.position = 'fixed';
    noBtn.style.left = newX + 'px';
    noBtn.style.top = newY + 'px';
    noBtn.style.zIndex = '999';
    
    // Change text occasionally
    const noTexts = ["No", "Nope", "Can't catch me", "Never", "Ask again", "You wish"];
    moveCount++;
    if(moveCount % 2 === 0 && moveCount / 2 <= noTexts.length) {
        noBtn.textContent = noTexts[Math.floor(moveCount / 2) - 1];
    }
}

function getCursorPosition(e) {
    let clientX, clientY;
    
    if (e.touches) {
        clientX = e.touches[0].clientX;
        clientY = e.touches[0].clientY;
    } else {
        clientX = e.clientX;
        clientY = e.clientY;
    }
    
    return { x: clientX, y: clientY };
}

if(noBtn && card) {
    // Update boundaries on window resize
    window.addEventListener('resize', function() {
        if(noBtn.style.position === 'fixed') {
            const currentLeft = parseFloat(noBtn.style.left);
            const currentTop = parseFloat(noBtn.style.top);
            const cardRect = card.getBoundingClientRect();
            const btnWidth = noBtn.offsetWidth;
            const btnHeight = noBtn.offsetHeight;
            const padding = 15;
            
            const minX = cardRect.left + padding;
            const maxX = cardRect.right - btnWidth - padding;
            const minY = cardRect.top + padding;
            const maxY = cardRect.bottom - btnHeight - padding;
            
            let newLeft = Math.min(maxX, Math.max(minX, currentLeft));
            let newTop = Math.min(maxY, Math.max(minY, currentTop));
            
            noBtn.style.left = newLeft + 'px';
            noBtn.style.top = newTop + 'px';
        }
    });
    
    // Mouse hover (desktop)
    noBtn.addEventListener('mouseenter', function(e) {
        e.preventDefault();
        const cursor = getCursorPosition(e);
        moveNoButton(cursor.x, cursor.y);
    });
    
    // Touch move (mobile)
    noBtn.addEventListener('touchstart', function(e) {
        e.preventDefault();
        const cursor = getCursorPosition(e);
        moveNoButton(cursor.x, cursor.y);
    });
    
    // Click (just in case)
    noBtn.addEventListener('click', function(e) {
        e.preventDefault();
        const cursor = getCursorPosition(e);
        moveNoButton(cursor.x, cursor.y);
    });
}

// RESET BUTTON
const resetBtn = document.getElementById('resetBtn');

if(resetBtn) {
    resetBtn.addEventListener('click', function() {
        memeContainer.style.display = 'none';
        mainContainer.style.display = 'block';
        
        if(noBtn) {
            noBtn.style.position = 'relative';
            noBtn.style.left = 'auto';
            noBtn.style.top = 'auto';
            noBtn.textContent = 'No';
        }
        moveCount = 0;
        
        if(yesBtn) {
            yesBtn.style.transform = 'scale(1)';
        }
        
        tapCount = 0;
        if(tapCountDisplay) tapCountDisplay.innerHTML = 'Tap my heart';
        
        if(magicInput) magicInput.value = '';
        if(yesBtn) {
            yesBtn.disabled = true;
            yesBtn.style.opacity = '0.5';
        }
        if(magicInput) {
            magicInput.style.borderColor = '#ffb3c6';
            magicInput.style.backgroundColor = 'white';
        }
        if(passwordLabel) {
            passwordLabel.innerHTML = 'Type something sweet to unlock YES';
            passwordLabel.style.color = '#ff6699';
        }
    });
}

// FLOATING HEARTS BACKGROUND
window.addEventListener('load', function() {
    if(noBtn) noBtn.style.position = 'relative';
    
    setInterval(() => {
        if(mainContainer && mainContainer.style.display !== 'none') {
            const heart = document.createElement('div');
            heart.innerHTML = '❤️';
            heart.style.position = 'fixed';
            heart.style.left = Math.random() * 100 + '%';
            heart.style.bottom = '-20px';
            heart.style.fontSize = Math.random() * 20 + 15 + 'px';
            heart.style.opacity = Math.random() * 0.7 + 0.3;
            heart.style.pointerEvents = 'none';
            heart.style.zIndex = '999';
            heart.style.animation = `floatUp ${Math.random() * 3 + 3}s linear forwards`;
            document.body.appendChild(heart);
            setTimeout(() => heart.remove(), 6000);
        }
    }, 500);
});

const floatStyle = document.createElement('style');
floatStyle.textContent = `
    @keyframes floatUp {
        0% { transform: translateY(0) rotate(0deg); opacity: 0.7; }
        100% { transform: translateY(-100vh) rotate(360deg); opacity: 0; }
    }
`;
document.head.appendChild(floatStyle);