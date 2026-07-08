    const projects = [
      {
        title:'NOLL / Brand & Web',
        label:'NOLL',
        type:'케이스 스터디',
        year:'2026',
        role:'브랜드 기획 · 웹 디자인 · 아트디렉션',
        tools:'Figma · HTML · CSS · AI 이미지 툴',
        description:'가상 니치 향수 브랜드 NOLL — 브랜드가 없는 상태에서 시작해 콘셉트 정의, 비주얼 시스템, 웹 UI 설계, 실제 동작하는 웹사이트 구현까지 혼자 끌고 간 케이스 스터디입니다.',
        mobileDesc:'아무것도 없는 상태에서 시작한 가상 니치 향수 브랜드. 콘셉트 정의부터 실제로 동작하는 웹사이트까지 혼자 완성한 케이스 스터디입니다.',
        mAccent:'#c9b28e',
        thumbnail:'assets/outcome-noll-laptop-mockup.webp',
        mobileGallery:[
          'assets/noll-brand-05-product-lineup.webp',
          'assets/noll-brand-06-dusk-mood.webp',
          'assets/key-screen-01-home.webp',
          'assets/key-screen-03-detail.webp'
        ],
        highlights:[
          '브랜드가 없는 상태에서 콘셉트 정의부터 시작',
          '라이트 · 다크 버전을 모두 제작한 뒤 다크 버전으로 최종 확정',
          'Figma 시안부터 실제 동작하는 웹사이트 구현까지 단독 진행'
        ],
        colorA:'#e8edf4', colorB:'#8ea5c7', caseStudy:true, liveLink:'noll-site/index.html'
      },
      {
        title:'약속 / Medicine Pickup App',
        label:'약속',
        type:'Mobile App UI Prototype',
        year:'2026',
        role:'서비스 기획 · 모바일 UI 디자인 · HTML/CSS/JS 프로토타입',
        tools:'Figma · HTML · CSS · JavaScript · AI',
        description:'위치 기반 약국 보유 약 확인부터 증상별 약 찾기, 약국 리워드, 장바구니, 픽업 예약까지 이어지는 메디신 딜리버리 서비스 앱 프로젝트입니다.',
        mobileDesc:'약국마다 다른 가격, 가봐야 아는 재고. 방문 전에 미리 확인하고 픽업 예약까지 끝내는 약국 앱을 기획하고 디자인했습니다.',
        mAccent:'#96c4a4',
        colorA:'#f2f8ef',
        colorB:'#4f8f63',
        thumbnail:'assets/app-ui/02-search.webp',
        yakCase:true,
        tags:['Mobile App','Medicine Pickup','Service UX'],
        highlights:['위치 기반 약국 탐색과 픽업 예약 흐름 설계','증상별 약 찾기와 카테고리별 리스트 구조화','약국 리워드·장바구니·이용내역까지 연결되는 앱 경험 구성'],
        draftGroups: [
          {
            id: 'figma',
            section: 'Figma 시안',
            tag: '01',
            note: '배달의민족·요기요 등 배달앱 UI를 레퍼런스로 피그마에서 직접 설계한 초안입니다. 홈부터 검색·주변 약국·예약까지 전체 플로우를 커버했습니다.',
            reason: '이 시안을 베이스로 AI 툴에 입력해 UI 완성도와 비주얼을 전반적으로 보강했습니다.',
            screens: [
              { src:'assets/process-draft/app-drafts/v1/v1-01-home-main.png',          label:'홈 메인' },
              { src:'assets/process-draft/app-drafts/v1/v1-02-home-search-popup.png',  label:'홈 검색 팝업' },
              { src:'assets/process-draft/app-drafts/v1/v1-03-location-setting.png',   label:'위치 설정' },
              { src:'assets/process-draft/app-drafts/v1/v1-04-search-autocomplete.png',label:'검색 자동완성' },
              { src:'assets/process-draft/app-drafts/v1/v1-05-nearby-pharmacy.png',    label:'주변 약국' },
              { src:'assets/process-draft/app-drafts/v1/v1-06-pharmacy-select.png',    label:'약국 선택' },
              { src:'assets/process-draft/app-drafts/v1/v1-07-filter-modal.png',       label:'필터 모달' },
              { src:'assets/process-draft/app-drafts/v1/v1-08-filter-change.png',      label:'필터 변경' }
            ]
          },
          {
            id: 'ai-redesign',
            section: 'AI Redesign',
            tag: '02',
            note: 'Figma 시안을 AI 디자인 툴에 입력해 재해석·보강한 결과물입니다. 동일한 플로우를 AI가 어떻게 다르게 해석하는지 비교해볼 수 있습니다.',
            reason: 'AI 툴을 단순한 보조 수단이 아닌 리디자인 파트너로 활용한 작업 방식을 보여드립니다.',
            screens: [
              { src:'assets/process-draft/app-drafts/v2/v2-01-home.png',               label:'홈' },
              { src:'assets/process-draft/app-drafts/v2/v2-02-search-main.png',        label:'검색 메인' },
              { src:'assets/process-draft/app-drafts/v2/v2-03-search-suggest.png',     label:'검색 추천' },
              { src:'assets/process-draft/app-drafts/v2/v2-04-ingredient-compare.png', label:'성분 비교' },
              { src:'assets/process-draft/app-drafts/v2/v2-05-nearby-pharmacy.png',    label:'주변 약국' },
              { src:'assets/process-draft/app-drafts/v2/v2-06-pharmacy-detail.png',    label:'약국 상세' },
              { src:'assets/process-draft/app-drafts/v2/v2-07-sort-filter.png',        label:'정렬 · 필터' },
              { src:'assets/process-draft/app-drafts/v2/v2-08-location-setting.png',   label:'위치 설정' },
              { src:'assets/process-draft/app-drafts/v2/v2-09-pickup-reserve.png',     label:'픽업 예약' }
            ]
          }
        ]
      },
      {
        title:'NÉROLIA / Detail Page',
        label:'NEROLIA',
        type:'Concept Detail Page',
        year:'2025',
        role:'기획 · AI 이미지 디렉션 · 상세페이지 디자인 · 카피라이팅',
        tools:'ChatGPT · ImageFX · Photoshop · Lightroom · Figma',
        description:'존재하지 않는 고체형 퍼퓸 탈취제 브랜드 NÉROLIA를 새로 만들고, 그 브랜드의 첫 상세페이지를 완성까지 구현한 프로젝트입니다. "향으로 기억되는 공간"이라는 한 줄의 콘셉트에서 출발해, 실제 커머스에 올려도 될 완성도의 페이지로 마무리했습니다.',
        mobileDesc:'"향으로 기억되는 공간" — 존재하지 않는 퍼퓸 탈취제 브랜드를 만들고, AI와 협업해 커머스 수준의 상세페이지로 완성했습니다.',
        mAccent:'#e0c47c',
        thumbnail:'assets/nerolia-detail-preview-top.webp',
        detailImage:'assets/nerolia-detail-preview-top.webp',
        fullImage:'assets/nerolia-detail-full-stitched.webp',
        colorA:'#fff4cf', colorB:'#e2b84f',
        tags:['AI Collaboration','Detail Page','E-Commerce'],
        highlights:['ChatGPT · ImageFX 등 AI 툴과 전 과정 협업','가상 브랜드 콘셉트 설정부터 카피라이팅 직접 기획','제품 USP 3가지 구조화 · 향 노트와 사용 장면 중심 스토리'],
        caseWindowId:'neroliaCaseWindow'
      },
      {
        title:'Teddy Bear / Detail Renewal',
        label:'TEDDY',
        type:'E-Commerce Detail Renewal',
        year:'2025',
        role:'상세페이지 리뉴얼 기획 · 정보 구조화 · 커머스 레이아웃 · 100% 단독 작업',
        tools:'Photoshop · Illustrator · Figma · AI 이미지 툴',
        description:'프로야구 선수 테디베어 굿즈 상세페이지를 리뉴얼한 프로젝트입니다. 기존 상세페이지의 정보 흐름과 비주얼 톤을 재정비해, 팬 굿즈의 매력과 구매 포인트가 더 직관적으로 전달되도록 구성했습니다.',
        mobileDesc:'프로야구 테디베어 굿즈 상세페이지 리뉴얼. 정보 구조와 비주얼 톤을 다시 잡아, 구매 포인트가 가장 먼저 읽히도록 만들었습니다.',
        mAccent:'#a9c4e6',
        thumbnail:'assets/after-detail/after-01.png',
        detailImage:'assets/after-detail/after-01.png',
        fullImage:'assets/teddy-detail-after-full.png',
        beforeImages:[
          'assets/before-detail/before-01.png',
          'assets/before-detail/before-02.png',
          'assets/before-detail/before-03.png'
        ],
        afterImages:[
          'assets/after-detail/after-01.png',
          'assets/after-detail/after-02.png',
          'assets/after-detail/after-03.png'
        ],
        colorA:'#eaf2fb', colorB:'#7da7d9',
        tags:['실무 프로젝트', 'Detail Renewal','Goods','Layout'],
        highlights:[
          '국내 프로야구 팬층의 젊어진 소비 흐름을 반영해 톤앤매너와 비주얼 무드를 보다 트렌디하게 재정리',
          '텍스트 중심의 기존 구성에서 벗어나 핵심 정보·구매 포인트·스토리 메시지가 빠르게 읽히도록 정보 구조 재설계',
          'Before / After 비교 구성을 통해 기존 문제점과 리뉴얼 결과를 한눈에 확인할 수 있도록 보완',
          '선수 메시지·기부 스토리·QR 연동 콘텐츠 등 굿즈 경험 요소가 자연스럽게 이어지도록 화면 흐름 정리'
        ],
        afterImprovements:[
          '텍스트 위주 구성 → 핵심 메시지와 비주얼 중심 레이아웃으로 재정리',
          '분산된 정보 흐름 → 섹션별 우선순위를 재구성해 빠른 이해 유도',
          '단일 결과 강조 → Before / After 비교로 개선 포인트를 직관적으로 제시'
        ],
        caseWindowId:'teddyCaseWindow'
      },
      {
        title:'Baseball Goods / SNS Campaign',
        label:'SNS',
        type:'SNS 비주얼 캠페인',
        year:'2025',
        role:'SNS 기획 · 비주얼 디자인 · 굿즈 프로모션',
        tools:'Photoshop · Illustrator · Figma',
        description:'프로야구 선수 굿즈 증정 이벤트를 위한 인스타그램 프로모션 비주얼 세트입니다. 선수별 이슈와 구단 컬러를 활용해 모바일 피드에서 즉각 인식되는 캠페인 비주얼로 구성했습니다. 콘텐츠 기획부터 구도 설계, 디자인까지 단독으로 진행했습니다.',
        mobileDesc:'프로야구 굿즈 이벤트 인스타그램 캠페인. 선수별 이슈와 구단 컬러를 살려, 피드에서 바로 눈에 들어오는 비주얼 세트를 만들었습니다.',
        mAccent:'#d4a28d',
        thumbnail:'assets/sns-anhyeonmin-01.webp',
        gallery:[
          // 데스크톱 케이스 스터디와 동일한 순서 — 박해민 이벤트는 맨 뒤
          'assets/sns-anhyeonmin-01.webp','assets/sns-anhyeonmin-02.webp',
          'assets/sns-kimjuwon-01.webp','assets/sns-kimjuwon-02.webp',
          'assets/sns-gujawook-01.webp','assets/sns-gujawook-02.webp',
          'assets/sns-haemin-01.webp','assets/sns-haemin-02.webp','assets/sns-haemin-03.webp','assets/sns-haemin-04.webp'
        ],
        colorA:'#f4f7fb', colorB:'#596f91',
        tags:['실무 프로젝트', 'SNS Design','Event','Solo Work'],
        highlights:['선수별 구단 컬러와 이벤트 톤앤매너 분리','참여 방법 · 일정 · 경품 정보를 모바일 피드 구조에 맞게 설계','굿즈 이미지와 선수 이슈를 연결한 캠페인 세트 구성']
      }
    ];

    const photos = [
      {
            "title": "Photo 01",
            "category": "Nature",
            "album": "nature",
            "note": "직접 촬영·보정한 아카이브 이미지",
            "src": "assets/photos/photo-01.webp",
            "width": 1440,
            "height": 1080,
            "orientation": "landscape",
            "featured": true
      },
      {
            "title": "Photo 02",
            "category": "Interior",
            "album": "interior",
            "note": "직접 촬영·보정한 아카이브 이미지",
            "src": "assets/photos/photo-02.webp",
            "width": 1440,
            "height": 810,
            "orientation": "landscape",
            "featured": false
      },
      {
            "title": "Photo 03",
            "category": "City",
            "album": "city",
            "note": "직접 촬영·보정한 아카이브 이미지",
            "src": "assets/photos/photo-03.webp",
            "width": 811,
            "height": 1440,
            "orientation": "portrait",
            "featured": false
      },
      {
            "title": "Photo 04",
            "category": "Interior",
            "album": "interior",
            "note": "직접 촬영·보정한 아카이브 이미지",
            "src": "assets/photos/photo-04.webp",
            "width": 811,
            "height": 1440,
            "orientation": "portrait",
            "featured": false
      },
      {
            "title": "Photo 05",
            "category": "Interior",
            "album": "interior",
            "note": "직접 촬영·보정한 아카이브 이미지",
            "src": "assets/photos/photo-05.webp",
            "width": 811,
            "height": 1440,
            "orientation": "portrait",
            "featured": false
      },
      {
            "title": "Photo 06",
            "category": "City",
            "album": "city",
            "note": "직접 촬영·보정한 아카이브 이미지",
            "src": "assets/photos/photo-06.webp",
            "width": 1080,
            "height": 1440,
            "orientation": "portrait",
            "featured": true
      },
      {
            "title": "Photo 07",
            "category": "City",
            "album": "city",
            "note": "직접 촬영·보정한 아카이브 이미지",
            "src": "assets/photos/photo-07.webp",
            "width": 811,
            "height": 1440,
            "orientation": "portrait",
            "featured": false
      },
      {
            "title": "Photo 08",
            "category": "City",
            "album": "city",
            "note": "직접 촬영·보정한 아카이브 이미지",
            "src": "assets/photos/photo-08.webp",
            "width": 811,
            "height": 1440,
            "orientation": "portrait",
            "featured": false
      },
      {
            "title": "Photo 09",
            "category": "City",
            "album": "city",
            "note": "직접 촬영·보정한 아카이브 이미지",
            "src": "assets/photos/photo-09.webp",
            "width": 811,
            "height": 1440,
            "orientation": "portrait",
            "featured": false
      },
      {
            "title": "Photo 10",
            "category": "City",
            "album": "city",
            "note": "직접 촬영·보정한 아카이브 이미지",
            "src": "assets/photos/photo-10.webp",
            "width": 811,
            "height": 1440,
            "orientation": "portrait",
            "featured": false
      },
      {
            "title": "Photo 11",
            "category": "Interior",
            "album": "interior",
            "note": "직접 촬영·보정한 아카이브 이미지",
            "src": "assets/photos/photo-11.webp",
            "width": 811,
            "height": 1440,
            "orientation": "portrait",
            "featured": false
      },
      {
            "title": "Photo 12",
            "category": "Night",
            "album": "night",
            "note": "직접 촬영·보정한 아카이브 이미지",
            "src": "assets/photos/photo-12.webp",
            "width": 811,
            "height": 1440,
            "orientation": "portrait",
            "featured": true
      },
      {
            "title": "Photo 13",
            "category": "City",
            "album": "city",
            "note": "직접 촬영·보정한 아카이브 이미지",
            "src": "assets/photos/photo-13.webp",
            "width": 1440,
            "height": 1080,
            "orientation": "landscape",
            "featured": false
      },
      {
            "title": "Photo 14",
            "category": "City",
            "album": "city",
            "note": "직접 촬영·보정한 아카이브 이미지",
            "src": "assets/photos/photo-14.webp",
            "width": 1440,
            "height": 1080,
            "orientation": "landscape",
            "featured": false
      },
      {
            "title": "Photo 15",
            "category": "City",
            "album": "city",
            "note": "직접 촬영·보정한 아카이브 이미지",
            "src": "assets/photos/photo-15.webp",
            "width": 1080,
            "height": 1440,
            "orientation": "portrait",
            "featured": false
      },
      {
            "title": "Photo 16",
            "category": "City",
            "album": "city",
            "note": "직접 촬영·보정한 아카이브 이미지",
            "src": "assets/photos/photo-16.webp",
            "width": 1080,
            "height": 1440,
            "orientation": "portrait",
            "featured": false
      },
      {
            "title": "Photo 17",
            "category": "City",
            "album": "city",
            "note": "직접 촬영·보정한 아카이브 이미지",
            "src": "assets/photos/photo-17.webp",
            "width": 811,
            "height": 1440,
            "orientation": "portrait",
            "featured": false
      },
      {
            "title": "Photo 18",
            "category": "City",
            "album": "city",
            "note": "직접 촬영·보정한 아카이브 이미지",
            "src": "assets/photos/photo-18.webp",
            "width": 1440,
            "height": 1080,
            "orientation": "landscape",
            "featured": false
      },
      {
            "title": "Photo 19",
            "category": "Interior",
            "album": "interior",
            "note": "직접 촬영·보정한 아카이브 이미지",
            "src": "assets/photos/photo-19.webp",
            "width": 1440,
            "height": 810,
            "orientation": "landscape",
            "featured": false
      },
      {
            "title": "Photo 20",
            "category": "Nature",
            "album": "nature",
            "note": "직접 촬영·보정한 아카이브 이미지",
            "src": "assets/photos/photo-20.webp",
            "width": 811,
            "height": 1440,
            "orientation": "portrait",
            "featured": false
      },
      {
            "title": "Photo 21",
            "category": "Interior",
            "album": "interior",
            "note": "직접 촬영·보정한 아카이브 이미지",
            "src": "assets/photos/photo-21.webp",
            "width": 811,
            "height": 1440,
            "orientation": "portrait",
            "featured": false
      },
      {
            "title": "Photo 22",
            "category": "Nature",
            "album": "nature",
            "note": "직접 촬영·보정한 아카이브 이미지",
            "src": "assets/photos/photo-22.webp",
            "width": 811,
            "height": 1440,
            "orientation": "portrait",
            "featured": false
      },
      {
            "title": "Photo 23",
            "category": "Nature",
            "album": "nature",
            "note": "직접 촬영·보정한 아카이브 이미지",
            "src": "assets/photos/photo-23.webp",
            "width": 811,
            "height": 1440,
            "orientation": "portrait",
            "featured": true
      },
      {
            "title": "Photo 24",
            "category": "Nature",
            "album": "nature",
            "note": "직접 촬영·보정한 아카이브 이미지",
            "src": "assets/photos/photo-24.webp",
            "width": 666,
            "height": 1184,
            "orientation": "portrait",
            "featured": false
      },
      {
            "title": "Photo 25",
            "category": "Nature",
            "album": "nature",
            "note": "직접 촬영·보정한 아카이브 이미지",
            "src": "assets/photos/photo-25.webp",
            "width": 666,
            "height": 1184,
            "orientation": "portrait",
            "featured": false
      },
      {
            "title": "Photo 26",
            "category": "Night",
            "album": "night",
            "note": "직접 촬영·보정한 아카이브 이미지",
            "src": "assets/photos/photo-26.webp",
            "width": 811,
            "height": 1440,
            "orientation": "portrait",
            "featured": false
      },
      {
            "title": "Photo 27",
            "category": "City",
            "album": "city",
            "note": "직접 촬영·보정한 아카이브 이미지",
            "src": "assets/photos/photo-27.webp",
            "width": 1080,
            "height": 1440,
            "orientation": "portrait",
            "featured": false
      },
      {
            "title": "Photo 28",
            "category": "Night",
            "album": "night",
            "note": "직접 촬영·보정한 아카이브 이미지",
            "src": "assets/photos/photo-28.webp",
            "width": 1080,
            "height": 1440,
            "orientation": "portrait",
            "featured": false
      },
      {
            "title": "Photo 29",
            "category": "Interior",
            "album": "interior",
            "note": "직접 촬영·보정한 아카이브 이미지",
            "src": "assets/photos/photo-29.webp",
            "width": 811,
            "height": 1440,
            "orientation": "portrait",
            "featured": false
      },
      {
            "title": "Photo 30",
            "category": "Interior",
            "album": "interior",
            "note": "직접 촬영·보정한 아카이브 이미지",
            "src": "assets/photos/photo-30.webp",
            "width": 1080,
            "height": 1440,
            "orientation": "portrait",
            "featured": false
      },
      {
            "title": "Photo 31",
            "category": "Night",
            "album": "night",
            "note": "직접 촬영·보정한 아카이브 이미지",
            "src": "assets/photos/photo-31.webp",
            "width": 1080,
            "height": 1440,
            "orientation": "portrait",
            "featured": false
      },
      {
            "title": "Photo 32",
            "category": "Nature",
            "album": "nature",
            "note": "직접 촬영·보정한 아카이브 이미지",
            "src": "assets/photos/photo-32.webp",
            "width": 1080,
            "height": 1440,
            "orientation": "portrait",
            "featured": false
      },
      {
            "title": "Photo 33",
            "category": "Interior",
            "album": "interior",
            "note": "직접 촬영·보정한 아카이브 이미지",
            "src": "assets/photos/photo-33.webp",
            "width": 1440,
            "height": 810,
            "orientation": "landscape",
            "featured": false
      },
      {
            "title": "Photo 34",
            "category": "City",
            "album": "city",
            "note": "직접 촬영·보정한 아카이브 이미지",
            "src": "assets/photos/photo-34.webp",
            "width": 804,
            "height": 1440,
            "orientation": "portrait",
            "featured": false
      },
      {
            "title": "Photo 35",
            "category": "City",
            "album": "city",
            "note": "직접 촬영·보정한 아카이브 이미지",
            "src": "assets/photos/photo-35.webp",
            "width": 1440,
            "height": 1080,
            "orientation": "landscape",
            "featured": true
      },
      {
            "title": "Photo 36",
            "category": "Nature",
            "album": "nature",
            "note": "직접 촬영·보정한 아카이브 이미지",
            "src": "assets/photos/photo-36.webp",
            "width": 1080,
            "height": 1440,
            "orientation": "portrait",
            "featured": false
      },
      {
            "title": "Photo 37",
            "category": "Nature",
            "album": "nature",
            "note": "직접 촬영·보정한 아카이브 이미지",
            "src": "assets/photos/photo-37.webp",
            "width": 811,
            "height": 1440,
            "orientation": "portrait",
            "featured": false
      },
      {
            "title": "Photo 38",
            "category": "City",
            "album": "city",
            "note": "직접 촬영·보정한 아카이브 이미지",
            "src": "assets/photos/photo-38.webp",
            "width": 1440,
            "height": 1080,
            "orientation": "landscape",
            "featured": false
      },
      {
            "title": "Photo 39",
            "category": "City",
            "album": "city",
            "note": "직접 촬영·보정한 아카이브 이미지",
            "src": "assets/photos/photo-39.webp",
            "width": 1440,
            "height": 1080,
            "orientation": "landscape",
            "featured": false
      },
      {
            "title": "Photo 40",
            "category": "Nature",
            "album": "nature",
            "note": "직접 촬영·보정한 아카이브 이미지",
            "src": "assets/photos/photo-40.webp",
            "width": 1440,
            "height": 1080,
            "orientation": "landscape",
            "featured": false
      },
      {
            "title": "Photo 41",
            "category": "Nature",
            "album": "nature",
            "note": "직접 촬영·보정한 아카이브 이미지",
            "src": "assets/photos/photo-41.webp",
            "width": 1440,
            "height": 1080,
            "orientation": "landscape",
            "featured": false
      },
      {
            "title": "Photo 42",
            "category": "Nature",
            "album": "nature",
            "note": "직접 촬영·보정한 아카이브 이미지",
            "src": "assets/photos/photo-42.webp",
            "width": 1440,
            "height": 1080,
            "orientation": "landscape",
            "featured": false
      },
      {
            "title": "Photo 43",
            "category": "Nature",
            "album": "nature",
            "note": "직접 촬영·보정한 아카이브 이미지",
            "src": "assets/photos/photo-43.webp",
            "width": 811,
            "height": 1440,
            "orientation": "portrait",
            "featured": false
      }
];

    const mainArchive = document.getElementById('mainArchive');
    const projectWindow = document.getElementById('projectWindow');
    const fileGrid = document.getElementById('fileGrid');
    const projectVisual = document.getElementById('projectVisual');
    const projectWindowName = document.getElementById('projectWindowName');
    const projectTitle = document.getElementById('projectTitle');
    const projectDesc = document.getElementById('projectDesc');
    const projectType = document.getElementById('projectType');
    const projectYear = document.getElementById('projectYear');
    const projectRole = document.getElementById('projectRole');
    const projectTools = document.getElementById('projectTools');
    const viewCaseStudyBtn = document.getElementById('viewCaseStudyBtn');
    const liveSiteLink = document.getElementById('liveSiteLink');
    const detailWindowName = document.getElementById('detailWindowName');
    const detailFullImage = document.getElementById('detailFullImage');
    const detailFullCaption = document.getElementById('detailFullCaption');
    const photoGrid = document.getElementById('photoGrid');
    const photoViewerTitle = document.getElementById('photoViewerTitle');
    const photoViewerStage = document.getElementById('photoViewerStage');
    const photoViewerHeading = document.getElementById('photoViewerHeading');
    const photoViewerDesc = document.getElementById('photoViewerDesc');
    let highestZ = 5000;
    let currentProject = null;

    function hexToRgbString(hex) {
      const value = String(hex || '').replace('#','').trim();
      const full = value.length === 3 ? value.split('').map(ch => ch + ch).join('') : value;
      if (full.length !== 6) return '142,165,199';
      const num = parseInt(full, 16);
      if (Number.isNaN(num)) return '142,165,199';
      return `${(num >> 16) & 255},${(num >> 8) & 255},${num & 255}`;
    }


    function bringToFront(win) { highestZ += 1; win.style.zIndex = highestZ; }

    function clampWindowToViewport(win, left, top) {
      const maxLeft = Math.max(12, window.innerWidth - win.offsetWidth - 12);
      const maxTop = Math.max(52, window.innerHeight - win.offsetHeight - 12);
      return {
        left: Math.min(Math.max(12, left), maxLeft),
        top: Math.min(Math.max(40, top), maxTop)
      };
    }

    function clearTopbarPosition(win) {
      win.removeAttribute('data-opened-from-topbar');
      ['left', 'top', 'right', 'bottom', 'transform'].forEach(prop => win.style.removeProperty(prop));
    }

    const lastTriggerByWindow = new Map();

    function positionWindowFromTrigger(win, sourceEl) {
      // 이력서 창 / 아카이브 창 / 이미지 뷰어는 항상 시각적 중앙에 고정
      if (win.id === 'detailAboutWindow' || win.id === 'archiveWindow' || win.id === 'detailPageWindow') {
        win.style.setProperty('left', '50%', 'important');
        win.style.setProperty('top', 'calc(50% - 36px)', 'important');
        win.style.setProperty('transform', 'translate(-50%, -50%)', 'important');
        return;
      }

      const directButton = sourceEl && sourceEl.matches && sourceEl.matches('.mac-menu-primary button[data-open-window]') ? sourceEl : null;
      const menuButton = directButton || (sourceEl && sourceEl.closest ? sourceEl.closest('.mac-menu-primary button[data-open-window]') : null);

      if (!menuButton) {
        clearTopbarPosition(win);
        return;
      }

      // Projects should open in the same centered position as the desktop folder.
      if (menuButton.dataset.openWindow === 'archiveWindow') {
        clearTopbarPosition(win);
        return;
      }

      win.setAttribute('data-opened-from-topbar', 'true');
      const rect = menuButton.getBoundingClientRect();
      const desiredLeft = 16;
      const desiredTop = rect.bottom + 10;
      const positioned = clampWindowToViewport(win, desiredLeft, desiredTop);

      win.style.setProperty('left', `${positioned.left}px`, 'important');
      win.style.setProperty('top', `${positioned.top}px`, 'important');
      win.style.setProperty('right', 'auto', 'important');
      win.style.setProperty('bottom', 'auto', 'important');
      win.style.setProperty('transform', 'none', 'important');
    }

    function prepareDialog(win) {
      if (!win.hasAttribute('role')) win.setAttribute('role', 'dialog');
      if (!win.hasAttribute('aria-modal')) win.setAttribute('aria-modal', 'true');
      const title = win.querySelector('.window-title');
      if (title && !title.id) title.id = `${win.id || 'window'}Title`;
      if (title && !win.hasAttribute('aria-labelledby')) win.setAttribute('aria-labelledby', title.id);
      if (!win.hasAttribute('tabindex')) win.setAttribute('tabindex', '-1');
    }

    function focusWindow(win) {
      const focusTarget = win.querySelector('.close-btn, button, a, [tabindex]:not([tabindex="-1"])') || win;
      requestAnimationFrame(() => focusTarget.focus({ preventScroll: true }));
    }

    function openWindow(id, sourceEl = null) {
      const win = document.getElementById(id);
      if (!win) return;
      if (sourceEl) lastTriggerByWindow.set(id, sourceEl);

      const isViewer = id === 'detailPageWindow';
      const isCaseStudy = id === 'fullCaseWindow' || id === 'yakCaseWindow' || id === 'teddyCaseWindow' || id === 'neroliaCaseWindow';

      document.querySelectorAll('.window.is-open').forEach(openWin => {
        if (openWin.id === id) return;
        // 이미지 뷰어 열릴 때 → 프로젝트 창 + 케이스 창 모두 유지
        if (isViewer && (openWin.id === 'projectWindow' || openWin.id === 'yakCaseWindow' || openWin.id === 'fullCaseWindow' || openWin.id === 'teddyCaseWindow' || openWin.id === 'neroliaCaseWindow')) return;
        // 케이스 스터디 열릴 때 → 프로젝트 창 유지
        if (isCaseStudy && openWin.id === 'projectWindow') return;
        openWin.classList.remove('is-open');
      });

      prepareDialog(win);
      win.classList.add('is-open');
      bringToFront(win);
      positionWindowFromTrigger(win, sourceEl);
      focusWindow(win);
      // 케이스 스터디 창은 현재 활성 섹션을 fade-up으로 노출
      if (id === 'fullCaseWindow' || id === 'yakCaseWindow' || id === 'teddyCaseWindow' || id === 'neroliaCaseWindow') {
        requestAnimationFrame(() => {
          const activePage = win.querySelector('.case-page.active');
          revealCasePage(activePage);
        });
      }
    }
    function closeWindow(id) {
      const win = document.getElementById(id);
      if (!win) return;
      win.classList.remove('is-open');
      // 케이스 스터디 닫으면 프로젝트 창 앞으로
      if (id === 'fullCaseWindow' || id === 'yakCaseWindow' || id === 'teddyCaseWindow' || id === 'neroliaCaseWindow') {
        const projectWin = document.getElementById('projectWindow');
        if (projectWin && projectWin.classList.contains('is-open')) {
          bringToFront(projectWin);
        }
      }
      const trigger = lastTriggerByWindow.get(id);
      if (trigger && typeof trigger.focus === 'function') requestAnimationFrame(() => trigger.focus({ preventScroll: true }));
    }

    function closeTopWindow() {
      const openWindows = Array.from(document.querySelectorAll('.window.is-open'));
      if (!openWindows.length) return;
      const topWindow = openWindows.sort((a,b) => (Number(b.style.zIndex) || 0) - (Number(a.style.zIndex) || 0))[0];
      closeWindow(topWindow.id);
    }

    function renderFiles() {
      const fileLabels = [
        '01 - Case Study',
        '02 - App UI',
        '03 - Detail Page',
        '04 - Detail Renewal',
        '05 - SNS Campaign'
      ];

      fileGrid.innerHTML = projects.map((project, index) => `
        <button class="file-card folder-card" type="button" data-index="${index}" title="${project.title}" style="--project-accent:${project.colorB || '#2a8df4'}">
          <span class="archive-project-folder" aria-hidden="true">
            <img src="${index === 5 ? 'assets/finder-folder-blue.png' : 'assets/finder-folder-blue.png'}" alt="">
          </span>
          <span class="finder-file-name">${fileLabels[index] || project.label}</span>
        </button>`).join('');
      fileGrid.querySelectorAll('.file-card').forEach(card => card.addEventListener('click', () => openProject(Number(card.dataset.index))));
    }

    function renderNollPreview() {
      return `<div class="case-study-cover">
          <div class="case-cover-head">
            <div>
              <span>NOLL / Brand & Web</span>
              <h3>NOLL Case Study</h3>
            </div>
            <p>가상 니치 향수 브랜드 NOLL의 브랜드 콘셉트, 비주얼 무드, 웹 UI 설계, 실제 구현까지 — 하나의 흐름으로 완성한 케이스 스터디입니다.</p>
          </div>

          <figure class="case-cover-image">
            <img src="assets/outcome-noll-laptop-mockup.webp" alt="NOLL website final laptop mockup">
          </figure>

          <div class="case-cover-index" aria-label="NOLL case study sections">
            <article><span>01</span><strong>Overview</strong><p>브랜드 전체 개요</p></article>
            <article><span>02</span><strong>Brand Story</strong><p>비주얼 무드 & 톤</p></article>
            <article><span>03</span><strong>Website Design</strong><p>UI 시스템 & 흐름</p></article>
            <article><span>04</span><strong>Key Screens</strong><p>4개 핵심 화면</p></article>
            <article><span>05</span><strong>Outcome</strong><p>최종 결과 & 링크</p></article>
          </div>


        </div>`;
    }

    function renderDetailProject(project) {
      const tags = (project.tags || []).map(tag => `<span${tag === '실무 프로젝트' ? ' class="tag-realwork"' : ''}>${tag}</span>`).join('');
      // 작업 포인트는 프로젝트 종류와 무관하게 동일한 stacked-line 스타일로 통일 (Teddy Bear 기준)
      const highlightsHtml = (project.highlights || []).map(item => `<p class="work-point-line">${item}</p>`).join('');
      const btnLabel = project.beforeImages ? '리뉴얼 상세페이지 전체 보기' : '상세페이지 전체 보기';
      // 버튼 클릭 시 이동하는 화면(전체 페이지 단일 뷰)을 짧게 안내
      const openHintHtml = `<p class="detail-open-hint">클릭하면 전체 상세페이지를 한 번에 확인할 수 있어요.</p>`;

      return `<div class="work-detail-showcase">
        <div class="work-showcase-head">
          <div><span>${project.type}</span><h3>${project.title}</h3></div>
          <p>${project.description}</p>
        </div>
        <aside class="work-showcase-side refined-side full-width-side">
          <div class="work-tag-row">${tags}</div>
          <article class="work-note-card work-point-block">
            <strong>작업 포인트</strong>
            <div class="work-point-lines">${highlightsHtml}</div>
          </article>
          <button class="detail-open-btn" type="button" data-open-detail="true">${btnLabel}</button>
          ${openHintHtml}
        </aside>
        <button class="detail-preview-frame full-width-preview" type="button" data-open-detail="true" aria-label="${project.title} 상세페이지 전체 보기">
          <img src="${project.detailImage}" alt="${project.title} detail page preview">
        </button>
      </div>`;
    }

    function renderDraftProject(project) {
      const tags = (project.tags || []).map(t => `<span>${t}</span>`).join('');
      const highlights = (project.highlights || []).map(h => `<li>${h}</li>`).join('');

      const groupsMarkup = (project.draftGroups || []).map(group => `
        <section class="draft-group">
          <div class="draft-group-header">
            <div class="draft-group-title-row">
              <span class="draft-group-tag">${group.tag}</span>
              <h4 class="draft-group-title">${group.section}</h4>
            </div>
            <p class="draft-group-note">${group.note}</p>
            <div class="draft-group-reason">
              <span>왜 채택되지 않았나</span>
              <p>${group.reason}</p>
            </div>
          </div>
          <div class="draft-screens-row" data-count="${group.screens.length}">
            ${group.screens.map(s => `
              <button class="draft-screen-card" type="button"
                data-gallery-full="${s.src}" data-gallery-title="${group.section} / ${s.label}"
                aria-label="${s.label} 크게 보기">
                <div class="draft-screen-img-wrap">
                  <img src="${s.src}" alt="${s.label}" loading="lazy">
                </div>
                <span class="draft-screen-label">${s.label}</span>
              </button>`).join('')}
          </div>
        </section>`).join('');

      return `<div class="draft-showcase">
        <div class="work-showcase-head draft-head">
          <div><span>${project.type}</span><h3>${project.title}</h3></div>
          <p>${project.description}</p>
        </div>

        <div class="draft-overview-row">
          <figure class="draft-hero-thumb">
            <img src="${project.thumbnail}" alt="${project.title} thumbnail">
          </figure>
          <aside class="draft-summary-card">
            <div class="work-tag-row">${tags}</div>
            <dl class="draft-meta-list">
              <div><dt>Year</dt><dd>${project.year}</dd></div>
              <div><dt>Role</dt><dd>${project.role}</dd></div>
              <div><dt>Tools</dt><dd>${project.tools}</dd></div>
              <div><dt>Screens</dt><dd>17 Drafts · 5 Sections</dd></div>
            </dl>
            <article class="work-note-card compact">
              <strong>이 아카이브에서 볼 수 있는 것</strong>
              <ul>${highlights}</ul>
            </article>
          </aside>
        </div>

        <div class="draft-section-divider">
          <span>Draft Archive</span>
          <p>섹션별로 정리된 채택되지 않은 시안들과 그 이유</p>
        </div>

        <div class="draft-groups-list">
          ${groupsMarkup}
        </div>
      </div>`;
    }

    function renderGalleryProject(project) {
      const tags = (project.tags || []).map(tag => `<span${tag === '실무 프로젝트' ? ' class="tag-realwork"' : ''}>${tag}</span>`).join('');
      const highlights = (project.highlights || []).map(item => `<li>${item}</li>`).join('');
      const groups = [
        {
          player:'안현민 골든글러브 수상 이벤트',
          team:'KT Wiz · Golden Glove Event',
          note:'블랙·레드 대비를 활용해 경품 강조와 참여 정보를 한눈에 보이도록 정리했습니다.',
          images:['assets/sns-anhyeonmin-01.webp','assets/sns-anhyeonmin-02.webp']
        },
        {
          player:'김주원 골든글러브 수상 이벤트',
          team:'NC Dinos · Golden Glove Event',
          note:'김주원 선수의 골든글러브 수상을 기념한 이벤트 이미지입니다. 수상 현장 사진과 굿즈 경품을 나란히 배치해 이벤트 내용과 참여 방법을 한눈에 파악할 수 있도록 구성했습니다.',
          images:['assets/sns-kimjuwon-01.webp','assets/sns-kimjuwon-02.webp']
        },
        {
          player:'구자욱 골든글러브 수상 이벤트',
          team:'Samsung Lions · Golden Glove Event',
          note:'삼성 라이온즈 블루 톤을 중심으로 굿즈 세트와 참여 정보를 명확하게 정리했습니다.',
          images:['assets/sns-gujawook-01.webp','assets/sns-gujawook-02.webp']
        },
        {
          player:'박해민 수상 기념 이벤트',
          team:'LG Twins · SNS Goods Event',
          note:'박해민 선수 복귀 이슈와 굿즈 증정 정보를 강한 타이포그래피와 레드 포인트로 구성했습니다.',
          images:['assets/sns-haemin-01.webp','assets/sns-haemin-02.webp','assets/sns-haemin-03.webp','assets/sns-haemin-04.webp']
        }
      ];

      const groupMarkup = groups.map(group => `
        <section class="campaign-player-group">
          <div class="campaign-group-head">
            <div>
              <span>${group.team}</span>
              <h4>${group.player}</h4>
            </div>
            <p>${group.note}</p>
          </div>
          <div class="campaign-gallery-row">
            ${group.images.map((src, i) => `<button class="campaign-shot" type="button" data-gallery-full="${src}" data-gallery-title="${group.player} / ${String(i + 1).padStart(2,'0')}"><img src="${src}" alt="${group.player} campaign image ${i + 1}"></button>`).join('')}
          </div>
        </section>`).join('');

      return `<div class="campaign-showcase">
        <div class="work-showcase-head campaign-head">
          <div><span>${project.type}</span><h3>${project.title}</h3></div>
          <p>${project.description}</p>
        </div>

        <div class="campaign-overview">
          <figure class="campaign-hero-card">
            <img src="assets/sns-anhyeonmin-01.webp" alt="Baseball goods SNS campaign representative image">
          </figure>
          <aside class="campaign-summary-card">
            <div class="work-tag-row">${tags}</div>
            <dl class="campaign-meta-list">
              <div><dt>Format</dt><dd>Instagram Feed<br>1080 × 1350</dd></div>
              <div><dt>Works</dt><dd>10 Images<br>4 Players</dd></div>
              <div><dt>Role</dt><dd>Planning · Visual Design<br>Information Layout</dd></div>
            </dl>
            <article class="work-note-card compact">
              <strong>작업 포인트</strong>
              <ul>${highlights}</ul>
            </article>
          </aside>
        </div>

        <div class="campaign-section-title">
          <span>Gallery</span>
          <p>선수별 이벤트 이미지 세트</p>
        </div>

        <div class="campaign-group-list">
          ${groupMarkup}
        </div>
      </div>`;
    }



    function renderPromiseProject(project) {
      const appScreens = [
        { no:'01', title:'Loading', src:'assets/app-ui/01-loading.webp', desc:'브랜드 진입 화면', group:'entry' },
        { no:'02', title:'Search', src:'assets/app-ui/02-search.webp', desc:'약 이름·증상 검색', group:'search' },
        { no:'03', title:'Search Results', src:'assets/app-ui/03-result.webp', desc:'약국/재고 비교 리스트', group:'search' },
        { no:'04', title:'Pharmacy Detail', src:'assets/app-ui/04-pharmacy-detail.webp', desc:'약국 위치·영업정보·보유 약 확인', group:'decision' },
        { no:'05', title:'Medicine Info', src:'assets/app-ui/05-medicine-info.webp', desc:'약품 정보와 구매 전 확인 요소', group:'decision' },
        { no:'06', title:'Reservation Step 01', src:'assets/app-ui/06-reservation-01.webp', desc:'예약 약품 확인과 복약 동의', group:'reserve' },
        { no:'07', title:'Reservation Step 02', src:'assets/app-ui/07-reservation-02.webp', desc:'결제 방식·픽업 시간 선택', group:'reserve' },
        { no:'08', title:'Reservation Step 03', src:'assets/app-ui/08-reservation-03.webp', desc:'최종 결제 정보 확인', group:'reserve' },
        { no:'09', title:'Reservation Complete', src:'assets/app-ui/09-complete.webp', desc:'예약 접수 완료 피드백', group:'complete' },
        { no:'10', title:'Order History', src:'assets/app-ui/10-order-history.webp', desc:'진행 중인 예약과 최근 주문 관리', group:'manage' },
        { no:'11', title:'My Page', src:'assets/app-ui/11-my-info.webp', desc:'내 정보와 복약 안전 정보 관리', group:'manage' }
      ];

      const screenButton = (screen, extraClass = '') => `
        <button class="yak-phone ${extraClass}" type="button" data-app-full="${screen.src}" data-app-title="${screen.title}" aria-label="${screen.title} 크게 보기">
          <img src="${screen.src}" alt="${screen.title}">
        </button>`;

      const journeyBlock = ({eyebrow, title, body, screens, points}) => `
        <article class="yak-journey-block">
          <div class="yak-journey-copy">
            <span>${eyebrow}</span>
            <h4>${title}</h4>
            <p>${body}</p>
            <ul>${points.map(point => `<li>${point}</li>`).join('')}</ul>
          </div>
          <div class="yak-journey-screens">
            ${screens.map((screen) => screenButton(screen)).join('')}
          </div>
        </article>`;

      const flowSteps = [
        ['01','Search','필요한 약을 검색'],
        ['02','Compare','가까운 약국과 재고 비교'],
        ['03','Check','약품/약국 상세 정보 확인'],
        ['04','Reserve','픽업 조건 선택 후 접수'],
        ['05','Manage','주문 내역과 내 정보 관리']
      ].map(item => `
        <article class="yak-flow-card">
          <span>${item[0]}</span>
          <strong>${item[1]}</strong>
          <p>${item[2]}</p>
        </article>`).join('');

      const libraryMarkup = appScreens.map(screen => `
        <article class="yak-library-card">
          ${screenButton(screen)}
          <div><span>${screen.no}</span><strong>${screen.title}</strong><p>${screen.desc}</p></div>
        </article>`).join('');

      return `<div class="promise-case yak-app-case">
        <section class="yak-hero">
          <div class="yak-hero-copy">
            <span>Mobile App UI Prototype</span>
            <h3>약 검색부터 픽업 예약까지 이어지는 약국 픽업 앱</h3>
            <p>약속은 사용자가 필요한 약을 검색하고, 주변 약국의 보유 여부와 위치를 비교한 뒤, 픽업 예약까지 빠르게 이어갈 수 있도록 설계한 생활 밀착형 모바일 서비스입니다.</p>
            <div class="yak-hero-tags">
              <em>Medicine Search</em><em>Pharmacy Compare</em><em>Pickup Reservation</em>
            </div>
          </div>
          <div class="yak-hero-stage" aria-label="대표 앱 화면">
            <div class="yak-phone yak-hero-phone yak-center">
              <img src="${appScreens[0].src}" alt="${appScreens[0].title}">
            </div>
          </div>
        </section>
      </div>`;
    }


    function renderPhotoArchive(filter = 'all') {
      if (!photoGrid) return;
      const filterButtons = document.querySelectorAll('[data-photo-filter]');
      filterButtons.forEach(button => {
        button.classList.toggle('active', button.dataset.photoFilter === filter);
      });
      const filteredPhotos = filter === 'all' ? photos : photos.filter(photo => photo.album === filter);
      photoGrid.innerHTML = filteredPhotos.map((photo, index) => `
        <figure class="photo-card ${photo.orientation}${photo.featured ? ' featured' : ''}" data-photo-order="${index + 1}">
          <img src="${photo.src}" alt="${photo.title}" loading="lazy" width="${photo.width}" height="${photo.height}">
        </figure>`).join('');
    }

    function openPhotoViewer(index) {
      return;
    }

    const detailPageWindow = document.getElementById('detailPageWindow');
    function openImageWindow(src, title) {
      const isPhoneScreen = src.includes('assets/app-ui/') || src.includes('process-draft/app-drafts/');
      if (detailPageWindow) {
        detailPageWindow.classList.toggle('is-app-view', isPhoneScreen);
        detailPageWindow.classList.toggle('is-shot-view', !isPhoneScreen);
      }
      detailWindowName.textContent = title;
      detailFullCaption.textContent = title;
      detailFullImage.src = src;
      detailFullImage.alt = title;
      openWindow('detailPageWindow');
    }

    function openDetailWindow(project) {
      if (!project?.fullImage) return;
      if (detailPageWindow) detailPageWindow.classList.remove('is-app-view', 'is-shot-view');
      detailWindowName.textContent = `${project.title} / Full Detail`;
      detailFullImage.src = project.fullImage;
      detailFullImage.alt = `${project.title} full detail page`;
      detailFullCaption.textContent = project.title;
      openWindow('detailPageWindow');
    }

    function openProject(index) {
      const project = projects[index];
      currentProject = project;
      projectWindow.style.setProperty('--project-accent', project.colorB || '#8ea5c7');
      projectWindow.style.setProperty('--project-soft', project.colorA || '#eef2f7');
      projectWindow.style.setProperty('--project-accent-rgb', hexToRgbString(project.colorB || '#8ea5c7'));
      projectWindow.style.setProperty('--project-soft-rgb', hexToRgbString(project.colorA || '#eef2f7'));
      projectWindow.dataset.projectIndex = String(index + 1).padStart(2,'0');
      projectWindowName.textContent = project.title;
      projectTitle.textContent = project.title;
      projectDesc.textContent = project.description;
      projectType.textContent = project.type;
      projectYear.textContent = project.year;
      projectRole.textContent = project.role;
      projectTools.textContent = project.tools;
      const hideProjectActionLinks = Boolean(project.detailImage || project.gallery);
      const showLiveButton = !hideProjectActionLinks && !project.yakCase && Boolean(project.liveLink);
      // detailImage가 있는 프로젝트(Nerolia, Teddy Bear)도 '프로젝트 상세' 버튼으로 상세 이미지를 바로 열 수 있도록 노출
      const showCaseStudyButton = (!hideProjectActionLinks && Boolean(project.caseStudy)) || Boolean(project.yakCase) || (Boolean(project.detailImage) && !project.gallery);
      liveSiteLink.style.setProperty('display', showLiveButton ? 'grid' : 'none', 'important');
      viewCaseStudyBtn.style.setProperty('display', showCaseStudyButton ? 'block' : 'none', 'important');
      liveSiteLink.hidden = !showLiveButton;
      viewCaseStudyBtn.hidden = !showCaseStudyButton;
      if (project.liveLink) liveSiteLink.href = project.liveLink;

      if (project.caseStudy) {
        projectVisual.innerHTML = renderNollPreview();
      } else if (project.detailImage) {
        projectVisual.innerHTML = renderDetailProject(project);
        projectVisual.querySelectorAll('[data-open-detail]').forEach(btn => {
          btn.addEventListener('click', () => openDetailWindow(project));
        });
        projectVisual.querySelectorAll('.after-shot[data-gallery-full]').forEach(btn => {
          btn.addEventListener('click', () => openImageWindow(btn.dataset.galleryFull, btn.dataset.galleryTitle || project.title));
        });
        projectVisual.querySelectorAll('[data-case-jump]').forEach(btn => {
          btn.addEventListener('click', () => {
            const winId = btn.dataset.caseJump;
            const section = btn.dataset.caseJumpSection;
            openWindow(winId, btn);
            const navBtn = document.querySelector(
              `#${winId} [data-teddy-section="${section}"], #${winId} [data-case-section="${section}"], #${winId} [data-yak-section="${section}"]`
            );
            if (navBtn) navBtn.click();
          });
        });
      } else if (project.draftCase) {
        projectVisual.innerHTML = renderDraftProject(project);
        projectVisual.querySelectorAll('[data-gallery-full]').forEach(btn => {
          btn.addEventListener('click', () => openImageWindow(btn.dataset.galleryFull, btn.dataset.galleryTitle || project.title));
        });
      } else if (project.gallery) {
        projectVisual.innerHTML = renderGalleryProject(project);
        projectVisual.querySelectorAll('[data-gallery-full]').forEach(btn => {
          btn.addEventListener('click', () => openImageWindow(btn.dataset.galleryFull, btn.dataset.galleryTitle || project.title));
        });
      } else if (project.yakCase) {
        projectVisual.innerHTML = renderPromiseProject(project);
        projectVisual.querySelectorAll('[data-app-full]').forEach(btn => {
          btn.addEventListener('click', () => openImageWindow(btn.dataset.appFull, btn.dataset.appTitle || project.title));
        });
      } else {
        projectVisual.innerHTML = project.image ? `<img src="${project.image}" alt="${project.title}">` : `<div class="project-preview" data-index="${String(index + 1).padStart(2,'0')}" style="--preview-a:${project.colorA}; --preview-b:${project.colorB};">${project.label}</div>`;
      }
      openWindow('projectWindow');
    }

    mainArchive

    mainArchive.addEventListener('click', () => openWindow('archiveWindow', mainArchive));
    document.querySelectorAll('[data-open-window]').forEach(btn => btn.addEventListener('click', () => openWindow(btn.dataset.openWindow, btn)));
    document.querySelectorAll('[data-close-window]').forEach(btn => btn.addEventListener('click', e => { e.stopPropagation(); closeWindow(btn.dataset.closeWindow); }));
    viewCaseStudyBtn.addEventListener('click', () => {
      if (currentProject?.caseStudy) openWindow('fullCaseWindow', viewCaseStudyBtn);
      else if (currentProject?.yakCase) openYakCase();
      else if (currentProject?.caseWindowId) openWindow(currentProject.caseWindowId, viewCaseStudyBtn);
      else if (currentProject?.detailImage) openDetailWindow(currentProject);
    });

    // 약속 App UI 케이스 스터디 창 전용 로직
    function openYakCase() {
      openWindow('yakCaseWindow');
      // 화면 그리드 채우기 (04 Screens 탭)
      renderYakScreenGrid();
    }

    function renderYakScreenGrid() {
      const grid = document.getElementById('yakScreenGrid');
      if (!grid || grid.dataset.rendered) return;
      grid.dataset.rendered = 'true';

      const appScreens = [
        { no:'01', title:'Loading',             src:'assets/app-ui/01-loading.webp',          desc:'브랜드 진입 화면' },
        { no:'02', title:'Search',              src:'assets/app-ui/02-search.webp',            desc:'약 이름·증상 검색' },
        { no:'03', title:'Search Results',      src:'assets/app-ui/03-result.webp',            desc:'약국/재고 비교 리스트' },
        { no:'04', title:'Pharmacy Detail',     src:'assets/app-ui/04-pharmacy-detail.webp',   desc:'약국 위치·영업정보·보유 약 확인' },
        { no:'05', title:'Medicine Info',       src:'assets/app-ui/05-medicine-info.webp',     desc:'약품 정보와 구매 전 확인 요소' },
        { no:'06', title:'Reservation Step 01', src:'assets/app-ui/06-reservation-01.webp',   desc:'예약 약품 확인과 복약 동의' },
        { no:'07', title:'Reservation Step 02', src:'assets/app-ui/07-reservation-02.webp',   desc:'결제 방식·픽업 시간 선택' },
        { no:'08', title:'Reservation Step 03', src:'assets/app-ui/08-reservation-03.webp',   desc:'최종 결제 정보 확인' },
        { no:'09', title:'Complete',            src:'assets/app-ui/09-complete.webp',          desc:'예약 접수 완료 피드백' },
        { no:'10', title:'Order History',       src:'assets/app-ui/10-order-history.webp',     desc:'진행 중인 예약과 최근 주문 관리' },
        { no:'11', title:'My Page',             src:'assets/app-ui/11-my-info.webp',           desc:'내 정보와 복약 안전 정보 관리' }
      ];

      // 전체 화면 그리드
      grid.innerHTML = appScreens.map(s => `
        <button class="yak-screen-card" type="button"
          data-app-full="${s.src}" data-app-title="${s.title}"
          aria-label="${s.title} 크게 보기">
          <div class="yak-screen-phone-wrap">
            <img src="${s.src}" alt="${s.title}" loading="lazy">
          </div>
          <div class="yak-screen-meta">
            <span>${s.no}</span><strong>${s.title}</strong><p>${s.desc}</p>
          </div>
        </button>`).join('');
      grid.querySelectorAll('[data-app-full]').forEach(btn => {
        btn.addEventListener('click', () => openImageWindow(btn.dataset.appFull, btn.dataset.appTitle));
      });

      // Journey List 렌더링
      const journeyList = document.getElementById('yakJourneyList');
      if (!journeyList || journeyList.dataset.rendered) return;
      journeyList.dataset.rendered = 'true';

      const phoneBtn = (s) => `<button class="yak-phone" type="button" data-app-full="${s.src}" data-app-title="${s.title}" aria-label="${s.title} 크게 보기"><img src="${s.src}" alt="${s.title}"></button>`;
      const journeyBlock = ({eyebrow, title, body, screens, points}) => `
        <article class="yak-journey-block">
          <div class="yak-journey-copy">
            <span>${eyebrow}</span><h4>${title}</h4><p>${body}</p>
            <ul>${points.map(p => `<li>${p}</li>`).join('')}</ul>
          </div>
          <div class="yak-journey-screens">${screens.map(phoneBtn).join('')}</div>
        </article>`;

      journeyList.innerHTML = [
        journeyBlock({ eyebrow:'01 Search & Compare', title:'검색 후 주변 약국을 비교하는 구간', body:'약 이름 또는 증상 키워드로 필요한 약을 찾고, 가까운 약국의 보유 여부·거리·픽업 가능 여부를 비교합니다.', screens:[appScreens[1],appScreens[2]], points:['검색창과 추천 키워드로 진입 장벽 축소','약국 카드에 거리·예상 시간·보유 상태를 압축 표시'] }),
        journeyBlock({ eyebrow:'02 Check & Decide', title:'약국/약품 상세 정보를 확인하고 선택하는 구간', body:'약국 상세에서는 위치와 운영 정보를, 약품 상세에서는 가격·픽업 시간·기본 정보를 확인해 안심하고 예약할 수 있게 구성했습니다.', screens:[appScreens[3],appScreens[4]], points:['약국 정보와 보유 약품을 한 흐름에서 확인','구매 전 확인 요소를 카드 단위로 정리'] }),
        journeyBlock({ eyebrow:'03 Reserve & Confirm', title:'픽업 예약을 단계별로 확인하는 접수 구간', body:'예약 과정은 약품 확인, 복약 동의, 결제 방식, 픽업 시간, 최종 확인 순서로 나눠 부담을 줄였습니다.', screens:[appScreens[5],appScreens[8]], points:['긴 입력 과정을 단계형 체크리스트로 분리','완료 화면에서 다음 행동을 명확하게 제시'] })
      ].join('');
      journeyList.querySelectorAll('[data-app-full]').forEach(btn => {
        btn.addEventListener('click', () => openImageWindow(btn.dataset.appFull, btn.dataset.appTitle));
      });
    }

    // 약속 케이스 스터디 탭 네비게이션
    document.querySelectorAll('[data-yak-section]').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-yak-section]').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('#yakCasePages .case-page').forEach(p => p.classList.remove('active'));
        btn.classList.add('active');
        const target = document.getElementById('yak-' + btn.dataset.yakSection);
        if (target) {
          target.classList.add('active');
          if (btn.dataset.yakSection === 'screens') renderYakScreenGrid();
          if (btn.dataset.yakSection === 'process') renderYakProcess();
          revealCasePage(target);
        }
      });
    });

    // Teddy Bear 케이스 스터디 탭 네비게이션
    document.querySelectorAll('[data-teddy-section]').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-teddy-section]').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('#teddyCasePages .case-page').forEach(p => p.classList.remove('active'));
        btn.classList.add('active');
        const target = document.getElementById('teddy-' + btn.dataset.teddySection);
        if (target) {
          target.classList.add('active');
          revealCasePage(target);
        }
      });
    });
    document.getElementById('teddyFullPageBtn')?.addEventListener('click', () => {
      openImageWindow('assets/teddy-detail-after-full.png', 'Teddy Bear / Full Detail');
    });
    document.querySelectorAll('#teddyCasePages [data-gallery-full]').forEach(btn => {
      btn.addEventListener('click', () => openImageWindow(btn.dataset.galleryFull, btn.dataset.galleryTitle || 'Teddy Bear'));
    });

    // NÉROLIA 케이스 스터디 탭 네비게이션
    document.querySelectorAll('[data-nerolia-section]').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-nerolia-section]').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('#neroliaCasePages .case-page').forEach(p => p.classList.remove('active'));
        btn.classList.add('active');
        const target = document.getElementById('nerolia-' + btn.dataset.neroliaSection);
        if (target) {
          target.classList.add('active');
          revealCasePage(target);
        }
      });
    });
    document.getElementById('neroliaFullPageBtn')?.addEventListener('click', () => {
      openImageWindow('assets/nerolia-detail-full-stitched.webp', 'NÉROLIA / Full Detail');
    });
    document.querySelectorAll('#neroliaCasePages [data-gallery-full]').forEach(btn => {
      btn.addEventListener('click', () => openImageWindow(btn.dataset.galleryFull, btn.dataset.galleryTitle || 'NÉROLIA'));
    });

    function renderYakProcess() {
      const container = document.getElementById('yakProcessGroups');
      if (!container || container.dataset.rendered) return;
      const yakProject = projects.find(p => p.yakCase);
      if (!yakProject?.draftGroups) return;

      container.innerHTML = yakProject.draftGroups.map(group => `
        <section class="draft-group">
          <div class="draft-group-header">
            <div class="draft-group-title-row">
              <span class="draft-group-tag">${group.tag}</span>
              <h4 class="draft-group-title">${group.section}</h4>
            </div>
            <p class="draft-group-note">${group.note}</p>
            <div class="draft-group-reason">
              <span>${group.id === 'figma' ? 'AI 리디자인으로 이어진 이유' : 'AI 활용 방식'}</span>
              <p>${group.reason}</p>
            </div>
          </div>
          <div class="draft-screens-row" data-count="${group.screens.length}">
            ${group.screens.map(s => `
              <button class="draft-screen-card" type="button"
                data-gallery-full="${s.src}" data-gallery-title="${group.section} / ${s.label}"
                aria-label="${s.label} 크게 보기">
                <div class="draft-screen-img-wrap">
                  <img src="${s.src}" alt="${s.label}" loading="lazy">
                </div>
                <span class="draft-screen-label">${s.label}</span>
              </button>`).join('')}
          </div>
        </section>`).join('');

      container.dataset.rendered = 'true';
      container.querySelectorAll('[data-gallery-full]').forEach(btn => {
        btn.addEventListener('click', () => openImageWindow(btn.dataset.galleryFull, btn.dataset.galleryTitle));
      });
    }

    document.querySelectorAll('[data-case-section]').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.case-nav-item').forEach(item => item.classList.remove('active'));
        document.querySelectorAll('.case-page').forEach(page => page.classList.remove('active'));
        btn.classList.add('active');
        document.getElementById(`case-${btn.dataset.caseSection}`)?.classList.add('active');
        revealCasePage(document.getElementById(`case-${btn.dataset.caseSection}`));
      });
    });

    document.querySelectorAll('.window').forEach(win => win.addEventListener('pointerdown', () => bringToFront(win)));

    function makeDraggable(win) {
      const handle = win.querySelector('[data-drag-handle]');
      if (!handle) return;
      let dragging = false, startX = 0, startY = 0, startLeft = 0, startTop = 0;
      handle.addEventListener('pointerdown', e => {
        if (e.target.closest('button')) return;
        dragging = true; bringToFront(win); handle.setPointerCapture(e.pointerId);
        const rect = win.getBoundingClientRect(); startX = e.clientX; startY = e.clientY; startLeft = rect.left; startTop = rect.top;
        win.style.left = `${startLeft}px`; win.style.top = `${startTop}px`; win.style.right = 'auto'; win.style.transform = 'none';
      });
      handle.addEventListener('pointermove', e => {
        if (!dragging) return;
        const nextLeft = startLeft + e.clientX - startX; const nextTop = startTop + e.clientY - startY;
        win.style.left = `${Math.max(-win.offsetWidth + 84, Math.min(window.innerWidth - 84, nextLeft))}px`;
        win.style.top = `${Math.max(0, Math.min(window.innerHeight - 60, nextTop))}px`;
      });
      handle.addEventListener('pointerup', e => { dragging = false; handle.releasePointerCapture(e.pointerId); });
    }
    document.querySelectorAll('.window').forEach(makeDraggable);
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeTopWindow(); });
    renderFiles();
    document.querySelectorAll('[data-photo-filter]').forEach(button => {
      button.addEventListener('click', () => renderPhotoArchive(button.dataset.photoFilter || 'all'));
    });

    renderPhotoArchive();

    // ===== macOS 부팅 시퀀스 =====
    (function bootSequence() {
      const bootScreen  = document.getElementById('bootScreen');
      const bootPhase   = document.getElementById('bootPhase');
      const welcomePhase = document.getElementById('welcomePhase');
      const bootBar     = document.getElementById('bootBar');
      const bootSkip    = document.getElementById('bootSkip');

      // 모바일: mac 부팅 대신 에디토리얼 로더 (워드마크 + 프로그레스 라인)
      if (window.innerWidth < 820) {
        if (bootScreen) bootScreen.remove();
        const loader = document.getElementById('mLoader');
        const fill = document.getElementById('mLoaderFill');
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const done = () => {
          document.body.classList.add('m-booted');
          if (loader) {
            loader.classList.add('is-done');
            setTimeout(() => loader.remove(), 800);
          }
        };
        if (!loader || reduce) { done(); return; }
        requestAnimationFrame(() => { if (fill) fill.style.width = '100%'; });
        setTimeout(done, 1650);
        return;
      }

      if (!bootScreen) return;

      let finished = false;
      const timers = [];
      const schedule = (fn, delay) => { timers.push(setTimeout(fn, delay)); };

      // 로딩바 시작
      schedule(() => { bootBar.style.width = '100%'; }, 300);

      // Phase 1 → Phase 2: 부팅 화면 페이드아웃, 웰컴 페이드인
      schedule(() => {
        bootPhase.classList.add('hidden');
        schedule(() => {
          welcomePhase.classList.add('visible');
        }, 300);
      }, 2700);

      // Phase 2 → 포트폴리오: 전체 오버레이 페이드아웃
      function finishBoot() {
        if (finished) return;
        finished = true;
        timers.forEach(clearTimeout);

        bootScreen.classList.add('fade-out');
        setTimeout(() => { bootScreen.remove(); }, 700);

        // 데스크탑: 빈 화면에 노트 먼저 pop → 잠시 후 Work Archive 자동 오픈
        if (window.innerWidth >= 820) {
          const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
          const sticky = document.getElementById('desktopSticky');
          setTimeout(() => {
            if (sticky) {
              sticky.classList.remove('is-hidden');
              sticky.classList.add('is-revealed');
            }
          }, 750);
          setTimeout(() => { openWindow('archiveWindow'); }, 750 + (reduce ? 300 : 1250));
        }
      }

      schedule(finishBoot, 5000);

      if (bootSkip) {
        bootSkip.addEventListener('click', finishBoot);
      }
    })();

    // ===== 모바일 이미지 라이트박스 (미리보기 탭 시 전체화면 확대) =====
    const mLightbox = document.getElementById('mLightbox');
    const mLightboxImg = document.getElementById('mLightboxImg');
    const mLightboxClose = document.getElementById('mLightboxClose');
    let mLightboxLastFocus = null;

    function openMobileLightbox(src, alt, caption) {
      if (!mLightbox || !mLightboxImg || !src) return;
      mLightboxImg.src = src;
      mLightboxImg.alt = alt || '';
      const cap = document.getElementById('mLightboxCaption');
      if (cap) {
        cap.textContent = caption || alt || '';
        cap.hidden = !(caption || alt);
      }
      mLightbox.hidden = false;
      // 세로로 긴 이미지도 항상 맨 위부터 보이도록 스크롤 초기화
      const scroller = document.getElementById('mLightboxScroll');
      if (scroller) scroller.scrollTop = 0;
      document.body.style.overflow = 'hidden';
      mLightboxLastFocus = document.activeElement;
      mLightboxClose && mLightboxClose.focus();
    }

    function closeMobileLightbox() {
      if (!mLightbox) return;
      mLightbox.hidden = true;
      mLightboxImg.src = '';
      document.body.style.overflow = '';
      if (mLightboxLastFocus && mLightboxLastFocus.focus) mLightboxLastFocus.focus();
    }

    if (mLightbox) {
      mLightboxClose && mLightboxClose.addEventListener('click', closeMobileLightbox);
      // 이미지 바깥(어두운 배경) 탭 시 닫기
      mLightbox.addEventListener('click', (e) => {
        if (e.target === mLightbox) closeMobileLightbox();
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !mLightbox.hidden) closeMobileLightbox();
      });
    }

    // 모바일 감지 → 안내 화면 표시
    function checkMobile() {
      const mobilePortfolio = document.getElementById('mobilePortfolio');
      const desk = document.getElementById('desk');
      if (!mobilePortfolio) return;
      if (window.innerWidth < 820) {
        mobilePortfolio.style.display = 'block';
        if (desk) desk.style.display = 'none';
        initMobile(); // 데스크톱 → 모바일 리사이즈 시에도 렌더 보장
      } else {
        mobilePortfolio.style.display = 'none';
        if (desk) desk.style.display = '';
      }
    }
    checkMobile();
    window.addEventListener('resize', checkMobile);
    initMobile();

    // ===== 모바일 포트폴리오 초기화 (Editorial Index) =====
    function initMobile() {
      if (window.innerWidth >= 820) return;
      const list = document.getElementById('mIndexList');
      if (!list || list.dataset.rendered) return;
      list.dataset.rendered = 'true';

      const mobileProjects = projects.filter(p => !p.draftCase);

      // 목차 표기용 이름 (라벨 기준: 큰 제목 / 부제)
      const displayNames = {
        'NOLL':    ['NOLL', '니치 향수 — 브랜드 & 웹사이트'],
        '약속':     ['약속', '약국 픽업 앱 — UX / UI'],
        'NEROLIA': ['NÉROLIA', '퍼퓸 탈취제 — 콘셉트 상세페이지'],
        'TEDDY':   ['Teddy Bear', '야구 굿즈 — 상세페이지 리뉴얼'],
        'SNS':     ['SNS Campaign', '야구 굿즈 — 인스타그램 캠페인']
      };

      // 미리보기 한 컷 (라벨 배지 옵션)
      const shot = (src, full, caption, label, isAfter) => `
        <figure class="m-shot">
          <img src="${src}" data-full="${full || src}" data-caption="${caption}"
            alt="${caption}" loading="lazy" role="button" tabindex="0">
          ${label ? `<figcaption${isAfter ? ' class="is-after"' : ''}>${label}</figcaption>` : ''}
        </figure>`;

      list.innerHTML = mobileProjects.map((project, idx) => {
        const no = String(idx + 1).padStart(2, '0');
        const names = displayNames[project.label] || [project.title, project.type];
        const highlights = (project.highlights || []).map(h => `<li>${h}</li>`).join('');
        const desc = project.mobileDesc || project.description || '';

        let previews = '';
        let previewNote = '';
        let extraBtn = '';

        if (project.gallery) {
          // SNS 캠페인 — 전체 컷 노출
          previews = project.gallery.map((s, i) =>
            shot(s, s, `${project.title} · ${String(i + 1).padStart(2, '0')} / ${project.gallery.length}`)).join('');
          previewNote = `캠페인 비주얼 전체 ${project.gallery.length}컷 — 옆으로 넘겨보세요`;
        } else if (project.beforeImages && project.afterImages) {
          // Teddy Bear — Before / After 라벨 컷
          previews =
            project.beforeImages.map((s, i) => shot(s, s, `${project.title} · Before ${i + 1}`, `Before ${String(i + 1).padStart(2, '0')}`, false)).join('') +
            project.afterImages.map((s, i) => shot(s, s, `${project.title} · After ${i + 1}`, `After ${String(i + 1).padStart(2, '0')}`, true)).join('');
          previewNote = 'Before → After 순서 — 옆으로 넘겨보세요';
          if (project.fullImage) {
            extraBtn = `<button class="ed-cta is-ghost" type="button" data-lightbox-full="${project.fullImage}" data-lightbox-caption="${project.title} — 리뉴얼 상세페이지 전체">리뉴얼 상세페이지 전체 보기</button>`;
          }
        } else if (project.yakCase) {
          previews = [
            ['assets/app-ui/01-loading.webp', '로딩'],
            ['assets/app-ui/02-search.webp', '약 검색'],
            ['assets/app-ui/03-result.webp', '검색 결과'],
            ['assets/app-ui/04-pharmacy-detail.webp', '약국 상세'],
            ['assets/app-ui/06-reservation-01.webp', '픽업 예약'],
            ['assets/app-ui/09-complete.webp', '예약 완료']
          ].map(([s, l]) => shot(s, s, `${project.title} · ${l}`, l)).join('');
          previewNote = '핵심 플로우 6개 화면 — 옆으로 넘겨보세요';
        } else if (project.mobileGallery) {
          previews = project.mobileGallery.map(s => shot(s, s, project.title)).join('');
          previewNote = '브랜드 무드와 웹 화면 미리보기';
        } else if (project.detailImage) {
          const fullSrc = project.fullImage || project.detailImage;
          previews = shot(project.detailImage, fullSrc, `${project.title} — 상세페이지`, '상세페이지');
          previewNote = '탭하면 상세페이지 전체를 위에서부터 볼 수 있어요';
          if (project.fullImage) {
            extraBtn = `<button class="ed-cta is-ghost" type="button" data-lightbox-full="${project.fullImage}" data-lightbox-caption="${project.title} — 상세페이지 전체">상세페이지 전체 보기</button>`;
          }
        }

        const liveButton = project.liveLink
          ? `<a class="ed-cta" href="${project.liveLink}" target="_blank" rel="noreferrer">웹사이트 둘러보기 ↗</a>`
          : '';

        return `
          <article class="ed-item">
            <button class="ed-item-head" type="button" aria-expanded="false">
              <span class="ed-item-ghost" aria-hidden="true">${no}</span>
              <span class="ed-item-titles">
                <strong class="ed-item-title">${names[0]}</strong>
                <span class="ed-item-sub">${names[1]}</span>
              </span>
              <span class="ed-item-side">
                <span class="ed-item-year">${project.year}</span>
                <span class="ed-item-plus" aria-hidden="true"></span>
              </span>
            </button>
            <div class="ed-item-body" hidden>
              <p class="ed-item-desc">${desc}</p>
              ${previews ? `<div class="ed-shots">${previews}</div>` : ''}
              ${previewNote ? `<p class="ed-shots-note">${previewNote}</p>` : ''}
              ${highlights ? `<ul class="ed-points">${highlights}</ul>` : ''}
              <div class="ed-item-meta">
                <div><span>Role</span><em>${project.role}</em></div>
                <div><span>Tools</span><em>${project.tools}</em></div>
              </div>
              ${extraBtn}
              ${liveButton}
            </div>
          </article>`;
      }).join('');

      // 미리보기 이미지 탭 → 전체화면 라이트박스
      list.querySelectorAll('.ed-shots img[data-full]').forEach(img => {
        const open = () => openMobileLightbox(img.dataset.full, img.alt, img.dataset.caption);
        img.addEventListener('click', open);
        img.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
        });
      });

      // 전체 상세페이지 보기 버튼 → 라이트박스
      list.querySelectorAll('[data-lightbox-full]').forEach(btn => {
        btn.addEventListener('click', () =>
          openMobileLightbox(btn.dataset.lightboxFull, btn.dataset.lightboxCaption || '', btn.dataset.lightboxCaption));
      });

      // 목차 아코디언 (부드러운 높이 전환 + 내부 스태거)
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      list.querySelectorAll('.ed-item-head').forEach(btn => {
        btn.addEventListener('click', () => {
          const item = btn.closest('.ed-item');
          const body = item.querySelector('.ed-item-body');
          if (item.dataset.animating) return;
          const canAnimate = typeof body.animate === 'function' && !reduceMotion;
          const isOpen = !body.hidden;

          if (!canAnimate) {
            body.hidden = isOpen;
            item.classList.toggle('is-open', !isOpen);
            btn.setAttribute('aria-expanded', String(!isOpen));
            return;
          }

          item.dataset.animating = '1';
          if (isOpen) {
            item.classList.remove('is-open');
            btn.setAttribute('aria-expanded', 'false');
            const h = body.scrollHeight;
            body.style.overflow = 'hidden';
            const anim = body.animate(
              [{ height: h + 'px', opacity: 1 }, { height: '0px', opacity: 0 }],
              { duration: 320, easing: 'cubic-bezier(.4,0,.2,1)' }
            );
            anim.onfinish = () => {
              body.hidden = true;
              body.style.overflow = '';
              delete item.dataset.animating;
            };
          } else {
            body.hidden = false;
            item.classList.add('is-open');
            btn.setAttribute('aria-expanded', 'true');
            const h = body.scrollHeight;
            body.style.overflow = 'hidden';
            const anim = body.animate(
              [{ height: '0px', opacity: .4 }, { height: h + 'px', opacity: 1 }],
              { duration: 420, easing: 'cubic-bezier(.22,1,.36,1)' }
            );
            Array.from(body.children).forEach((child, i) => {
              child.animate(
                [{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }],
                { duration: 460, delay: 90 + i * 55, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards' }
              );
            });
            anim.onfinish = () => {
              body.style.overflow = '';
              delete item.dataset.animating;
              setTimeout(() => item.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 30);
            };
          }
        });
      });

      // 스크롤 리빌 (목차 행 · About · Contact · 푸터)
      const revTargets = [
        ...list.querySelectorAll('.ed-item'),
        ...document.querySelectorAll('.ed-about > *, .ed-contact > *, .ed-foot p')
      ];
      if ('IntersectionObserver' in window && !reduceMotion) {
        revTargets.forEach(el => el.classList.add('ed-rev'));
        const io = new IntersectionObserver((entries) => {
          entries.forEach(en => {
            if (en.isIntersecting) {
              en.target.classList.add('is-in');
              io.unobserve(en.target);
            }
          });
        }, { threshold: .06, rootMargin: '0px 0px -5% 0px' });
        revTargets.forEach(el => io.observe(el));
      }

      // 스크롤 디테일: 마스트헤드 숨김/노출 + 표지 패럴랙스
      const masthead = document.querySelector('.ed-masthead');
      const statement = document.querySelector('.ed-statement');
      let lastY = window.scrollY;
      let ticking = false;
      function onMobileScroll() {
        ticking = false;
        if (window.innerWidth >= 820) return;
        const y = window.scrollY;
        if (masthead) {
          if (y > 90 && y > lastY + 4) masthead.classList.add('is-hidden');
          else if (y < lastY - 4 || y <= 90) masthead.classList.remove('is-hidden');
        }
        if (statement && !reduceMotion) {
          const p = Math.min(y / (window.innerHeight * .7), 1);
          statement.style.transform = 'translateY(' + (y * .16).toFixed(1) + 'px)';
          statement.style.opacity = String(Math.max(1 - p * .9, .1));
        }
        lastY = y;
      }
      window.addEventListener('scroll', () => {
        if (!ticking) { ticking = true; requestAnimationFrame(onMobileScroll); }
      }, { passive: true });

      // 로더 종료 훅 폴백 (오류 대비 — 어떤 경우에도 콘텐츠는 노출)
      if (!document.getElementById('bootScreen') && !document.getElementById('mLoader')) {
        document.body.classList.add('m-booted');
      } else {
        setTimeout(() => document.body.classList.add('m-booted'), 6800);
      }
    }

    function updateTopbarClock() {
      const clock = document.getElementById('topbarClock');
      if (!clock) return;
      const now = new Date();
      const weekdays = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
      let hour = now.getHours();
      const minutes = String(now.getMinutes()).padStart(2, '0');
      const ampm = hour >= 12 ? 'PM' : 'AM';
      hour = hour % 12 || 12;
      clock.textContent = `${weekdays[now.getDay()]} ${hour}:${minutes} ${ampm}`;
    }
    updateTopbarClock();
    setInterval(updateTopbarClock, 60000);

    // 다크모드 토글 비활성화 (디자인 시스템 완성 후 재활성화 예정)

    // ===== 케이스 스터디 섹션 fade-up =====
    const _reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function revealCasePage(pageEl) {
      if (!pageEl) return;
      const root = pageEl.closest('.case-pages');
      if (!root) return;
      const blocks = Array.from(pageEl.children);

      if (_reduceMotion) {
        blocks.forEach(b => b.classList.add('case-reveal', 'is-in'));
        return;
      }

      // 이전 섹션 관찰 해제
      if (root._caseObserver) root._caseObserver.disconnect();
      root.scrollTop = 0;

      blocks.forEach((b, i) => {
        b.classList.add('case-reveal');
        b.classList.remove('is-in');
        b.style.transitionDelay = `${Math.min(i, 6) * 55}ms`;
      });

      const obs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            obs.unobserve(entry.target);
          }
        });
      }, { root, threshold: 0.1, rootMargin: '0px 0px -6% 0px' });

      blocks.forEach(b => obs.observe(b));
      root._caseObserver = obs;
    }

    // ===== Dock 매그니피케이션 (이웃 아이콘 반응) =====
    (function dockMagnify() {
      const dock = document.querySelector('.dock.portfolio-dock');
      if (!dock) return;
      if (_reduceMotion || window.matchMedia('(pointer: coarse)').matches) return;

      const items = Array.from(dock.querySelectorAll('button'));
      if (!items.length) return;
      dock.classList.add('dock-magnify');

      const MAX_SCALE = 1.4;   // 커서 바로 아래 아이콘
      const RANGE = 105;       // 영향 반경(px)

      function update(clientX) {
        items.forEach(item => {
          const rect = item.getBoundingClientRect();
          const center = rect.left + rect.width / 2;
          const dist = Math.abs(clientX - center);
          if (dist < RANGE) {
            const t = 1 - dist / RANGE;
            const eased = t * t * (3 - 2 * t); // smoothstep
            const scale = 1 + (MAX_SCALE - 1) * eased;
            item.style.setProperty('transform', `translateY(${-10 * eased}px) scale(${scale})`, 'important');
          } else {
            item.style.setProperty('transform', 'translateY(0) scale(1)', 'important');
          }
        });
      }
      function reset() {
        items.forEach(item => item.style.removeProperty('transform'));
      }

      dock.addEventListener('pointermove', e => {
        if (e.pointerType === 'touch') return;
        update(e.clientX);
      });
      dock.addEventListener('pointerleave', reset);
    })();

    // Work Archive 자동 오픈은 부팅 시퀀스에서 노트 등장 이후로 처리됨
    // (mobile portfolio refresh: 2026-07-03)
