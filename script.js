/**
 * 네가 들려주는 이야기 - script.js
 * 100% 클라이언트 사이드 로직
 */

// --- 데이터: 문체별 문장 조각 ---
const storyData = {
    classic: {
        title: "📜 과거에서 온 이야기",
        intro: [
            "먼 옛날, {background}이라 불리는 곳에 한 줄기 바람이 불어왔소.",
            "전해 내려오는 이야기에 따르면, {background}에는 기이한 기운이 서려 있었다고 하오.",
            "해 저문 {background}의 끝자락에서 이야기는 시작되었소.",
            "구름도 쉬어가는 {background}에 발을 들인 이가 있었으니.",
            "세월의 흐름조차 잊게 만드는 {background}의 풍경 속으로 들어가 보겠소.",
            "어느 깊은 밤, {background}의 정적을 깨는 발소리가 들려왔소.",
            "하늘과 땅이 맞닿은 {background}에서 기적이 일어났다는 소문이 돌았소.",
            "단풍이 붉게 물든 {background}은 누군가의 그리움을 품고 있었소.",
            "눈보라가 몰아치는 {background}의 한복판에서 운명은 시작되었소.",
            "천 년의 잠에서 깨어난 {background}은 다시금 빛을 내기 시작했소."
        ],
        body: [
            "{protagonist}은(는) 깊은 생각에 잠겨 길을 걷고 있었소.",
            "그곳에서 {protagonist}은(는) 잊고 있던 소중한 약속을 떠올렸다오.",
            "바람결에 실려 온 향기가 {protagonist}의 코끝을 스쳤소.",
            "{protagonist}의 눈앞에 펼쳐진 광경은 실로 장관이었소.",
            "누구도 가보지 못한 길을 {protagonist}은(는) 묵묵히 나아갔소.",
            "{protagonist}의 가슴 속에는 뜨거운 열망이 불타오르고 있었소.",
            "잠시 멈춰 선 {protagonist}은(는) 하늘을 우러러 한 점 부끄럼 없기를 바랐소.",
            "우연히 만난 노인은 {protagonist}에게 수수께끼 같은 말을 건넸소.",
            "{protagonist}의 손에 쥐어진 낡은 지도가 빛을 내기 시작했소.",
            "어둠 속에서도 {protagonist}의 의지는 꺾이지 않았소."
        ],
        emotion: [
            "그 순간, {protagonist}의 눈가에는 이슬 같은 눈물이 맺혔소.",
            "가슴 한구석이 아려오는 것을 {protagonist}은(는) 느낄 수 있었소.",
            "말로 다 할 수 없는 환희가 {protagonist}의 온몸을 감쌌소.",
            "{protagonist}은(는) 비로소 진정한 평온을 찾은 듯 미소 지었소.",
            "두려움조차 잊게 만드는 용기가 {protagonist}을(를) 깨웠소.",
            "그리움은 파도처럼 밀려와 {protagonist}의 마음을 적셨소.",
            "{protagonist}의 심장은 북소리처럼 크게 요동쳤소.",
            "세상의 모든 소음이 사라지고 {protagonist}의 숨소리만 남았소.",
            "따스한 온기가 {protagonist}의 언 마음을 녹여주었소.",
            "끝을 알 수 없는 고독 속에서 {protagonist}은(는) 자신을 발견했소."
        ],
        conclusion: [
            "그렇게 {protagonist}의 이야기는 전설이 되어 오래도록 기억되었소.",
            "결국 {background}에는 다시금 평화로운 봄이 찾아왔다오.",
            "이후로 {protagonist}을(를) 본 사람은 아무도 없었다고 전해지오.",
            "그날의 기억은 {background}의 흙 속에 깊이 새겨졌소.",
            "이야기는 여기서 멈추지만, {protagonist}의 여정은 계속될 것이오.",
            "하늘의 별이 된 {protagonist}은(는) 오늘도 우리를 내려다보고 있소.",
            "모든 것은 꿈이었을까, {protagonist}의 손에는 꽃잎 하나가 남았소.",
            "세월이 흘러도 {background}의 전설은 퇴색되지 않았소.",
            "마침내 {protagonist}은(는) 자신이 원하던 답을 얻었소.",
            "그렇게 하나의 이야기가 완성되어 바람을 타고 멀리 퍼져나갔소."
        ]
    },
    modern: {
        title: "📖 현대 속 이야기",
        intro: [
            "도시의 소음이 잦아든 {background}, 그곳엔 정적이 흐르고 있었다.",
            "창밖으로 비가 내리는 {background}에서 나는 누군가를 기다렸다.",
            "익숙한 풍경이 낯설게 느껴지는 {background}의 오후였다.",
            "커피 향기가 가득한 {background}은 평소보다 조금 더 차분했다.",
            "스마트폰 알람 소리에 깬 {background}의 아침은 유독 눈부셨다.",
            "사람들로 북적이는 {background} 속에서 나는 혼자였다.",
            "차가운 공기가 코끝을 스치는 {background}의 계절이 돌아왔다.",
            "네온사인이 명멸하는 {background}의 밤거리는 화려하고도 쓸쓸했다.",
            "오래된 레코드판이 돌아가는 {background}은 시간이 멈춘 듯했다.",
            "지하철 창밖으로 스쳐 지나가는 {background}은 무채색이었다."
        ],
        body: [
            "{protagonist}은(는) 무심코 주머니 속의 열쇠를 만지작거렸다.",
            "문득 떠오른 기억 때문에 {protagonist}은(는) 발길을 멈췄다.",
            "{protagonist}의 시선은 먼 곳을 향해 고정되어 있었다.",
            "아무도 없는 길을 걸으며 {protagonist}은(는) 노래를 흥얼거렸다.",
            "{protagonist}의 손목시계는 오후 3시를 가리키고 있었다.",
            "노트북 화면을 바라보던 {protagonist}은(는) 깊은 한숨을 내뱉었다.",
            "{protagonist}은(는) 편의점에서 산 캔커피를 한 모금 마셨다.",
            "길가에 핀 이름 모를 꽃을 보며 {protagonist}은(는) 미소 지었다.",
            "{protagonist}의 가방 속에는 읽다 만 책 한 권이 들어있었다.",
            "누군가의 부름에 {protagonist}은(는) 천천히 뒤를 돌아보았다."
        ],
        emotion: [
            "설명할 수 없는 공허함이 {protagonist}의 마음을 파고들었다.",
            "그 순간 {protagonist}은(는) 자신이 혼자가 아님을 깨달았다.",
            "가슴 속 깊은 곳에서 뜨거운 무가가 울컥 치밀어 올랐다.",
            "{protagonist}의 눈동자에는 복잡한 감정들이 교차하고 있었다.",
            "오랜만에 느껴보는 설렘에 {protagonist}의 뺨이 붉어졌다.",
            "과거의 상처가 다시금 {protagonist}을(를) 아프게 찔렀다.",
            "{protagonist}은(는) 비로소 억눌러왔던 감정을 쏟아냈다.",
            "안도감과 허탈함이 동시에 {protagonist}을(를) 덮쳐왔다.",
            "그저 묵묵히 견뎌내는 것만이 {protagonist}이(가) 할 수 있는 전부였다.",
            "작은 희망의 빛이 {protagonist}의 내일을 비추기 시작했다."
        ],
        conclusion: [
            "그렇게 {protagonist}의 하루는 평범하게, 하지만 특별하게 저물어갔다.",
            "내일의 {background}은 오늘보다 조금 더 따뜻하기를 바랐다.",
            "결국 우리는 다시 만날 수 있을까, {protagonist}은(는) 생각했다.",
            "멀어지는 뒷모습을 보며 {protagonist}은(는) 작게 손을 흔들었다.",
            "모든 것이 제자리로 돌아온 {background}에는 평화가 찾아왔다.",
            "이야기는 끝났지만 {protagonist}의 삶은 계속해서 이어질 것이다.",
            "어둠이 깊어질수록 {protagonist}의 마음속 별은 더 밝게 빛났다.",
            "그날의 선택이 {protagonist}을(를) 어디로 데려갈지는 아무도 모른다.",
            "마침내 {protagonist}은(는) 자신만의 답을 찾아낸 듯 보였다.",
            "도시의 불빛 사이로 {protagonist}의 그림자가 길게 늘어졌다."
        ]
    },
    poem: {
        title: "✍️ 한 편의 시",
        lines: [
            "{background}에 내리는 비는 너의 눈물일까",
            "{protagonist}의 그림자가 길게 드리운 오후",
            "흩어지는 구름 사이로 비치는 {background}의 달빛",
            "말하지 못한 진심이 {background}에 쌓여가네",
            "{protagonist}, 그 이름만으로도 가슴이 벅차올라",
            "조용히 내려앉은 {background}의 어둠 속에서",
            "심장 소리가 들리는 {background}의 거리",
            "너라는 계절이 오면 {protagonist}은(는) 꽃이 되네",
            "바람에 실려 온 {background}의 향기",
            "시간이 멈춘 듯한 {background}의 풍경",
            "기억의 저편에서 {protagonist}이(가) 손을 흔드네",
            "부서지는 파도 소리에 섞인 {protagonist}의 노래",
            "시들지 않는 마음이 {background}에 피어있네",
            "텅 빈 {background}을 채우는 건 너의 온기뿐",
            "꿈결처럼 다가온 {background}의 기적",
            "내일이면 잊혀질 {background}의 조각들",
            "오직 {protagonist}만을 위한 시를 적네",
            "별이 지는 {background}에서 너를 부르네",
            "가장 낮은 곳에서 피어난 {protagonist}의 용기",
            "끝나지 않을 {background}의 서사시"
        ]
    }
};

// --- 유틸리티 함수 ---
const getRandom = (arr) => arr[Math.floor(Math.random() * arr.length)];

const formatDate = () => {
    const d = new Date();
    return `${d.getFullYear()}.${d.getMonth() + 1}.${d.getDate()}`;
};

// --- 핵심 로직: 이야기 생성 ---
function generateStory(background, protagonist, style, length) {
    const data = storyData[style];
    let result = "";
    let sentenceCount = 0;

    if (style === 'poem') {
        const counts = { short: 4, medium: 6, long: 8 };
        sentenceCount = counts[length];
        const selectedLines = [];
        while (selectedLines.length < sentenceCount) {
            const line = getRandom(data.lines);
            if (!selectedLines.includes(line)) {
                selectedLines.push(line);
            }
        }
        result = selectedLines.map(line => line.replace(/{background}/g, background).replace(/{protagonist}/g, protagonist)).join('\n');
    } else {
        const counts = { short: 4, medium: 6, long: 8 };
        sentenceCount = counts[length];
        
        const storyParts = [];
        storyParts.push(getRandom(data.intro));
        storyParts.push(getRandom(data.body));
        storyParts.push(getRandom(data.emotion));
        
        while (storyParts.length < sentenceCount - 1) {
            const pool = [...data.body, ...data.emotion];
            const part = getRandom(pool);
            if (!storyParts.includes(part)) {
                storyParts.push(part);
            }
        }
        
        storyParts.push(getRandom(data.conclusion));
        
        result = storyParts.map(part => part.replace(/{background}/g, background).replace(/{protagonist}/g, protagonist)).join(' ');
    }

    return {
        title: data.title,
        content: result
    };
}

// --- 타이핑 애니메이션 ---
function typeEffect(element, text, speed = 50) {
    element.textContent = "";
    let i = 0;
    
    function typing() {
        if (i < text.length) {
            const char = text.charAt(i);
            element.textContent += char;
            i++;
            
            let currentSpeed = speed;
            if (['.', '?', '!'].includes(char)) currentSpeed = speed * 10;
            if (char === '\n') currentSpeed = speed * 15;
            
            setTimeout(typing, currentSpeed);
        }
    }
    typing();
}

// --- 메인 실행 로직 ---
document.addEventListener('DOMContentLoaded', () => {
    // 테마 초기화
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.body.setAttribute('data-theme', savedTheme);

    // 테마 토글 버튼
    const themeBtns = document.querySelectorAll('#theme-toggle');
    themeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const currentTheme = document.body.getAttribute('data-theme');
            const newTheme = currentTheme === 'light' ? 'dark' : 'light';
            document.body.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
        });
    });

    // 페이지별 분기
    const generateBtn = document.getElementById('generate-btn');
    if (generateBtn) {
        initMainPage();
    }
});

function initMainPage() {
    const generateBtn = document.getElementById('generate-btn');
    const regenerateBtn = document.getElementById('regenerate-btn');
    const copyBtn = document.getElementById('copy-btn');
    const saveBtn = document.getElementById('save-btn');
    
    const bgInput = document.getElementById('background');
    const proInput = document.getElementById('protagonist');
    const styleSelect = document.getElementById('style');
    const lengthSelect = document.getElementById('length');
    
    const resultSection = document.getElementById('result-section');
    const resultTitle = document.getElementById('result-title');
    const resultContent = document.getElementById('result-content');
    
    const libraryList = document.getElementById('library-list');
    const toast = document.getElementById('toast');

    let currentStory = null;

    const handleGenerate = () => {
        const bg = bgInput.value.trim() || "이름 모를 공간";
        const pro = proInput.value.trim() || "누군가";
        const style = styleSelect.value;
        const length = lengthSelect.value;

        currentStory = generateStory(bg, pro, style, length);
        
        resultSection.classList.remove('hidden');
        resultTitle.textContent = currentStory.title;
        
        typeEffect(resultContent, currentStory.content);
        
        resultSection.scrollIntoView({ behavior: 'smooth' });
    };

    generateBtn.addEventListener('click', handleGenerate);
    regenerateBtn.addEventListener('click', handleGenerate);

    copyBtn.addEventListener('click', () => {
        if (!currentStory) return;
        navigator.clipboard.writeText(currentStory.content).then(() => {
            toast.classList.remove('hidden');
            setTimeout(() => toast.classList.add('hidden'), 2000);
        });
    });

    saveBtn.addEventListener('click', () => {
        if (!currentStory) return;
        const library = JSON.parse(localStorage.getItem('storyLibrary') || '[]');
        const newItem = {
            id: Date.now(),
            title: currentStory.title,
            content: currentStory.content,
            date: formatDate()
        };
        library.unshift(newItem);
        localStorage.setItem('storyLibrary', JSON.stringify(library));
        renderLibrary();
        alert('서재에 저장되었습니다.');
    });

    function renderLibrary() {
        const library = JSON.parse(localStorage.getItem('storyLibrary') || '[]');
        if (library.length === 0) {
            libraryList.innerHTML = '<p class="empty-msg">아직 저장된 이야기가 없습니다.</p>';
            return;
        }

        libraryList.innerHTML = library.map(item => `
            <div class="library-item">
                <h4>${item.title}</h4>
                <p class="library-date">${item.date}</p>
                <p class="library-preview">${item.content}</p>
                <button class="delete-btn" onclick="deleteStory(${item.id})">삭제</button>
            </div>
        `).join('');
    }

    window.deleteStory = (id) => {
        if (!confirm('정말 삭제하시겠습니까?')) return;
        let library = JSON.parse(localStorage.getItem('storyLibrary') || '[]');
        library = library.filter(item => item.id !== id);
        localStorage.setItem('storyLibrary', JSON.stringify(library));
        renderLibrary();
    };

    renderLibrary();
}
