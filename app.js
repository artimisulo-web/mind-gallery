/* ============================================================
   마음미술관 — 오늘의 그림 한 점  (데이터 + 앱 로직)
   모든 작품은 퍼블릭 도메인(CC0) 이미지입니다.
   ============================================================ */

const CATEGORIES = [
  {
    "key": "comfort",
    "num": "①",
    "label": "우울할 때 · 위로가 필요할 때",
    "hint": "말없이 곁에 있어 주는 그림",
    "icon": "rain"
  },
  {
    "key": "joy",
    "num": "②",
    "label": "기분이 좋을 때 · 설렐 때",
    "hint": "지금의 기분을 닮은 환한 그림",
    "icon": "sun"
  },
  {
    "key": "cheer",
    "num": "③",
    "label": "친구에게 힘내라고 응원하고 싶을 때",
    "hint": "함께 서 있어 주는 마음의 그림",
    "icon": "heart"
  },
  {
    "key": "rest",
    "num": "④",
    "label": "지치고 쉼이 필요할 때",
    "hint": "아무것도 하지 않아도 되는 그림",
    "icon": "moon"
  },
  {
    "key": "anxious",
    "num": "⑤",
    "label": "불안하고 마음이 복잡할 때",
    "hint": "차분히 가라앉혀 주는 그림",
    "icon": "cloud"
  },
  {
    "key": "lonely",
    "num": "⑥",
    "label": "외롭고 누군가 그리울 때",
    "hint": "온기가 느껴지는 인물과 실내",
    "icon": "candle"
  },
  {
    "key": "newbeg",
    "num": "⑦",
    "label": "새로운 시작 · 용기가 필요할 때",
    "hint": "아침 빛, 넓은 바다, 길 위의 그림",
    "icon": "sprout"
  },
  {
    "key": "vent",
    "num": "⑧",
    "label": "화나고 답답해서 환기가 필요할 때",
    "hint": "탁 트인 하늘과 시원한 색감",
    "icon": "wind"
  }
];

const ARTWORKS = [
  {
    "id": "01",
    "category": "comfort",
    "title_ko": "장미",
    "title_en": "Roses",
    "artist_ko": "빈센트 반 고흐",
    "artist_en": "Vincent van Gogh",
    "artist_life": "1853–1890",
    "year_ko": "1890",
    "museum_ko": "메트로폴리탄 미술관(뉴욕)",
    "accession_number": "1993.400.5",
    "source_url": "https://www.metmuseum.org/art/collection/search/436534",
    "image": "images/01-comfort-vangogh-roses.jpg",
    "image_width": 1600,
    "image_height": 2021,
    "curation_ko": "이 그림은 고흐가 생을 마치기 두 달쯤 전에 그린 장미예요. 꽃은 흐드러지게 피었는데 색은 오히려 담담하고, 초록 바탕 위에 하얀 꽃이 조용히 놓여 있습니다. 마음이 지칠 때는 환하게 웃어 주는 그림보다 이렇게 곁에 가만히 앉아 주는 그림이 더 낫더라고요. 오늘은 이 장미 앞에서 아무것도 하지 않아도 괜찮습니다.",
    "cheer_ko": "오늘은 이 장미 앞에서 잠깐 쉬어 가세요."
  },
  {
    "id": "02",
    "category": "comfort",
    "title_ko": "피아노 치는 두 소녀",
    "title_en": "Two Young Girls at the Piano",
    "artist_ko": "오귀스트 르누아르",
    "artist_en": "Auguste Renoir",
    "artist_life": "1841–1919",
    "year_ko": "1892",
    "museum_ko": "메트로폴리탄 미술관(뉴욕)",
    "accession_number": "1975.1.201",
    "source_url": "https://www.metmuseum.org/art/collection/search/459112",
    "image": "images/02-comfort-renoir-two-young-girls-at-the-piano.jpg",
    "image_width": 1600,
    "image_height": 2047,
    "curation_ko": "두 소녀가 피아노 한 대에 나란히 앉아 악보를 봅니다. 손은 아직 건반 위에서 서툴게 겹쳐 있고, 방 안은 햇빛과 천으로 포근합니다. 무언가를 잘하려고 애쓰는 사람의 옆모습은 늘 따뜻해 보여요. 잘하지 못해도 괜찮다고, 같이 앉아 있으면 된다고 이 그림이 말해 주는 것 같습니다.",
    "cheer_ko": "서툴러도 괜찮아요. 함께 앉아 있으면 됩니다."
  },
  {
    "id": "03",
    "category": "comfort",
    "title_ko": "아이의 목욕",
    "title_en": "The Child's Bath",
    "artist_ko": "메리 카사트",
    "artist_en": "Mary Cassatt",
    "artist_life": "1844–1926",
    "year_ko": "1893",
    "museum_ko": "시카고 미술관",
    "accession_number": "1910.2",
    "source_url": "https://www.artic.edu/artworks/111442",
    "image": "images/03-comfort-cassatt-the-childs-bath.jpg",
    "image_width": 1600,
    "image_height": 2428,
    "curation_ko": "엄마가 아이의 발을 물그릇에 담아 씻겨 줍니다. 수건 하나, 물그릇 하나가 전부인 방 안에서 두 사람은 아주 가까이 있습니다. 위로는 거창한 말이 아니라 이렇게 손끝으로 오는구나 싶어요. 오늘은 누군가에게 씻기듯 돌봄을 받아도 괜찮은 하루였으면 합니다.",
    "cheer_ko": "돌봄을 받아도 괜찮은 하루입니다."
  },
  {
    "id": "04",
    "category": "joy",
    "title_ko": "두 자매(테라스에서)",
    "title_en": "Two Sisters (On the Terrace)",
    "artist_ko": "오귀스트 르누아르",
    "artist_en": "Pierre-Auguste Renoir",
    "artist_life": "1841–1919",
    "year_ko": "1881",
    "museum_ko": "시카고 미술관",
    "accession_number": "1933.455",
    "source_url": "https://www.artic.edu/artworks/14655",
    "image": "images/04-joy-renoir-two-sisters.jpg",
    "image_width": 1600,
    "image_height": 1985,
    "curation_ko": "빨간 모자를 쓴 소녀와, 꽃으로 장식한 모자를 쓴 어린아이가 테라스에 나란히 섰습니다. 소녀의 무릎 앞에는 알록달록한 바구니가 놓여 있고, 뒤로는 꽃나무와 강이 환하게 이어집니다. 이 그림을 보고 있으면 이유 없이 기분이 좋았던 날이 떠오릅니다. 오늘의 좋은 기분은 이 빨간 모자처럼 그냥 쓰고 나가 보세요.",
    "cheer_ko": "오늘의 좋은 기분은 그냥 쓰고 나가 보세요."
  },
  {
    "id": "05",
    "category": "joy",
    "title_ko": "푸아빌의 절벽 산책",
    "title_en": "Cliff Walk at Pourville",
    "artist_ko": "클로드 모네",
    "artist_en": "Claude Monet",
    "artist_life": "1840–1926",
    "year_ko": "1882",
    "museum_ko": "시카고 미술관",
    "accession_number": "1933.443",
    "source_url": "https://www.artic.edu/artworks/14620",
    "image": "images/05-joy-monet-cliff-walk-at-pourville.jpg",
    "image_width": 1600,
    "image_height": 1281,
    "curation_ko": "바람이 부는 날의 바다입니다. 절벽 위 두 사람의 옷이 바람에 밀리고, 파도는 자잘한 붓질로 반짝입니다. 설렘이란 늘 이런 바람 같은 것이라서, 붙잡으려 하면 사라지고 서 있으면 온몸에 닿습니다. 오늘 그 바람을 한 번 크게 들이마셔 보세요.",
    "cheer_ko": "들이마신 바람이 오늘을 조금 가볍게 합니다."
  },
  {
    "id": "06",
    "category": "joy",
    "title_ko": "그랑드 자트 섬의 일요일 오후",
    "title_en": "A Sunday on La Grande Jatte — 1884",
    "artist_ko": "조르주 쇠라",
    "artist_en": "Georges Seurat",
    "artist_life": "1859–1891",
    "year_ko": "1884–86 (테두리는 1888–89년에 덧붙임)",
    "museum_ko": "시카고 미술관",
    "accession_number": "1926.224",
    "source_url": "https://www.artic.edu/artworks/27992",
    "image": "images/06-joy-seurat-la-grande-jatte.jpg",
    "image_width": 1600,
    "image_height": 1072,
    "curation_ko": "점 하나하나가 모여 햇살이 됩니다. 강가 풀밭에 사람들이 저마다의 일요일을 보내고 있어요. 산책하는 사람, 그늘에 앉은 사람, 발밑을 지나는 작은 개까지. 행복은 이렇게 평범한 오후의 점들 사이에 숨어 있는 게 아닐까요. 오늘 당신의 하루는 어떤 색 점들로 채워질까요.",
    "cheer_ko": "평범한 오후 속에 행복이 숨어 있습니다.",
    "title_note": "원제에 붙은 '— 1884'는 작품이 그려진 해를 제목에 함께 적은 것입니다."
  },
  {
    "id": "07",
    "category": "cheer",
    "title_ko": "꽃 피는 과수원",
    "title_en": "The Flowering Orchard",
    "artist_ko": "빈센트 반 고흐",
    "artist_en": "Vincent van Gogh",
    "artist_life": "1853–1890",
    "year_ko": "1888",
    "museum_ko": "메트로폴리탄 미술관(뉴욕)",
    "accession_number": "56.13",
    "source_url": "https://www.metmuseum.org/art/collection/search/436527",
    "image": "images/07-cheer-vangogh-flowering-orchard.jpg",
    "image_width": 1600,
    "image_height": 2144,
    "curation_ko": "알레의 봄, 과수원 나무들이 한꺼번에 꽃을 피웠습니다. 겨울 내내 앙상하던 가지에서 이렇게 많은 꽃이 나왔다는 게 신기할 정도예요. 힘든 시간을 지나는 친구에게 '다시 피어난다'는 말을 전하고 싶다면 이 그림이 좋겠습니다. 꽃은 서두르지 않고 자기 계절에 핍니다.",
    "cheer_ko": "꽃은 서두르지 않고 자기 계절에 핍니다."
  },
  {
    "id": "08",
    "category": "cheer",
    "title_ko": "첫 걸음(밀레를 보고)",
    "title_en": "First Steps, after Millet",
    "artist_ko": "빈센트 반 고흐",
    "artist_en": "Vincent van Gogh",
    "artist_life": "1853–1890",
    "year_ko": "1890",
    "museum_ko": "메트로폴리탄 미술관(뉴욕)",
    "accession_number": "64.165.2",
    "source_url": "https://www.metmuseum.org/art/collection/search/436526",
    "image": "images/08-cheer-vangogh-first-steps.jpg",
    "image_width": 1600,
    "image_height": 1269,
    "curation_ko": "아이가 아버지 쪽으로 첫걸음을 내딛습니다. 아버지는 무릎을 굽히고 두 팔을 벌린 채 기다리고 있어요. 넘어져도 괜찮다는 듯이요. 힘내라고 말해 주고 싶은 사람이 있다면, 이 그림처럼 팔을 벌리고 기다려 주는 것만으로 충분할지도 모릅니다.",
    "cheer_ko": "넘어져도 괜찮다고 말해 주세요."
  },
  {
    "id": "09",
    "category": "cheer",
    "title_ko": "달을 바라보는 두 사람",
    "title_en": "Two Men Contemplating the Moon",
    "artist_ko": "카스파 다비드 프리드리히",
    "artist_en": "Caspar David Friedrich",
    "artist_life": "1774–1840",
    "year_ko": "1825–30년경",
    "museum_ko": "메트로폴리탄 미술관(뉴욕)",
    "accession_number": "2000.51",
    "source_url": "https://www.metmuseum.org/art/collection/search/438417",
    "image": "images/09-cheer-friedrich-two-men-contemplating-the-moon.jpg",
    "image_width": 1600,
    "image_height": 1295,
    "curation_ko": "두 사람이 해 질 무렵 숲길에 서서 달을 봅니다. 한 사람은 지팡이를 짚고, 다른 사람이 그의 어깨에 팔을 두르고 있어요. 말은 없지만 함께 있다는 것이 그대로 느껴집니다. 지금 힘든 친구에게 필요한 건 조언이 아니라 이렇게 옆에 서 있어 주는 일일지도 모르겠습니다.",
    "cheer_ko": "옆에 서 있어 주는 것이 위로가 됩니다."
  },
  {
    "id": "10",
    "category": "rest",
    "title_ko": "수련",
    "title_en": "Water Lilies",
    "artist_ko": "클로드 모네",
    "artist_en": "Claude Monet",
    "artist_life": "1840–1926",
    "year_ko": "1906",
    "museum_ko": "시카고 미술관",
    "accession_number": "1933.1157",
    "source_url": "https://www.artic.edu/artworks/16568",
    "image": "images/10-rest-monet-water-lilies.jpg",
    "image_width": 1600,
    "image_height": 1536,
    "curation_ko": "물 위에 수련이 떠 있고, 하늘이 물속에 한 번 더 있습니다. 위아래 경계가 흐려져서 어디가 물이고 어디가 하늘인지 잊게 됩니다. 잠깐 이 그림 앞에서 숨을 고르면 생각도 조금 흐려지며 가벼워집니다. 아무것도 하지 않는 시간도 당신의 하루입니다.",
    "cheer_ko": "아무것도 하지 않는 시간도 당신의 하루입니다."
  },
  {
    "id": "11",
    "category": "rest",
    "title_ko": "멀리 탑이 보이는 강",
    "title_en": "River with a Distant Tower",
    "artist_ko": "카미유 코로",
    "artist_en": "Camille Corot",
    "artist_life": "1796–1875",
    "year_ko": "1865",
    "museum_ko": "메트로폴리탄 미술관(뉴욕)",
    "accession_number": "11.45.4",
    "source_url": "https://www.metmuseum.org/art/collection/search/435983",
    "image": "images/11-rest-corot-river-with-a-distant-tower.jpg",
    "image_width": 1600,
    "image_height": 1152,
    "curation_ko": "강과 하늘이 거의 같은 색입니다. 강가에 사람 몇 명이 서 있고 멀리 탑 하나가 보일 뿐, 그 사이는 대부분 비어 있습니다. 여백이 이렇게 마음을 편하게 하는구나 하고 배우게 되는 그림이에요. 오늘 하루도 조금 비워 두어도 괜찮습니다.",
    "cheer_ko": "여백이 마음을 편하게 합니다."
  },
  {
    "id": "12",
    "category": "rest",
    "title_ko": "사과와 앵초 화분이 있는 정물",
    "title_en": "Still Life with Apples and a Pot of Primroses",
    "artist_ko": "폴 세잔",
    "artist_en": "Paul Cézanne",
    "artist_life": "1839–1906",
    "year_ko": "1890년경",
    "museum_ko": "메트로폴리탄 미술관(뉴욕)",
    "accession_number": "51.112.1",
    "source_url": "https://www.metmuseum.org/art/collection/search/435882",
    "image": "images/12-rest-cezanne-still-life-apples-and-primroses.jpg",
    "image_width": 1600,
    "image_height": 1270,
    "curation_ko": "사과 몇 개와 앵초 화분 하나가 탁자 위에 놓여 있습니다. 세잔은 이 사과들을 앞에 두고 아주 오래 앉아 있었을 거예요. 서두르지 않고 한 사물을 오래 바라보는 일이 얼마나 귀한지 알려 줍니다. 지친 날에는 큰 계획 대신 이렇게 작은 것 하나를 천천히 봐 주세요.",
    "cheer_ko": "큰 계획 대신 작은 것 하나를 천천히."
  },
  {
    "id": "13",
    "category": "comfort",
    "title_ko": "붓꽃",
    "title_en": "Irises",
    "artist_ko": "빈센트 반 고흐",
    "artist_en": "Vincent van Gogh",
    "artist_life": "1853–1890",
    "year_ko": "1890",
    "museum_ko": "메트로폴리탄 미술관(뉴욕)",
    "accession_number": "58.187",
    "source_url": "https://www.metmuseum.org/art/collection/search/436528",
    "image": "images/13-comfort-vangogh-irises.jpg",
    "image_width": 1300,
    "image_height": 1031,
    "curation_ko": "생을 마치기 두 달쯤 전, 고흐는 요양원을 나와 파란 붓꽃 한 다발을 그렸습니다. 꽃병에 꽂힌 채로도 꽃은 저마다 다른 쪽을 바라보고 있어요. 마음이 무거운 날에는 유난히 이 파란색을 오래 보게 됩니다. 오늘은 이 꽃처럼 조금 비스듬히 서 있어도 괜찮습니다.",
    "cheer_ko": "비스듬히 피어도 꽃은 꽃입니다.",
    "slug": "irises"
  },
  {
    "id": "14",
    "category": "comfort",
    "title_ko": "뜨개질하는 젊은 여인",
    "title_en": "Young Woman Knitting",
    "artist_ko": "베르트 모리조",
    "artist_en": "Berthe Morisot",
    "artist_life": "1841–1895",
    "year_ko": "1883년경",
    "museum_ko": "메트로폴리탄 미술관(뉴욕)",
    "accession_number": "67.187.89",
    "source_url": "https://www.metmuseum.org/art/collection/search/437159",
    "image": "images/14-comfort-morisot-young-woman-knitting.jpg",
    "image_width": 1393,
    "image_height": 1162,
    "curation_ko": "한 여인이 정원 의자에 앉아 고개를 숙인 채 뜨개질을 합니다. 손끝만 부지런하고 마음은 천천히 가라앉는 시간이에요. 모리조는 늘 이런 조용한 순간을 곁에 두고 그렸습니다. 오늘 마음이 어지럽다면, 손을 조금 움직여 보는 것도 좋겠습니다.",
    "cheer_ko": "한 땀 한 땀, 오늘도 충분히 잘하고 있어요.",
    "slug": "morisot"
  },
  {
    "id": "15",
    "category": "joy",
    "title_ko": "꽃양귀비 들판(지베르니)",
    "title_en": "Poppy Field (Giverny)",
    "artist_ko": "클로드 모네",
    "artist_en": "Claude Monet",
    "artist_life": "1840–1926",
    "year_ko": "1890–91",
    "museum_ko": "시카고 미술관",
    "accession_number": "1922.4465",
    "source_url": "https://www.artic.edu/artworks/4783",
    "image": "images/15-joy-monet-poppy-field-giverny.jpg",
    "image_width": 1200,
    "image_height": 779,
    "curation_ko": "지베르니 언덕에 양귀비가 한꺼번에 피었습니다. 멀리 나무 몇 그루와 파란 하늘, 그 아래로 붉은 점들이 바람에 흔들려요. 기분이 좋은 날의 눈에는 세상이 정말 이렇게 밝게 보입니다. 오늘의 이 좋은 기운을 그대로 두고 하루를 걸어 보세요.",
    "cheer_ko": "오늘의 이 환한 기분, 오래 이어지길 바라요.",
    "slug": "poppy"
  },
  {
    "id": "16",
    "category": "joy",
    "title_ko": "시르크 페르낭도의 곡예사들",
    "title_en": "Acrobats at the Cirque Fernando (Francisca and Angelina Wartenberg)",
    "artist_ko": "오귀스트 르누아르",
    "artist_en": "Pierre-Auguste Renoir",
    "artist_life": "1841–1919",
    "year_ko": "1879",
    "museum_ko": "시카고 미술관",
    "accession_number": "1922.440",
    "source_url": "https://www.artic.edu/artworks/81558",
    "image": "images/16-joy-renoir-acrobats-cirque-fernando.jpg",
    "image_width": 1200,
    "image_height": 1605,
    "curation_ko": "공연을 마친 두 소녀가 관객에게 인사하러 나와 있습니다. 손에는 아직 공을 들고 있고, 얼굴에는 조금 긴장한 미소가 번져 있어요. 무대 위의 설렘이 그림 밖까지 그대로 전해집니다. 오늘 당신에게도 이런 두근거림이 찾아오길 바랍니다.",
    "cheer_ko": "떨리는 마음은 잘하고 있다는 증거예요.",
    "slug": "acrobats"
  },
  {
    "id": "17",
    "category": "cheer",
    "title_ko": "해바라기",
    "title_en": "Sunflowers",
    "artist_ko": "빈센트 반 고흐",
    "artist_en": "Vincent van Gogh",
    "artist_life": "1853–1890",
    "year_ko": "1887",
    "museum_ko": "메트로폴리탄 미술관(뉴욕)",
    "accession_number": "49.41",
    "source_url": "https://www.metmuseum.org/art/collection/search/436524",
    "image": "images/17-cheer-vangogh-sunflowers.jpg",
    "image_width": 1289,
    "image_height": 907,
    "curation_ko": "파리에서 만난 해바라기 한 무더기입니다. 노란 꽃잎이 서로 얽히고, 푸른 바탕 위에서 한껏 밝게 타오르고 있어요. 해바라기는 늘 같은 자리에서 해를 바라봅니다. 친구에게 전하고 싶은 말이 있다면, 이렇게 환한 노란색으로 대신해도 좋겠습니다.",
    "cheer_ko": "당신도 누군가에게는 해바라기 같은 사람입니다.",
    "slug": "sunflowers"
  },
  {
    "id": "18",
    "category": "cheer",
    "title_ko": "눈 덮인 소나무 위의 학",
    "title_en": "Cranes on snow-covered pine",
    "artist_ko": "가쓰시카 호쿠사이",
    "artist_en": "Katsushika Hokusai",
    "artist_life": "1760–1849",
    "year_ko": "1834년경",
    "museum_ko": "시카고 미술관",
    "accession_number": "1925.2331",
    "source_url": "https://www.artic.edu/artworks/21720",
    "image": "images/18-cheer-hokusai-cranes-on-snow-covered-pine.jpg",
    "image_width": 781,
    "image_height": 1700,
    "curation_ko": "눈을 가득 이고 있는 소나무 위에 학 한 마리가 서 있습니다. 학과 소나무는 오래 사는 것을 뜻해서 새해나 축하 자리에 자주 놓이던 그림이에요. 눈 아래에서도 가지는 푸르고, 학은 고개를 들어 앞을 봅니다. 힘든 시기를 지나는 사람에게 '오래, 건강하게'라는 말을 전하고 싶습니다.",
    "cheer_ko": "눈이 그친 자리에서도 당신의 가지는 푸릅니다.",
    "slug": "cranes"
  },
  {
    "id": "19",
    "category": "rest",
    "title_ko": "밀더미(여름의 끝)",
    "title_en": "Stacks of Wheat (End of Summer)",
    "artist_ko": "클로드 모네",
    "artist_en": "Claude Monet",
    "artist_life": "1840–1926",
    "year_ko": "1890–91",
    "museum_ko": "시카고 미술관",
    "accession_number": "1985.1103",
    "source_url": "https://www.artic.edu/artworks/64818",
    "image": "images/19-rest-monet-stacks-of-wheat-end-of-summer.jpg",
    "image_width": 1200,
    "image_height": 709,
    "curation_ko": "여름이 끝나 갈 무렵, 들판에 밀더미 두 개가 남아 있습니다. 해가 기울면서 그림자만 길게 늘어지고, 하늘은 분홍빛으로 물듭니다. 아무 일도 일어나지 않는 이 저녁이 참 좋습니다. 오늘은 이렇게 아무것도 하지 않는 시간을 스스로에게 허락해 주세요.",
    "cheer_ko": "아무 일 없는 저녁도 하루의 몫입니다.",
    "slug": "stacks"
  },
  {
    "id": "20",
    "category": "rest",
    "title_ko": "침실",
    "title_en": "The Bedroom",
    "artist_ko": "빈센트 반 고흐",
    "artist_en": "Vincent van Gogh",
    "artist_life": "1853–1890",
    "year_ko": "1889",
    "museum_ko": "시카고 미술관",
    "accession_number": "1926.417",
    "source_url": "https://www.artic.edu/artworks/28560",
    "image": "images/20-rest-vangogh-the-bedroom.jpg",
    "image_width": 1200,
    "image_height": 940,
    "curation_ko": "노란 침대 하나, 의자 둘, 창문과 그림 몇 점이 전부인 방입니다. 고흐는 이 방을 '단순한 색으로, 편안한 느낌이 나도록' 그렸다고 편지에 적었어요. 벽은 옅은 파랑, 바닥은 붉은색이라 방이 조금 기울어 보이지만 이상하게 마음은 놓입니다. 오늘은 이 방에 누워 있다고 생각하며 잠깐 쉬어 가세요.",
    "cheer_ko": "오늘만큼은 누워 있어도 괜찮아요.",
    "slug": "bedroom"
  },
  {
    "id": "21",
    "category": "anxious",
    "title_ko": "잔잔한 바다",
    "title_en": "The Calm Sea",
    "artist_ko": "귀스타브 쿠르베",
    "artist_en": "Gustave Courbet",
    "artist_life": "1819–1877",
    "year_ko": "1869",
    "museum_ko": "메트로폴리탄 미술관(뉴욕)",
    "accession_number": "29.100.566",
    "source_url": "https://www.metmuseum.org/art/collection/search/436005",
    "image": "images/21-anxious-courbet-the-calm-sea.jpg",
    "image_width": 1395,
    "image_height": 1137,
    "curation_ko": "물결이 거의 없는 바다입니다. 낮게 깔린 구름과 젖은 모래가 같은 회색으로 이어져서, 어디까지가 바다인지 잠시 헷갈립니다. 마음이 복잡할 때는 이런 낮은 수평선이 도움이 됩니다. 숨을 한 번 길게 내쉬고, 이 바다를 한참 바라보세요.",
    "cheer_ko": "파도가 잦아들 듯, 마음도 조금씩 가라앉습니다.",
    "slug": "calmsea"
  },
  {
    "id": "22",
    "category": "anxious",
    "title_ko": "수련 연못",
    "title_en": "Water Lily Pond",
    "artist_ko": "클로드 모네",
    "artist_en": "Claude Monet",
    "artist_life": "1840–1926",
    "year_ko": "1900",
    "museum_ko": "시카고 미술관",
    "accession_number": "1933.441",
    "source_url": "https://www.artic.edu/artworks/87088",
    "image": "images/22-anxious-monet-water-lily-pond.jpg",
    "image_width": 1200,
    "image_height": 1067,
    "curation_ko": "연못 위로 다리가 하나 놓여 있고, 수련 잎이 물을 덮고 있습니다. 물은 흐르지 않고 제자리에서 하늘을 비춥니다. 생각이 많아지는 날에는 이렇게 멈춰 있는 물을 보는 것만으로도 숨이 조금 편해집니다. 오늘의 걱정은 잠시 물 위에 띄워 두세요.",
    "cheer_ko": "생각은 물 위에 두고, 오늘은 물결만 보세요.",
    "slug": "lilypond"
  },
  {
    "id": "23",
    "category": "anxious",
    "title_ko": "녹턴: 푸른색과 금색 — 사우샘프턴의 물",
    "title_en": "Nocturne: Blue and Gold—Southampton Water",
    "artist_ko": "제임스 맥닐 휘슬러",
    "artist_en": "James McNeill Whistler",
    "artist_life": "1834–1903",
    "year_ko": "1872",
    "museum_ko": "시카고 미술관",
    "accession_number": "1900.52",
    "source_url": "https://www.artic.edu/artworks/56905",
    "image": "images/23-anxious-whistler-nocturne-southampton-water.jpg",
    "image_width": 1200,
    "image_height": 793,
    "curation_ko": "밤의 바다입니다. 배 한 척과 멀리 불빛 몇 개 말고는 아무것도 보이지 않아요. 휘슬러는 이렇게 어두운 화면에 '녹턴'이라는 음악의 이름을 붙였습니다. 눈을 감고 밤바다를 듣는 것 같은 그림입니다. 잠이 오지 않는 밤이라면 이 화면을 조용히 오래 두어도 좋겠습니다.",
    "cheer_ko": "어두운 밤도 소리 없이 지나갑니다.",
    "slug": "whistler"
  },
  {
    "id": "24",
    "category": "anxious",
    "title_ko": "미시마: 아침 안개",
    "title_en": "Mishima: Morning Mist (Mishima, asagiri), from the series Fifty-three Stations of the Tōkaidō",
    "artist_ko": "우타가와 히로시게",
    "artist_en": "Utagawa Hiroshige",
    "artist_life": "1797–1858",
    "year_ko": "1833–34년경",
    "museum_ko": "시카고 미술관",
    "accession_number": "1932.170",
    "source_url": "https://www.artic.edu/artworks/10926",
    "image": "images/24-anxious-hiroshige-mishima-morning-mist.jpg",
    "image_width": 1200,
    "image_height": 769,
    "curation_ko": "아침 안개 속으로 여행자들이 걸어갑니다. 앞사람의 등만 겨우 보이고, 신사의 도리이와 나무들은 안개에 반쯤 가려져 있어요. 안개는 걷히기 전까지는 답답하지만, 걷히면 그 뒤에 길이 있습니다. 오늘 마음이 뿌옇다면 조금만 더 기다려 보세요.",
    "cheer_ko": "안개는 지나가는 중입니다. 길은 그 뒤에 있어요.",
    "slug": "mishima"
  },
  {
    "id": "25",
    "category": "anxious",
    "title_ko": "물 주전자를 든 젊은 여인",
    "title_en": "Young Woman with a Water Pitcher",
    "artist_ko": "요하네스 페르메이르",
    "artist_en": "Johannes Vermeer",
    "artist_life": "1632–1675",
    "year_ko": "1662년경",
    "museum_ko": "메트로폴리탄 미술관(뉴욕)",
    "accession_number": "89.15.21",
    "source_url": "https://www.metmuseum.org/art/collection/search/437881",
    "image": "images/25-anxious-vermeer-young-woman-with-a-water-pitcher.jpg",
    "image_width": 1394,
    "image_height": 1566,
    "curation_ko": "여인이 창가에서 물 주전자를 들어 창밖을 봅니다. 아직 물을 따르지는 않았고, 그저 잠깐 멈춰 있는 순간이에요. 방 안에는 아침 빛이 가득하고 모든 것이 조용합니다. 마음이 어지러울 때는 이런 '멈춘 동작'을 보는 것이 좋습니다. 오늘은 서두르지 않아도 됩니다.",
    "cheer_ko": "잠깐 멈추는 것도 잘하는 일입니다.",
    "slug": "waterpitcher"
  },
  {
    "id": "26",
    "category": "lonely",
    "title_ko": "불을 쬐며 요리하는 농부 여인",
    "title_en": "Peasant Woman Cooking by a Fireplace",
    "artist_ko": "빈센트 반 고흐",
    "artist_en": "Vincent van Gogh",
    "artist_life": "1853–1890",
    "year_ko": "1885",
    "museum_ko": "메트로폴리탄 미술관(뉴욕)",
    "accession_number": "1984.393",
    "source_url": "https://www.metmuseum.org/art/collection/search/436531",
    "image": "images/26-lonely-vangogh-peasant-woman-cooking-by-a-fireplace.jpg",
    "image_width": 1108,
    "image_height": 1305,
    "curation_ko": "농부의 집, 벽난로 앞에서 여인이 냄비를 든 채 몸을 숙이고 있습니다. 방 안은 어둡고 불빛만 따뜻합니다. 고흐가 이 시절 그린 농민들은 늘 이렇게 고단하고, 또 이렇게 서로 가까웠어요. 누군가 그리운 밤에는 이런 불빛 하나가 문득 생각납니다.",
    "cheer_ko": "불빛 하나만 있어도 방은 따뜻합니다.",
    "slug": "peasantwoman"
  },
  {
    "id": "27",
    "category": "lonely",
    "title_ko": "잠든 하녀",
    "title_en": "A Maid Asleep",
    "artist_ko": "요하네스 페르메이르",
    "artist_en": "Johannes Vermeer",
    "artist_life": "1632–1675",
    "year_ko": "1656–57년경",
    "museum_ko": "메트로폴리탄 미술관(뉴욕)",
    "accession_number": "14.40.611",
    "source_url": "https://www.metmuseum.org/art/collection/search/437878",
    "image": "images/27-lonely-vermeer-a-maid-asleep.jpg",
    "image_width": 1397,
    "image_height": 1598,
    "curation_ko": "식탁에 앉은 하녀가 팔을 괴고 잠들었습니다. 그녀 뒤로는 다른 방이 열려 있고, 문 너머에서 빛이 들어옵니다. 누군가 들어오기를 기다리다 그대로 잠든 것 같은 방이에요. 오늘 외롭다면 잠깐 눈을 붙여도 좋습니다.",
    "cheer_ko": "기다리다 잠들어도 괜찮아요.",
    "slug": "maidasleep"
  },
  {
    "id": "28",
    "category": "lonely",
    "title_ko": "피아노 앞의 여인",
    "title_en": "Woman at the Piano",
    "artist_ko": "오귀스트 르누아르",
    "artist_en": "Pierre-Auguste Renoir",
    "artist_life": "1841–1919",
    "year_ko": "1875–76",
    "museum_ko": "시카고 미술관",
    "accession_number": "1937.1025",
    "source_url": "https://www.artic.edu/artworks/25825",
    "image": "images/28-lonely-renoir-woman-at-the-piano.jpg",
    "image_width": 1200,
    "image_height": 1494,
    "curation_ko": "젊은 여인이 피아노 앞에 앉아 악보를 봅니다. 파란 드레스가 방 안의 빛을 다 모은 것처럼 은은하게 빛나요. 무언가에 마음을 다 쓰는 사람의 옆모습은 조금 외롭고, 또 아름답습니다. 오늘은 혼자 있는 시간을 이렇게 가꿔 보세요.",
    "cheer_ko": "혼자인 시간도 당신을 채워 줍니다.",
    "slug": "pianowoman"
  },
  {
    "id": "29",
    "category": "lonely",
    "title_ko": "발코니에서",
    "title_en": "On a Balcony",
    "artist_ko": "메리 카사트",
    "artist_en": "Mary Cassatt",
    "artist_life": "1844–1926",
    "year_ko": "1878–79",
    "museum_ko": "시카고 미술관",
    "accession_number": "1938.18",
    "source_url": "https://www.artic.edu/artworks/26650",
    "image": "images/29-lonely-cassatt-on-a-balcony.jpg",
    "image_width": 1200,
    "image_height": 1562,
    "curation_ko": "햇볕이 내리쬐는 발코니에 앉아 여인이 책을 읽습니다. 앞에는 차가 놓여 있고, 뒤로는 파리 거리가 환히 보입니다. 카사트는 늘 여성의 조용한 하루를 이렇게 따뜻하게 그렸어요. 누군가 보고 싶은 날에는, 이 사람처럼 창가에 앉아 바깥을 바라보세요.",
    "cheer_ko": "누군가를 떠올리는 일은 마음이 살아 있다는 뜻이에요.",
    "slug": "balcony"
  },
  {
    "id": "30",
    "category": "lonely",
    "title_ko": "모자 가게",
    "title_en": "The Millinery Shop",
    "artist_ko": "에드가 드가",
    "artist_en": "Edgar Degas",
    "artist_life": "1834–1917",
    "year_ko": "1879–86",
    "museum_ko": "시카고 미술관",
    "accession_number": "1933.428",
    "source_url": "https://www.artic.edu/artworks/14572",
    "image": "images/30-lonely-degas-the-millinery-shop.jpg",
    "image_width": 1200,
    "image_height": 1090,
    "curation_ko": "모자 가게의 여주인이 밀짚모자를 들어 살펴봅니다. 유리창 너머로 다른 모자들이 벌을 서 있듯 놓여 있고, 방 안은 노란 빛입니다. 도시의 하루가 저마다의 방식으로 흘러갑니다. 외로운 날에도 누군가는 당신처럼 이렇게 무언가를 오래 바라보고 있습니다.",
    "cheer_ko": "당신의 하루도 어딘가에서 조용히 빛나고 있어요.",
    "slug": "millinery"
  },
  {
    "id": "31",
    "category": "newbeg",
    "title_ko": "아침 햇살 속 사위르의 초원",
    "title_en": "Sahurs Meadows in Morning Sun",
    "artist_ko": "알프레드 시슬레",
    "artist_en": "Alfred Sisley",
    "artist_life": "1839–1899",
    "year_ko": "1894",
    "museum_ko": "메트로폴리탄 미술관(뉴욕)",
    "accession_number": "1991.277.3",
    "source_url": "https://www.metmuseum.org/art/collection/search/437683",
    "image": "images/31-newbeg-sisley-sahurs-meadows-in-morning-sun.jpg",
    "image_width": 1244,
    "image_height": 984,
    "curation_ko": "아침 해가 막 뜬 초원입니다. 나무 그림자가 길게 누워 있고, 풀 사이로 분홍빛 꽃이 흩어져 있어요. 아직 아무 일도 시작되지 않은 시간이라 마음이 가볍습니다. 오늘 하루도 이렇게 가만히 열렸으면 좋겠습니다.",
    "cheer_ko": "오늘은 아직 아무 일도 일어나지 않았어요. 괜찮습니다.",
    "slug": "sahurs"
  },
  {
    "id": "32",
    "category": "newbeg",
    "title_ko": "사이프러스가 있는 밀밭",
    "title_en": "Wheat Field with Cypresses",
    "artist_ko": "빈센트 반 고흐",
    "artist_en": "Vincent van Gogh",
    "artist_life": "1853–1890",
    "year_ko": "1889",
    "museum_ko": "메트로폴리탄 미술관(뉴욕)",
    "accession_number": "1993.132",
    "source_url": "https://www.metmuseum.org/art/collection/search/436535",
    "image": "images/32-newbeg-vangogh-wheat-field-with-cypresses.jpg",
    "image_width": 1143,
    "image_height": 899,
    "curation_ko": "노란 밀밭과, 하늘로 치솟은 사이프러스 한 그루. 구름은 소용돌이치고 나무는 위로 뻗어 있습니다. 고흐는 이 나무의 아름다움을 이집트 오벨리스크에 견주어 말하기도 했어요. 새로 시작하려는 마음에는 이렇게 위로 뻗는 것이 필요합니다.",
    "cheer_ko": "위로 뻗어 보세요. 하늘은 늘 그 자리에 있습니다.",
    "slug": "wheatcypress"
  },
  {
    "id": "33",
    "category": "newbeg",
    "title_ko": "숲길",
    "title_en": "Woodland Road",
    "artist_ko": "마인데르트 홉스마",
    "artist_en": "Meyndert Hobbema",
    "artist_life": "1638–1709",
    "year_ko": "1670년경",
    "museum_ko": "메트로폴리탄 미술관(뉴욕)",
    "accession_number": "50.145.22",
    "source_url": "https://www.metmuseum.org/art/collection/search/436653",
    "image": "images/33-newbeg-hobbema-woodland-road.jpg",
    "image_width": 1394,
    "image_height": 1022,
    "curation_ko": "숲으로 난 길이 화면 가운데로 길게 이어집니다. 길 양옆으로 나무가 서 있고, 멀리 햇빛이 비치는 곳에 집이 보여요. 17세기 네덜란드 사람들은 이런 그림을 걸어 두고 길을 떠날 날을 상상했습니다. 오늘은 어디로든 한 걸음 내디뎌 보세요.",
    "cheer_ko": "길은 걸으면 생깁니다. 한 걸음이면 충분해요.",
    "slug": "woodlandroad"
  },
  {
    "id": "34",
    "category": "newbeg",
    "title_ko": "겨울 아침의 몽마르트르 대로",
    "title_en": "The Boulevard Montmartre on a Winter Morning",
    "artist_ko": "카미유 피사로",
    "artist_en": "Camille Pissarro",
    "artist_life": "1830–1903",
    "year_ko": "1897",
    "museum_ko": "메트로폴리탄 미술관(뉴욕)",
    "accession_number": "60.174",
    "source_url": "https://www.metmuseum.org/art/collection/search/437310",
    "image": "images/34-newbeg-pissarro-boulevard-montmartre-winter-morning.jpg",
    "image_width": 1152,
    "image_height": 926,
    "curation_ko": "겨울 아침, 파리의 대로가 막 깨어납니다. 사람과 마차가 줄지어 흐르고, 공기는 차갑고 맑습니다. 피사로는 호텔 창문에서 같은 거리를 아침, 낮, 밤으로 여러 번 그렸어요. 새로운 시작은 늘 이런 아침처럼 조금 시리게 시작됩니다. 오늘의 이 아침을 한 번 크게 들이마셔 보세요.",
    "cheer_ko": "오늘 아침은 아직 새것입니다.",
    "slug": "boulevard"
  },
  {
    "id": "35",
    "category": "newbeg",
    "title_ko": "생트아드레스의 해변",
    "title_en": "The Beach at Sainte-Adresse",
    "artist_ko": "클로드 모네",
    "artist_en": "Claude Monet",
    "artist_life": "1840–1926",
    "year_ko": "1867",
    "museum_ko": "시카고 미술관",
    "accession_number": "1933.439",
    "source_url": "https://www.artic.edu/artworks/14598",
    "image": "images/35-newbeg-monet-the-beach-at-sainte-adresse.jpg",
    "image_width": 1200,
    "image_height": 887,
    "curation_ko": "바닷가에 배 몇 척이 올라와 있고, 하늘은 구름으로 가득합니다. 화면의 절반이 하늘입니다. 넓은 하늘을 보고 있으면 마음의 자리도 조금 넓어집니다. 새로 무엇을 시작하기 전에 이런 하늘을 한 번 바라보세요.",
    "cheer_ko": "넓은 마음을 억지로 갖지 않아도 됩니다. 바라보기만 하세요.",
    "slug": "beach"
  },
  {
    "id": "36",
    "category": "vent",
    "title_ko": "가나가와 앞바다 큰 파도",
    "title_en": "Under the Wave off Kanagawa (Kanagawa oki nami ura), or The Great Wave",
    "artist_ko": "가쓰시카 호쿠사이",
    "artist_en": "Katsushika Hokusai",
    "artist_life": "1760–1849",
    "year_ko": "1830–33년경",
    "museum_ko": "시카고 미술관",
    "accession_number": "1925.3245",
    "source_url": "https://www.artic.edu/artworks/24645",
    "image": "images/36-vent-hokusai-under-the-wave-off-kanagawa.jpg",
    "image_width": 1200,
    "image_height": 823,
    "curation_ko": "거대한 파도가 배들을 집어삼킬 듯 솟아 있습니다. 그런데 파도 너머로 후지산은 아주 작고 조용합니다. 성난 마음은 이 파도와 같아서, 한참 치솟다가 이내 내려갑니다. 답답하면 이 파도에 마음을 한 번 실어 보내세요.",
    "cheer_ko": "파도는 지나갑니다. 산은 그대로 있습니다.",
    "slug": "wave"
  },
  {
    "id": "37",
    "category": "vent",
    "title_ko": "오하시 다리와 아타케의 소나기",
    "title_en": "Sudden Shower over Shin Ohashi Bridge and Atake (Ohashi Atake no yūdachi), from the series One Hundred Famous Views of Edo",
    "artist_ko": "우타가와 히로시게",
    "artist_en": "Utagawa Hiroshige",
    "artist_life": "1797–1858",
    "year_ko": "1857",
    "museum_ko": "시카고 미술관",
    "accession_number": "1925.3742",
    "source_url": "https://www.artic.edu/artworks/26545",
    "image": "images/37-vent-hiroshige-sudden-shower-shin-ohashi.jpg",
    "image_width": 998,
    "image_height": 1500,
    "curation_ko": "갑자기 쏟아진 소나기에 다리 위 사람들이 우산을 앞세우고 달립니다. 강은 회색으로 번지고, 빗금이 화면을 가로지릅니다. 답답한 공기는 이렇게 한 번 쏟아져 내려야 시원해집니다. 오늘 비를 만나거든 피하지 말고 잠깐 맞아 보세요.",
    "cheer_ko": "지금 내리는 비는 곧 그칩니다.",
    "slug": "shower"
  },
  {
    "id": "38",
    "category": "vent",
    "title_ko": "바다의 물기둥",
    "title_en": "Marine: The Waterspout",
    "artist_ko": "귀스타브 쿠르베",
    "artist_en": "Gustave Courbet",
    "artist_life": "1819–1877",
    "year_ko": "1870",
    "museum_ko": "메트로폴리탄 미술관(뉴욕)",
    "accession_number": "29.160.35",
    "source_url": "https://www.metmuseum.org/art/collection/search/436006",
    "image": "images/38-vent-courbet-marine-the-waterspout.jpg",
    "image_width": 1396,
    "image_height": 964,
    "curation_ko": "바다 위로 검은 구름과 물기둥이 매달려 있습니다. 곧 폭풍이 몰아칠 것 같은데, 화면은 오히려 숨이 트입니다. 화가 났을 때는 이렇게 큰 것 앞에서 잠깐 압도되는 것이 도움이 되기도 합니다. 오늘의 답답함을 이 바다에 잠시 맡겨 보세요.",
    "cheer_ko": "큰 바다 앞에서는 작은 일이 작아집니다.",
    "slug": "waterspout"
  },
  {
    "id": "39",
    "category": "vent",
    "title_ko": "아오스타 계곡: 눈보라와 산사태와 뇌우",
    "title_en": "Valley of Aosta: Snowstorm, Avalanche, and Thunderstorm",
    "artist_ko": "조지프 맬러드 윌리엄 터너",
    "artist_en": "Joseph Mallord William Turner",
    "artist_life": "1775–1851",
    "year_ko": "1836–37",
    "museum_ko": "시카고 미술관",
    "accession_number": "1947.513",
    "source_url": "https://www.artic.edu/artworks/109938",
    "image": "images/39-vent-turner-valley-of-aosta.jpg",
    "image_width": 1200,
    "image_height": 895,
    "curation_ko": "산사태가 계곡으로 쏟아지고, 하늘은 뇌우로 뒤덮였습니다. 터너는 이런 폭풍 속에서 자연이 이렇게 웅장하다면 사람은 얼마나 작은가를 그렸습니다. 화가 나서 가슴이 답답할 때는 이런 그림을 오래 보는 것도 방법입니다. 이 폭풍이 지나면 방이 환해집니다.",
    "cheer_ko": "폭풍이 지나간 자리는 유난히 맑습니다.",
    "slug": "aosta"
  },
  {
    "id": "40",
    "category": "vent",
    "title_ko": "구름",
    "title_en": "Clouds",
    "artist_ko": "토머스 콜",
    "artist_en": "Thomas Cole",
    "artist_life": "1801–1848",
    "year_ko": "1838년경",
    "museum_ko": "메트로폴리탄 미술관(뉴욕)",
    "accession_number": "2013.201",
    "source_url": "https://www.metmuseum.org/art/collection/search/21693",
    "image": "images/40-vent-cole-clouds.jpg",
    "image_width": 1384,
    "image_height": 1126,
    "curation_ko": "비어 있는 하늘에 구름 덩어리가 가득 피어 있습니다. 토머스 콜은 하늘을 그리려고 산에 올라 구름을 한 장씩 남겼습니다. 볼일이 없어도 구름을 보는 시간이 필요합니다. 답답한 날에는 창문을 열고 하늘을 한 번 올려다보세요.",
    "cheer_ko": "고개를 들어 하늘을 보면 숨이 조금 트입니다.",
    "slug": "clouds"
  }
];


/* ============================================================
   마음미술관 — 오늘의 그림 한 점
   정적 웹앱 (외부 서버·DB 없음). 데이터는 아래 CATEGORIES / ARTWORKS.
   ============================================================ */

(function () {
  "use strict";

  /* ── 아이콘 ───────────────────────────────────────────── */
  var ICONS = {
    rain:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M7 15a3.6 3.6 0 0 1-.3-7.2 4.8 4.8 0 0 1 9.2-.9A3.9 3.9 0 0 1 17 15"/>' +
      '<path d="M8.5 18.5 7.8 20M12 18.5 11.3 20M15.5 18.5 14.8 20"/></svg>',
    sun:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<circle cx="12" cy="12" r="4"/>' +
      '<path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4"/></svg>',
    heart:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M12 20s-7-4.4-7-9.2A3.9 3.9 0 0 1 12 8.3a3.9 3.9 0 0 1 7 2.5C19 15.6 12 20 12 20Z"/>' +
      '<path d="M9.2 12.2 11 14l3.8-3.6"/></svg>',
    moon:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M20 14.3A8.2 8.2 0 0 1 9.7 4a8.3 8.3 0 1 0 10.3 10.3Z"/>' +
      '<path d="M16.6 5.2 17 6.7M19.9 8.2l-1.4.4"/></svg>',
    cloud:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M7.2 16a3.5 3.5 0 0 1-.3-7 4.8 4.8 0 0 1 9.2-.8A3.6 3.6 0 0 1 17 16"/>' +
      '<path d="M8.4 19.4c1.1-1 2.3-1 3.4 0s2.3 1 3.4 0"/></svg>',
    candle:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M9.6 11h4.8v8.4H9.6z"/>' +
      '<path d="M12 11V8.2"/>' +
      '<path d="M12 8.2c1.5-1.3.3-3.4.3-3.4S10.5 6.9 12 8.2Z"/>' +
      '<path d="M7.4 19.4h9.2"/></svg>',
    sprout:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M12 20v-7.4"/>' +
      '<path d="M12 13.4c0-3.8 2.7-5.8 6.6-5.8 0 3.9-2.8 5.8-6.6 5.8Z"/>' +
      '<path d="M12 15.6c0-2.9-2.3-4.8-5.6-4.8 0 3 2.3 4.8 5.6 4.8Z"/>' +
      '<path d="M8.6 20h6.8"/></svg>',
    wind:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M3 8.2h8.6a2.9 2.9 0 1 0-2.9-2.9"/>' +
      '<path d="M3 12.4h12.4a2.9 2.9 0 1 1-2.9 2.9"/>' +
      '<path d="M3 16.6h6.2"/></svg>'
  };

  /* ── 짧은 응원 문구 (감정별 기본값) ────────────────────── */
  var CHEERS = {
    comfort: "힘든 날엔 이 그림 한 점 곁에 두고 잠깐 쉬어 가세요.",
    joy: "오늘의 좋은 기분이 오래 이어지길 바라요.",
    cheer: "서두르지 않아도 괜찮아요. 꽃은 자기 계절에 핍니다.",
    rest: "잠깐 숨을 고르고, 오늘 하루는 조금 비워 두어도 괜찮아요.",
    anxious: "지금의 이 마음도 지나갑니다. 조금만 천천히 숨을 쉬어 보세요.",
    lonely: "혼자인 저녁에도 이 그림 한 점이 곁에 있어 드릴게요.",
    newbeg: "한 걸음이면 충분해요. 오늘은 아직 새것입니다.",
    vent: "답답한 마음은 여기 두고, 시원한 바람 한 번 쐬고 오세요."
  };

  var WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"];

  var POSTCARD_KEY = "mindgallery.postcardClicks";

  /* ── 상태 ─────────────────────────────────────────────── */
  var state = { view: "home", category: null, index: 0, start: 0, step: 0 };
  var toastTimer = null;
  var today = null;

  var $ = function (id) { return document.getElementById(id); };

  var el = {
    home: $("screen-home"),
    art: $("screen-art"),
    moodList: $("mood-list"),
    category: $("art-category"),
    count: $("art-count"),
    image: $("art-image"),
    title: $("art-title"),
    artist: $("art-artist"),
    meta: $("art-meta"),
    curation: $("art-curation"),
    cheer: $("art-cheer"),
    credit: $("art-credit"),
    dayTag: $("art-day"),
    homeDay: $("home-day"),
    homeDayWord: $("home-day-word"),
    toast: $("toast"),
    modal: $("postcard-modal"),
    modalClose: $("btn-modal-close")
  };

  /* ── 도우미 ───────────────────────────────────────────── */
  function byCategory(key) {
    return ARTWORKS.filter(function (a) { return a.category === key; });
  }

  function categoryOf(key) {
    return CATEGORIES.filter(function (c) { return c.key === key; })[0];
  }

  /* ── 오늘 날짜 (한국 시간 기준) ────────────────────────── */
  function readToday() {
    var y, m, d, wd;
    try {
      var parts = new Intl.DateTimeFormat("en-CA", {
        timeZone: "Asia/Seoul",
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
      }).format(new Date());
      var seg = parts.split("-");
      y = parseInt(seg[0], 10);
      m = parseInt(seg[1], 10);
      d = parseInt(seg[2], 10);
    } catch (e) {
      var now = new Date();
      y = now.getFullYear();
      m = now.getMonth() + 1;
      d = now.getDate();
    }
    var utc = Date.UTC(y, m - 1, d);
    wd = new Date(utc).getUTCDay();
    return {
      y: y,
      m: m,
      d: d,
      wd: wd,
      label: m + "월 " + d + "일",
      longLabel: m + "월 " + d + "일 " + WEEKDAYS[wd] + "요일",
      days: Math.floor(utc / 86400000)
    };
  }

  // 감정 순번 (감정마다 조금씩 다른 자리에서 시작하도록 더해 줌)
  function indexOfCategory(catKey) {
    for (var i = 0; i < CATEGORIES.length; i++) {
      if (CATEGORIES[i].key === catKey) return i;
    }
    return 0;
  }

  // 그날(days = 1970-01-01부터 센 일수)에 첫 그림이 되는 인덱스
  function startForDays(catKey, days) {
    var list = byCategory(catKey);
    if (!list.length) return 0;
    var n = list.length;
    return ((((days + indexOfCategory(catKey)) % n) + n) % n);
  }

  // 오늘 하루 동안, 각 감정의 첫 그림이 되는 인덱스
  function startIndexOf(catKey) {
    var days = today ? today.days : readToday().days;
    return startForDays(catKey, days);
  }

  function summarize(text, max) {
    max = max || 110;
    var sentences = text.match(/[^.!?。]*[.!?。]/g) || [text];
    var out = "";
    for (var i = 0; i < sentences.length; i++) {
      if (out && (out + sentences[i]).length > max) break;
      out += sentences[i];
    }
    out = out.trim();
    return out || text.slice(0, max);
  }

  function showToast(message, hold) {
    el.toast.textContent = message;
    el.toast.classList.add("is-visible");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.toast.classList.remove("is-visible");
    }, hold || 2600);
  }

  function scrollTop() {
    window.scrollTo(0, 0);
  }

  /* ── 화면 1 : 감정 카드 ───────────────────────────────── */
  function renderMoods() {
    var frag = document.createDocumentFragment();
    CATEGORIES.forEach(function (cat) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "mood mood--" + cat.key;
      btn.dataset.key = cat.key;
      btn.setAttribute(
        "aria-label",
        cat.num + " " + cat.label + " — " + cat.hint
      );
      btn.innerHTML =
        '<span class="mood__icon">' + (ICONS[cat.icon] || ICONS.sun) + "</span>" +
        '<span class="mood__body">' +
        '<span class="mood__label"><span class="mood__num">' + cat.num + "</span>" + cat.label + "</span>" +
        '<span class="mood__hint">' + cat.hint + "</span>" +
        "</span>" +
        '<span class="mood__arrow" aria-hidden="true">→</span>';
      btn.addEventListener("click", function () { openCategory(cat.key); });
      frag.appendChild(btn);
    });
    el.moodList.appendChild(frag);
  }

  /* ── 화면 2 : 작품 그리기 ─────────────────────────────── */
  function renderArtwork() {
    var list = byCategory(state.category);
    var art = list[state.index];
    var cat = categoryOf(state.category);

    el.category.textContent = cat.num + " " + cat.label;
    el.count.textContent = (state.step + 1) + " / " + list.length;

    if (el.dayTag) {
      el.dayTag.textContent = (today ? today.label : "") + " 오늘의 그림";
    }

    el.image.alt = art.title_ko + " — " + art.artist_ko + ", " + art.year_ko;
    el.image.width = art.image_width || 1600;
    el.image.height = art.image_height || 1600;
    el.image.src = art.image; 
    el.image.classList.add("is-loading");

    el.title.textContent = art.title_ko;
    el.artist.textContent = art.artist_ko + " · " + art.year_ko;
    el.meta.textContent =
      art.museum_ko + (art.accession_number ? " · 소장번호 " + art.accession_number : "");

    el.curation.textContent = art.curation_ko;

    if (el.cheer) {
      el.cheer.textContent = art.cheer_ko || CHEERS[art.category] || "";
    }

    el.credit.innerHTML =
      "《" + art.title_en + "》, " + art.artist_en + " (" + art.artist_life + "), " +
      art.museum_ko + ". 이미지 CC0 퍼블릭 도메인 · " +
      '<a href="' + art.source_url + '" target="_blank" rel="noopener noreferrer">작품 정보 보기</a>';

    document.title = art.title_ko + " — 마음미술관";

    // 같은 감정의 다음 작품 미리 불러오기
    var next = list[(state.start + state.step + 1) % list.length];
    if (next && next.id !== art.id) {
      var pre = new Image();
      pre.src = next.image;
    }
  }

  /* ── 화면 전환 ────────────────────────────────────────── */
  function pushHistory(hash) {
    try { history.pushState({ mg: hash }, "", hash ? "#" + hash : "#"); } catch (e) { /* file:// 등 */ }
  }

  function showHome(opts) {
    opts = opts || {};
    state.view = "home";
    el.art.hidden = true;
    el.home.hidden = false;
    el.home.classList.add("is-active");
    document.title = "마음미술관 — 오늘의 그림 한 점";
    scrollTop();
    if (opts.push !== false) pushHistory("");
    if (opts.focusFirst) {
      var first = el.moodList.querySelector(".mood");
      if (first) first.focus();
    }
  }

  function openCategory(key, opts) {
    opts = opts || {};
    state.category = key;
    state.start = startIndexOf(key);
    state.step = 0;
    state.index = state.start;
    state.view = "art";
    el.home.hidden = true;
    el.art.hidden = false;
    renderArtwork();
    scrollTop();
    if (opts.push !== false) pushHistory(key);
    el.title.focus({ preventScroll: true });
  }

  function nextArtwork() {
    var list = byCategory(state.category);
    state.step = (state.step + 1) % list.length;
    state.index = (state.start + state.step) % list.length;
    renderArtwork();
    scrollTop();
    showToast("같은 마음의 다른 그림을 보여 드릴게요", 1800);
  }

  /* ── 공유 / 복사 ──────────────────────────────────────── */
  function buildShareText(art) {
    return [
      "「" + art.title_ko + "」 · " + art.artist_ko + ", " + art.year_ko,
      art.museum_ko,
      "",
      summarize(art.curation_ko, 110),
      "",
      art.cheer_ko || CHEERS[art.category],
      "",
      "— 마음미술관, 오늘의 그림 한 점"
    ].join("\n");
  }

  function legacyCopy(text) {
    try {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.top = "-9999px";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      ta.setSelectionRange(0, text.length);
      var ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    } catch (e) {
      return false;
    }
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(
        function () { return true; },
        function () { return legacyCopy(text); }
      );
    }
    return Promise.resolve(legacyCopy(text));
  }

  function handleShare() {
    var art = byCategory(state.category)[state.index];
    var text = buildShareText(art);
    var data = { title: "마음미술관 · " + art.title_ko, text: text };

    if (navigator.share && (!navigator.canShare || navigator.canShare(data))) {
      navigator.share(data).then(
        function () { showToast("응원 메시지를 보냈어요"); },
        function (err) {
          if (err && err.name === "AbortError") return;
          copyFallback(text);
        }
      );
      return;
    }
    copyFallback(text);
  }

  function copyFallback(text) {
    copyText(text).then(function (ok) {
      showToast(
        ok
          ? "응원 메시지를 복사했어요. 친구에게 붙여넣어 보세요"
          : "복사하지 못했어요. 화면의 글을 길게 눌러 복사해 주세요",
        3000
      );
    });
  }

  /* ── 엽서 안내 모달 ───────────────────────────────────── */
  function openPostcard() {
    var n = 0;
    try {
      n = parseInt(localStorage.getItem(POSTCARD_KEY) || "0", 10) + 1;
      localStorage.setItem(POSTCARD_KEY, String(n));
    } catch (e) { n = 1; }
    // 4단계 반응 테스트용 기록 (콘솔에서 확인 가능)
    console.info("[마음미술관] 고화질 엽서·배경화면 버튼 클릭 누적:", n);
    el.modal.hidden = false;
    el.modalClose.focus();
  }

  function closePostcard() {
    el.modal.hidden = true;
    $("btn-postcard").focus();
  }

  /* ── 이벤트 연결 ──────────────────────────────────────── */
  function bind() {
    $("btn-back").addEventListener("click", function () { showHome({}); });
    $("btn-home").addEventListener("click", function () { showHome({}); });
    $("btn-next").addEventListener("click", nextArtwork);
    $("btn-share").addEventListener("click", handleShare);
    $("btn-postcard").addEventListener("click", openPostcard);
    el.modalClose.addEventListener("click", closePostcard);

    el.modal.addEventListener("click", function (e) {
      if (e.target === el.modal) closePostcard();
    });

    el.image.addEventListener("load", function () {
      el.image.classList.remove("is-loading");
    });
    el.image.addEventListener("error", function () {
      el.image.classList.remove("is-loading");
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        if (!el.modal.hidden) { closePostcard(); return; }
        if (state.view === "art") showHome({ push: false, focusFirst: true });
        return;
      }
      if (el.modal.hidden === false) return;
      if (state.view === "art" && (e.key === "ArrowRight" || e.key === "n")) {
        nextArtwork();
      }
    });

    window.addEventListener("popstate", function () {
      if (state.view === "art") showHome({ push: false, focusFirst: true });
    });
  }

  /* ── 시작 ─────────────────────────────────────────────── */
  function init() {
    today = readToday();
    renderMoods();
    bind();

    if (el.homeDay && today) {
      el.homeDay.textContent = today.longLabel;
    }

    // 딥링크(#comfort)로 들어온 경우 바로 열기
    var hash = decodeURIComponent((location.hash || "").replace("#", ""));
    if (hash && categoryOf(hash)) {
      openCategory(hash, { push: false });
    } else {
      showHome({ push: false });
    }

    // 4단계 반응 테스트용 통계 확인 창구
    window.mindGallery = {
      stats: function () {
        var n = 0;
        try { n = parseInt(localStorage.getItem(POSTCARD_KEY) || "0", 10); } catch (e) {}
        return {
          postcardClicks: n,
          artworks: ARTWORKS.length,
          categories: CATEGORIES.length,
          today: today,
          starts: CATEGORIES.reduce(function (acc, c) {
            acc[c.key] = startIndexOf(c.key);
            return acc;
          }, {}),
          current: function () {
            var list = state.category ? byCategory(state.category) : [];
            return {
              view: state.view,
              category: state.category,
              step: state.step,
              index: state.index,
              id: list[state.index] ? list[state.index].id : null,
              title: list[state.index] ? list[state.index].title_ko : null,
              image: list[state.index] ? list[state.index].image : null
            };
          }
        };
      },
      state: function () { return window.mindGallery.stats().current(); },
      open: openCategory,
      // 날짜 회전 검증용: 임의의 일수에 대한 첫 작품 인덱스
      startForDays: startForDays,
      startsForDays: function (days) {
        return CATEGORIES.reduce(function (acc, c) {
          acc[c.key] = startForDays(c.key, days);
          return acc;
        }, {});
      }
    };
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
