/* 내용 수정용 파일. id와 code는 QR 및 저장 기록과 연결되므로 행사 중 변경하지 마세요. */
window.FESTIVAL = {
  threshold: 7,
  // 인사말 확정 후 message에 전문을, signature에 직함 및 성함을 입력하세요.
  greeting: {message: "사랑하는 선정고등학교 학생 여러분,\n그리고 한울제를 함께 준비해 주신 선생님들, 반갑습니다.\n\n2026학년도 한울제가 드디어 막을 올립니다. 공연 동아리와 전시 동아리 학생들은 오랜 시간 무대를 위해 연습하고 부스를 꾸며 왔습니다. 1학년 학생들은 1년 동안 이어 온 뮤지컬 수업의 결실로 작은 무대를 선보입니다. 한울제의 무대와 전시는 그동안 여러분들이 함께 쌓아 온 시간이 비로소 바깥으로 드러나는 자리입니다.\n\n올해 한울제의 주제는 'COLORFUL 선정'입니다. 논어에는 '화이부동(和而不同)'이라는 말이 있습니다. 서로 어울리되 똑같아지지 않는다는 뜻입니다. 우리는 저마다 다른 색을 지니고 있습니다. 그 색을 지우고 하나가 되는 것이 아니라, 각자의 색을 그대로 지닌 채 어우러질 때 더 아름다운 그림이 완성된다고 생각합니다. 오늘만큼은 친구의 무대 앞에서, 친구가 준비한 부스 앞에서 잠시 걸음을 멈추고 그 친구만의 색을 알아봐 주십시오. 진심을 담은 박수 한 번, ‘멋지다’는 말 한마디가 친구에게는 오래 남는 응원이 될 것입니다.\n\n즐거운 축제는 모두가 안전하게 웃으며 돌아갈 때 완성됩니다. 붐비는 복도와 계단에서는 한 걸음 천천히, 옆 친구를 먼저 살펴 주십시오. 축제가 끝난 뒤에는 우리가 머문 자리를 처음처럼 정리해 주기 바랍니다. 축제를 함께 마무리하는 손길도 한울제를 이루는 또 하나의 색이라고 생각합니다.\n\n크리스마스이브에 열리는 이번 한울제가 여러분 모두에게 따뜻한 추억으로 남기를 바랍니다. 축제를 위해 애써 주신 창의체험부와 동아리 담당 선생님들께도 깊이 감사드립니다.", signature: "선정고등학교장 임재홍", signatureTitle: '선정고등학교장', signatureName: '임재홍'},
  schedule: {
    attendance:'08:30', lunch:'12:00 – 13:00', dismissal:'15:10',
    morning:{'1':'10:30 – 12:00','2':'08:50 – 12:00'},
    afternoon:{'1':'13:00 – 15:00','2':'13:00 – 13:30'},
    stage:{'1':'08:50 – 10:20','2':'13:30 – 15:00'}, band:'11:10 – 12:00',
    musicalTimes:['13:10 – 13:25','13:35 – 13:50','14:00 – 14:15'], musicalCounts:{'1':3,'2':0},
    selectionText:'원하는 프로그램을 자유롭게 선택하여 참여하세요.',
    stageOrder:[{name:'방송부 영상 상영'},{name:'교장선생님 개최사',grade1Only:true},{name:'건강체력 5꽉 (포징)'},{name:'Axis Girls (댄스)'},{name:'NS (댄스)'},{name:'학생회 이벤트',event:true},{name:'다락 (연극)'}]
  },
  mapFloors: {
    "4": [["1-12", 76], ["1-13", 78, "art", "아티움"], ["2-8", 77], ["2-7", 82, "counsel", "또래상담부"], ["2-6", 83], ["2-5", 81, "earth", "성화부"], ["2-4", 82], ["2-3 / 2-2", 181, "education", "안다미로"], ["2-1", 90]],
    "3": [["1-10", 76], ["1-9", 78, "japan", "아오하루"], ["1-8", 77], ["1-7", 82, "photo", "사진부"], ["1-6", 83], ["1-5", 81, "book", "백합동인"], ["1-4", 82], ["1-3 / 1-2", 181, "broadcast", "방송부 SJBC"], ["1-1", 90]],
    "2": [["1-11",76],["정보화2실",78],["스터디룸",77,null,null,"facility"],["제1교무실",336,null,null,"facility"],["회의실",140,null,null,"facility"],["안전생활지도부",180,null,null,"facility"]],
    "1": [["", 76], ["보건실", 78, null, null, "facility"], ["교장실", 77, null, null, "facility"], ["행정실", 82, null, null, "facility"], ["중앙현관", 164, null, null, "entry"], ["행정실", 39, null, null, "facility"], ["방송실", 43, null, null, "facility"], ["가우스실", 90, "fitness", "건강체력 5꽉"], ["페르마실", 91], ["갈로아실", 90, "math", "수식세움"]]
  }, // 본관 교실 배열: 방 이름, 폭, 프로그램 ID, 지도 표시명, 시설 유형
  notice: ['동아리별 상세 소개글과 뮤지컬 작품명은 추후 공개됩니다.'],
  // 동아리 한마당 및 밴드 공연 소개: description은 소개글, activity는 카드 상단의 공연 내용, stageName은 대강당 안내에만 표시할 이름.
  stage: [
    {name:'방송부 SJBC', genre:'영상', icon:'video', color:'#74AEFF', description:"방송부가 준비한 특별한 영상과 함께 설렘 가득한 축제의 시작을 열어보세요!", activity:"오프닝 영상 상영"},
    {name:'건강체력 5꽉', genre:'보디빌딩 포징', icon:'dumbbell', color:'#FF9845', description:"축제의 분위기를 뜨겁게 달아올려줄 건강체력 5꽉의 무대!", activity:"보디빌딩 포징 공연"},
    {name:'Axis Girls', genre:'유학생 댄스부', icon:'footprints', color:'#FF8BC1', description:"음악도 춤도 삐딱하게! 저희만의 강렬하고 에너지 넘치는 락킹 무대로 여러분의 시선을 사로잡겠습니다!", activity:"락킹 댄스 공연", stageName:"Axis Girls (유학생 댄스부)"},
    {name:'NS', genre:'댄스', icon:'music', color:'#B98AF2', description:"N초 만에 시선 집중! S급 퍼포먼스! 공연 끝나고 나면 기억나는 건 NS뿐일지도? NS의 무대를 기대해 주세요!", activity:"fashion, rude 등 댄스 공연"},
    {"name": "복면가왕", "genre": "학생회 이벤트", "icon": "mic", "color": "#FFD42A", "description": "2026 선정의 가왕은 과연 누구?!", "activity": "학생회 이벤트"},
    {name:'다락', genre:'연극', icon:'drama', color:'#BDE84A', description:"다락에서만 관람할 수 있는 설레는 연극! 관객 여러분께 잊지 못할 즐거움을 선사할 다락만의 공연을 만나보세요.", activity:"창작극 '그럼에도 불구하고' 공연"}
  ],
  programs: [
    {"id": "fitness", "name": "건강체력 5꽉", "type": "부스", "icon": "dumbbell", "color": "#F47B20", "code": "HANUL26-50f25691d3c157e395781dd7", "title": "철봉 밴드 걸기, 팔씨름, 악력·배근력 측정", "location": "1층 가우스실", "time": "", "description": "밴드 걸기,덤벨 들기,팔씨름 등 여러가지 운동 챌린지로 뽑기권을 받아 건강도 챙기고 재미와 상품도 챙겨가세요"},
    {"id": "book", "name": "백합동인(교지편집부)", "type": "부스", "icon": "book", "color": "#F2C400", "code": "HANUL26-6826de16f344d5be3fbfb2c4", "title": "문학 책 제목 맞추기를 비롯한 여러 미니게임, 너굴상점(쿠키 등 간식)", "location": "3층 1-5", "time": "", "description": "모여봐요 백합의 숲! 미니게임부터 맛있는 간식까지! 즐거움이 가득한 너굴상점에 놀러와구리~"},
    {"id": "math", "name": "수식세움", "type": "부스", "icon": "calculator", "color": "#2459E8", "code": "HANUL26-a8a4e4a4a7af73768080dd8c", "title": "원 그리기, 도형깨기, 배틀쉽, 길거리 수학 챌린지", "location": "1층 갈로아실", "time": "", "description": "수학으로 즐기는 특별한 한 판! 다양한 수학 미니게임에 도전해서 당신의 센스와 실력을 보여주세요!"},
    {"id": "art", "name": "아티움(미술부)", "type": "부스", "icon": "palette", "color": "#ED258C", "code": "HANUL26-04f4dbb04a9365124505b80a", "title": "페이스페인팅, 선착순 캐리커쳐, 뽑기, 포토존, 픽셀아트", "location": "4층 1-13", "time": "", "description": "페이스페인팅, 캐리커쳐, 뽑기까지! 먼작귀와 함께 한울제를 즐겨보세요!"},
    {"id": "counsel", "name": "또래상담부", "type": "부스", "icon": "heart", "color": "#E83F55", "code": "HANUL26-4cd77c63e861523f8bf34955", "title": "타로, 카페( 음료수, 핫초코 ..등)", "location": "4층 2-7", "time": "", "description": "타로와 함께 즐기는 카페! 타로카페 부스에 오셔서 쉬다가세요!"},
    {"id": "education", "name": "안다미로(교육봉사부)", "type": "부스", "icon": "cap", "color": "#9853D1", "code": "HANUL26-6349bec152e93c51cc328ac9", "title": "장난감 낚시 체험, 음악 감상, 타투스티커, 음료 및 간식", "location": "4층 2-3 · 2-2", "time": "", "description": "즐거움이 가득한 낚시카페와 편하게 쉴 수 있는 라운지로 놀러오세요!"},
    {"id": "broadcast", "name": "SJBC 방송부", "type": "부스", "icon": "mic", "color": "#079EBE", "code": "HANUL26-120403605846e975ba1fc6e0", "title": "방송 체험 부스", "location": "3층 1-3 · 1-2", "time": "", "description": "달콤한 메이드카페부터 신나는 노래방까지! 방송부에서 준비한 특별한 공간에서 잊지 못할 추억을 만들어 보세요!"},
    {"id": "earth", "name": "성화부", "type": "부스", "icon": "globe", "color": "#75A900", "code": "HANUL26-bc16d8b4e6c5f09e8db40df4", "title": "환경 인간 룰렛,너프건 사격 등 액티비티 활동", "location": "4층 2-5", "time": "", "description": "지구를 위협하는 환경 빌런을 너프건으로 명중시키고, 푸른 지구를 지키는 영웅이 되어보세요"},
    {"id": "photo", "name": "사진부", "type": "부스", "icon": "camera", "color": "#F47B20", "code": "HANUL26-13835baf3bf024c985735984", "title": "게임 멧챠 카멜레온 체험(숨바꼭질), 학교 장소 맞추기 스피드퀴즈", "location": "3층 1-7", "time": "", "description": "직접 게임속으로 들어가 카멜레온들을 숨기고 찾아봐요! 학교의 장소를 맞춰볼 수도 있답니다!!"},
    {"id": "japan", "name": "아오하루(일본문화탐구)", "type": "부스", "icon": "あ", "color": "#00A8A5", "code": "HANUL26-b6f9fe25db0536ba7bb98bb3", "title": "일본 인물 퀴즈, 탄자쿠 체험(소원 쓰기), 오미쿠지 체험(운세 뽑기), 유카타 체험, 포토존 촬영, 이치방쿠지(상품 뽑기)", "location": "3층 1-9", "time": "", "description": "일본과 관련된 퀴즈도 풀고 다양한 일본 축제 문화를 즐겨보세요!"},
    {"id": "internationalband", "name": "Holy Riders", "type": "공연", "icon": "music", "color": "#2459E8", "code": "HANUL26-b0b968e5709fd887f1026cf1", "title": "", "location": "대강당", "time": "11:10 – 12:00", "description": "한일 양국에서 사랑받는 두 대표곡의 매력을 유학생 밴드부만의 색깔로 여러분께 들려드리겠습니다!", "activity": "히로인, DANCE DANCE 등 밴드 공연", "stageName": "Holy Riders (유학생 밴드부)"},
    {"id": "band", "name": "기간테스(밴드부)", "type": "공연", "icon": "guitar", "color": "#E83F55", "code": "HANUL26-28ca7c4c0a944f4f3e4a7c49", "title": "", "location": "대강당", "time": "11:10 – 12:00", "description": "역대 라인업 중 최강 데이식스 오아시스 기간테스 레츠고!! 많이 보러 와주세요", "activity": "잔혹한 천사의 테제, 고백, 뜨거운 안녕 등 밴드 공연"},
    {"id": "musical1", "name": "뮤지컬 ① (1학년 12반)", "type": "뮤지컬", "icon": "drama", "color": "#9853D1", "code": "HANUL26-ef7280784ee0a4bac8bf951f", "title": "멈춘 초침", "location": "충정회관 예감실", "time": "13:10 – 13:25", "description": "아픈 역사로 인한 갈등 속에서 주인공은 의미 있는 깨달음을 얻을 수 있을까요? 12반의 친구들이 선보이는 재미있고 감동적인 이야기, '멈춘 초침'을 만나 보세요!"},
    {"id": "musical2", "name": "뮤지컬 ② (1학년 13반)", "type": "뮤지컬", "icon": "drama", "color": "#ED258C", "code": "HANUL26-fecb105390e3206f628955f6", "title": "신사는 숙녀를 두고 떠나지 않는다", "location": "충정회관 예감실", "time": "13:35 – 13:50", "description": "학교폭력으로 상처받은 한 인물과 그로 인해 벌어지는 친구들과의 여러 사건들을 다룬 이야기입니다. 13반의 공연 지금 시작합니다!"},
    {"id": "musical3", "name": "뮤지컬 ③ (1학년 8반)", "type": "뮤지컬", "icon": "drama", "color": "#2459E8", "code": "HANUL26-593bef68d1a3c2b0b2f93825", "title": "환승연애", "location": "충정회관 예감실", "time": "14:00 – 14:15", "description": "사랑은 타이밍이라고 하죠. 하지만 타이밍을 놓친 사랑도 다시 시작될 수 있을까요? 헤어진 연인과 새로운 인연 사이에서 흔들리는 마음! 과연 이들의 최종 선택은 어떻게 될까요? 지금부터 예측할 수 없는 사랑의 이야기, 환승연애를 시작하겠습니다!"}
  ]
};
