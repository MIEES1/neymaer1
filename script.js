const messages = [
    "🎂 亲爱的，祝你20岁生日快乐！",
    "🌹 在这个特别的日子里，我想告诉你...",
    "✨ 遇见你是我生命中最美的意外",
    "💫 你的笑容让我的世界闪闪发光",
    "🌟 愿你的20岁充满无限可能",
    "❤️ 希望我能成为让你幸福的理由",
    "🎉 生日快乐，我心中最特别的女孩！"
];

const blessingMessages = [
    "🎂 20岁生日快乐！", "✨ 愿你永远闪闪发光", "💖 你是最特别的女孩", "🌟 梦想成真",
    "🎉 天天开心", "🌹 越来越美丽", "💫 心想事成", "❤️ 爱你永远", "🎁 惊喜不断",
    "💝 幸福满满", "🌈 生活多彩", "🔥 热情无限", "🍀 好运连连", "💕 甜甜蜜蜜",
    "🚀 前程似锦", "🌸 如花般绽放", "🎈 快乐每一天", "💍 遇见美好", "🦄 独一无二", "🎵 生活如歌"
];

let currentMessageIndex = 0;
let charIndex = 0;
let isDeleting = false;
let isWaiting = false;
let heartCount = 0;

function init() {
    detectDevice();
    startTypingEffect();
    startHeartAnimation();
    startBlessingPopups();
}

function detectDevice() {
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
    if (isMobile) {
        setTimeout(() => {
            alert('📱 生日快乐！请用手机横屏观看，效果更佳！\n\n旋转手机可以看到不同的惊喜效果哦～');
        }, 2000);
    }
}

function startTypingEffect() {
    const messageElement = document.getElementById('typedMessage');
    function type() {
        const currentMessage = messages[currentMessageIndex];
        if (!isDeleting && !isWaiting) {
            if (charIndex < currentMessage.length) {
                messageElement.textContent = currentMessage.substring(0, charIndex + 1);
                charIndex++;
                setTimeout(type, 100);
            } else {
                isWaiting = true;
                setTimeout(() => {
                    isWaiting = false;
                    isDeleting = true;
                    setTimeout(type, 500);
                }, 2000);
            }
        } else if (isDeleting) {
            if (charIndex > 0) {
                messageElement.textContent = currentMessage.substring(0, charIndex - 1);
                charIndex--;
                setTimeout(type, 50);
            } else {
                isDeleting = false;
                currentMessageIndex = (currentMessageIndex + 1) % messages.length;
                setTimeout(type, 500);
            }
        }
    }
    type();
}

function startHeartAnimation() {
    setInterval(createHeart, 300);
}

function createHeart() {
    const heartsContainer = document.getElementById('fallingHearts');
    const heart = document.createElement('div');
    const hearts = ['❤️', '💖', '💗', '💓', '💞', '💕'];
    const randomHeart = hearts[Math.floor(Math.random() * hearts.length)];
    heart.innerHTML = randomHeart;
    heart.classList.add('heart');
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
    const duration = Math.random() * 3 + 2;
    heart.style.animationDuration = duration + 's';
    const colors = ['#ff6b9d', '#9d4edd', '#ffd700', '#00b4d8'];
    heart.style.color = colors[Math.floor(Math.random() * colors.length)];
    heartsContainer.appendChild(heart);
    heartCount++;
    document.getElementById('loveCounter').textContent = heartCount;
    setTimeout(() => {
        if (heart.parentNode) heart.remove();
    }, duration * 1000);
}

function createBlessingPopup() {
    const container = document.getElementById('blessingPopups');
    const popup = document.createElement('div');
    popup.className = 'blessing-popup';
    const randomMessage = blessingMessages[Math.floor(Math.random() * blessingMessages.length)];
    popup.textContent = randomMessage;
    const colorClass = `popup-color-${Math.floor(Math.random() * 8) + 1}`;
    popup.classList.add(colorClass);
    const left = Math.random() * (window.innerWidth - 200) + 100;
    popup.style.left = `${left}px`;
    const delay = Math.random() * 2;
    popup.style.animationDelay = `${delay}s`;
    const duration = 3 + Math.random() * 2;
    popup.style.animationDuration = `${duration}s`;
    container.appendChild(popup);
    setTimeout(() => {
        if (popup.parentNode) popup.remove();
    }, (duration + delay) * 1000);
}

function startBlessingPopups() {
    if (window.innerWidth <= 768) {
        for (let i = 0; i < 5; i++) {
            setTimeout(() => createBlessingPopup(), i * 500);
        }
        const popupInterval = setInterval(() => {
            if (document.hidden) {
                clearInterval(popupInterval);
                return;
            }
            createBlessingPopup();
        }, 800);
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) clearInterval(popupInterval);
        });
    }
}

function openLoveLetter() {
    const modal = document.getElementById('loveLetterModal');
    const letterContent = document.getElementById('letterContent');
    
    // 🎯 重要：在这里修改情书内容！
    const loveLetter = `
        <p>亲爱的：</p>
        
        <p>今天是你20岁的生日，我想用这个特别的方式为你庆祝。</p>
        
        <p>从认识你的那一刻起，我的生活就充满了色彩。你的笑容像阳光一样温暖，你的善良让我感动。</p>
        
        <p>20岁，是一个崭新的开始。愿你的每一天都：</p>
        <ul>
            <li>充满欢笑和快乐</li>
            <li>实现所有的梦想</li>
            <li>被爱和温暖包围</li>
            <li>勇敢追求自己想要的生活</li>
        </ul>
        
        <p>我会一直在这里，支持你，陪伴你，珍惜你。</p>
        
        <p style="text-align: right; margin-top: 2rem;">
            永远爱你的<br>
            [阿布都热依木]
        </p>
    `;
    
    letterContent.innerHTML = loveLetter;
    modal.classList.remove('hidden');
    createHeartsBurst();
}

function closeLoveLetter() {
    document.getElementById('loveLetterModal').classList.add('hidden');
}

function showMemoryAlbum() {
    alert('📸 这里可以展示你们的合照！\n\n你可以在代码中添加真实的照片哦～');
    createHeartsBurst();
}

function makeWish() {
    const wishes = [
        "🎂 愿你的20岁比蜜还甜！", "🌟 希望所有的星星都为你闪耀！", "💫 愿每一天都有新的惊喜！",
        "🌹 希望健康快乐永远陪伴你！", "✨ 愿我们的故事越来越精彩！"
    ];
    const randomWish = wishes[Math.floor(Math.random() * wishes.length)];
    alert(`🕯️ 吹灭蜡烛，许个愿吧！\n\n${randomWish}`);
    createHeartsBurst();
}

function createHeartsBurst() {
    for (let i = 0; i < 10; i++) {
        setTimeout(() => createHeart(), i * 100);
    }
}

document.addEventListener('DOMContentLoaded', function() {
    init();
});
