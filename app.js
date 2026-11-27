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
    "curation_ko": "이 그림은 고흐가 생을 마치기 두 달쯤 전에 그린 장미예요. 꽃은 흐드러지게 피었는데 색은 오히려 담담하고, 초록 바탕 위에 하얀 꽃이 조용히 놓여 있습니다. 마음이 지칠 때는 환하게 웃어 주는 그림보다 이렇게 곁에 가만히 앉아 주는 그림이 더 낫더라고요. 오늘은 이 장미 앞에서 아무것도 하지 않아도 괜찮습니다."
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
    "curation_ko": "두 소녀가 피아노 한 대에 나란히 앉아 악보를 봅니다. 손은 아직 건반 위에서 서툴게 겹쳐 있고, 방 안은 햇빛과 천으로 포근합니다. 무언가를 잘하려고 애쓰는 사람의 옆모습은 늘 따뜻해 보여요. 잘하지 못해도 괜찮다고, 같이 앉아 있으면 된다고 이 그림이 말해 주는 것 같습니다."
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
    "curation_ko": "엄마가 아이의 발을 물그릇에 담아 씻겨 줍니다. 수건 하나, 물그릇 하나가 전부인 방 안에서 두 사람은 아주 가까이 있습니다. 위로는 거창한 말이 아니라 이렇게 손끝으로 오는구나 싶어요. 오늘은 누군가에게 씻기듯 돌봄을 받아도 괜찮은 하루였으면 합니다."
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
    "curation_ko": "빨간 모자를 쓴 소녀와, 꽃으로 장식한 모자를 쓴 어린아이가 테라스에 나란히 섰습니다. 소녀의 무릎 앞에는 알록달록한 바구니가 놓여 있고, 뒤로는 꽃나무와 강이 환하게 이어집니다. 이 그림을 보고 있으면 이유 없이 기분이 좋았던 날이 떠오릅니다. 오늘의 좋은 기분은 이 빨간 모자처럼 그냥 쓰고 나가 보세요."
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
    "curation_ko": "바람이 부는 날의 바다입니다. 절벽 위 두 사람의 옷이 바람에 밀리고, 파도는 자잘한 붓질로 반짝입니다. 설렘이란 늘 이런 바람 같은 것이라서, 붙잡으려 하면 사라지고 서 있으면 온몸에 닿습니다. 오늘 그 바람을 한 번 크게 들이마셔 보세요."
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
    "curation_ko": "알레의 봄, 과수원 나무들이 한꺼번에 꽃을 피웠습니다. 겨울 내내 앙상하던 가지에서 이렇게 많은 꽃이 나왔다는 게 신기할 정도예요. 힘든 시간을 지나는 친구에게 '다시 피어난다'는 말을 전하고 싶다면 이 그림이 좋겠습니다. 꽃은 서두르지 않고 자기 계절에 핍니다."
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
    "curation_ko": "아이가 아버지 쪽으로 첫걸음을 내딛습니다. 아버지는 무릎을 굽히고 두 팔을 벌린 채 기다리고 있어요. 넘어져도 괜찮다는 듯이요. 힘내라고 말해 주고 싶은 사람이 있다면, 이 그림처럼 팔을 벌리고 기다려 주는 것만으로 충분할지도 모릅니다."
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
    "curation_ko": "두 사람이 해 질 무렵 숲길에 서서 달을 봅니다. 한 사람은 지팡이를 짚고, 다른 사람이 그의 어깨에 팔을 두르고 있어요. 말은 없지만 함께 있다는 것이 그대로 느껴집니다. 지금 힘든 친구에게 필요한 건 조언이 아니라 이렇게 옆에 서 있어 주는 일일지도 모르겠습니다."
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
    "curation_ko": "물 위에 수련이 떠 있고, 하늘이 물속에 한 번 더 있습니다. 위아래 경계가 흐려져서 어디가 물이고 어디가 하늘인지 잊게 됩니다. 잠깐 이 그림 앞에서 숨을 고르면 생각도 조금 흐려지며 가벼워집니다. 아무것도 하지 않는 시간도 당신의 하루입니다."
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
    "curation_ko": "강과 하늘이 거의 같은 색입니다. 강가에 사람 몇 명이 서 있고 멀리 탑 하나가 보일 뿐, 그 사이는 대부분 비어 있습니다. 여백이 이렇게 마음을 편하게 하는구나 하고 배우게 되는 그림이에요. 오늘 하루도 조금 비워 두어도 괜찮습니다."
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
    "curation_ko": "사과 몇 개와 앵초 화분 하나가 탁자 위에 놓여 있습니다. 세잔은 이 사과들을 앞에 두고 아주 오래 앉아 있었을 거예요. 서두르지 않고 한 사물을 오래 바라보는 일이 얼마나 귀한지 알려 줍니다. 지친 날에는 큰 계획 대신 이렇게 작은 것 하나를 천천히 봐 주세요."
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
      '<path d="M16.6 5.2 17 6.7M19.9 8.2l-1.4.4"/></svg>'
  };

  /* ── 짧은 응원 문구 (감정별) ───────────────────────────── */
  var CHEERS = {
    comfort: "힘든 날엔 이 그림 한 점 곁에 두고 잠깐 쉬어 가세요.",
    joy: "오늘의 좋은 기분이 오래 이어지길 바라요.",
    cheer: "서두르지 않아도 괜찮아요. 꽃은 자기 계절에 핍니다.",
    rest: "잠깐 숨을 고르고, 오늘 하루는 조금 비워 두어도 괜찮아요."
  };

  var POSTCARD_KEY = "mindgallery.postcardClicks";

  /* ── 상태 ─────────────────────────────────────────────── */
  var state = { view: "home", category: null, index: 0 };
  var toastTimer = null;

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
    credit: $("art-credit"),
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
      btn.className = "mood";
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
    el.count.textContent = (state.index + 1) + " / " + list.length;

    el.image.alt = art.title_ko + " — " + art.artist_ko + ", " + art.year_ko;
    el.image.src = art.image;

    el.title.textContent = art.title_ko;
    el.artist.textContent = art.artist_ko + " · " + art.year_ko;
    el.meta.textContent =
      art.museum_ko + (art.accession_number ? " · 소장번호 " + art.accession_number : "");

    el.curation.textContent = art.curation_ko;

    el.credit.innerHTML =
      "《" + art.title_en + "》, " + art.artist_en + " (" + art.artist_life + "), " +
      art.museum_ko + ". 이미지 CC0 퍼블릭 도메인 · " +
      '<a href="' + art.source_url + '" target="_blank" rel="noopener noreferrer">작품 정보 보기</a>';

    document.title = art.title_ko + " — 마음미술관";

    // 같은 감정의 다음 작품 미리 불러오기
    var next = list[(state.index + 1) % list.length];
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
    state.index = 0;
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
    state.index = (state.index + 1) % list.length;
    el.image.classList.add("is-loading");
    renderArtwork();
    var done = function () { el.image.classList.remove("is-loading"); };
    if (el.image.decode) {
      el.image.decode().then(done).catch(done);
    } else {
      el.image.addEventListener("load", done, { once: true });
    }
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
      CHEERS[art.category],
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

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        if (!el.modal.hidden) { closePostcard(); return; }
        if (state.view === "art") showHome({ push: false, focusFirst: true });
      }
    });

    window.addEventListener("popstate", function () {
      if (state.view === "art") showHome({ push: false, focusFirst: true });
    });
  }

  /* ── 시작 ─────────────────────────────────────────────── */
  function init() {
    renderMoods();
    bind();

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
        return { postcardClicks: n, artworks: ARTWORKS.length };
      }
    };
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
