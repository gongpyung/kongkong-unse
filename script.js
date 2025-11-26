document.addEventListener('DOMContentLoaded', () => {
    const checkBtn = document.getElementById('checkFortuneBtn');
    const fortuneCard = document.getElementById('fortuneCard');
    const fortuneText = document.getElementById('fortuneText');
    const characterArea = document.querySelector('.character-area');

    // 콩부부 맞춤형 운세 데이터
    const fortunes = [
        "오늘은 준콩과 윤콩이 서로에게 더 반하는 날! 😍 눈만 마주쳐도 웃음이 나올 거예요.",
        "콩부부의 사랑 지수가 폭발하는 날! 💖 맛있는 저녁을 함께 먹으며 행복을 나누세요.",
        "사소한 일로 투닥거릴 수 있지만, 금방 화해하고 더 끈끈해질 거예요. 🤝 먼저 사과하는 콩이 멋쟁이!",
        "뜻밖의 행운이 콩부부를 찾아옵니다! 🍀 로또를 사보는 건 어떨까요? (물론 재미로만!)",
        "서로의 칭찬을 하나씩 해주세요. 말 한마디로 하루가 핑크빛으로 변할 거예요. 🌸",
        "오늘은 집에서 꽁냥꽁냥 보내는 게 최고! 🏠 넷플릭스와 맛있는 간식만 있으면 완벽해요.",
        "준콩의 개그가 빵빵 터지는 날! 😂 윤콩은 배꼽 잡을 준비 하세요.",
        "윤콩의 애교가 준콩을 녹이는 날! 🫠 준콩은 심장 부여잡을 준비 하세요.",
        "함께 산책을 나가보세요. 🚶‍♂️🚶‍♀️ 걷는 발걸음마다 행복이 피어날 거예요.",
        "오늘은 서로를 위한 작은 선물을 준비해보는 건 어떨까요? 🎁 마음이 담긴 쪽지도 좋아요.",
        "콩부부 합체! 두 사람이 힘을 합치면 못할 일이 없는 날입니다. 💪",
        "잠시 떨어져 있어도 마음은 항상 함께! 📞 영상통화로 사랑을 확인하세요.",
        "오늘의 추천 메뉴는 콩요리! 🍲 두부, 콩국수, 낫또... 건강도 챙기고 사랑도 챙기세요.",
        "서로의 어깨를 주물러 주세요. 💆‍♂️💆‍♀️ 피로는 가고 사랑은 남을 거예요.",
        "오늘은 콩부부의 리즈 갱신일! ✨ 함께 셀카를 찍어 추억을 남기세요."
    ];

    checkBtn.addEventListener('click', () => {
        // 버튼 애니메이션 효과
        checkBtn.style.transform = 'scale(0.95)';
        setTimeout(() => {
            checkBtn.style.transform = 'scale(1)';
        }, 100);

        // 캐릭터 회전 애니메이션
        characterArea.style.transition = 'transform 0.5s ease';
        characterArea.style.transform = 'rotate(360deg)';

        setTimeout(() => {
            characterArea.style.transform = 'rotate(0deg)';

            // 랜덤 운세 선택
            const randomIndex = Math.floor(Math.random() * fortunes.length);
            const selectedFortune = fortunes[randomIndex];

            // 운세 표시
            fortuneText.textContent = selectedFortune;
            fortuneCard.style.display = 'block';

            // 스크롤 이동 (모바일 배려)
            fortuneCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 500);
    });
});
