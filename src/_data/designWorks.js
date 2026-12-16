// 디자인 병행 작업 페이지(/design/) 데이터. 2010~2020년 퍼블리싱과 함께 맡은 디자인 작업
// 노출 문구는 "디자인 병행 작업"으로 통일하고 기간은 안내문에만 둠(2026-12-16 사용자 결정)
// 이미지는 2021년 이력/경력서 PDF에서 잘라낸 것(assets/images/design/). 원본 파일을 찾으면 같은 이름으로 교체
// 설명·한 일(points)·도구(tags)도 같은 PDF의 경력기술서 내용 기준. 카드에는 desc까지, 모달에는 points까지 보여 줌
// role: both = 디자인+퍼블리싱(직접 구현까지), design = 디자인만. 카드·모달 뱃지로 구분
// 현재 이력서에 없는 경력(2010년 이전)의 작업은 넣지 않음
module.exports = {
  intro: "2010~2020년 퍼블리싱과 함께 맡았던 디자인 작업입니다.",
  groups: [
    {
      title: "웹 화면",
      items: [
        {
          slug: "smart-portal",
          role: "both",
          title: "스마트포탈 메인·소통 게시판 리뉴얼",
          meta: "에스오월드테크놀리지 · 2015",
          desc: "포털 메인과 방명록 형태의 소통 게시판 디자인 변경과 코딩 정리",
          points: [
            "중첩 테이블로 된 코딩 방식을 웹표준으로 정리",
            "겹쳐 있던 테두리와 여백을 줄이고, 상하좌우 여백 크기를 같게 적용",
            "영역별로 테두리와 배경색을 통일해 영역 구분을 명확하게",
            "카카오톡 외 대표 SNS 공유 기능 추가",
          ],
          tags: ["Photoshop", "HTML·CSS", "JavaScript", "PHP", "SNS API"],
        },
        {
          slug: "smart-portal-mypage",
          role: "both",
          title: "스마트포탈 마이페이지",
          meta: "에스오월드테크놀리지 · 2015",
          desc: "자주 쓰는 메뉴와 커뮤니티 활성화를 위한 본인 사이트 관리 기능",
          points: [
            "모바일 관리 페이지가 없어 생기던 불편을 줄이려 주요 메뉴로 신설",
            "커뮤니티 활성화를 위한 댓글 모아보기 신설 (PHP·MySQL 참여)",
            "기존 프로필 메뉴를 전자명함 형태로 바꿔 차별화 (PHP·MySQL 참여)",
          ],
          tags: ["Photoshop", "HTML·CSS", "JavaScript", "PHP·MySQL"],
        },
        {
          slug: "appletree-site",
          role: "both",
          title: "사과나무스튜디오 대표·지점 사이트",
          meta: "애플트리팩토리 · 2011–2014",
          desc: "아기·가족사진 스튜디오의 대표 사이트 2개와 지점 사이트 16개 제작·유지보수",
          points: [
            "iappletree.com, studioiwa.co.kr 대표 사이트 제작·유지보수",
            "gangnam.iappletree.com 등 16개 지점 사이트 제작·유지보수",
          ],
          tags: ["Photoshop", "HTML·CSS", "JavaScript", "jQuery", "PHP·MySQL"],
        },
        {
          slug: "plejo-mall",
          role: "both",
          title: "스킨미소몰 PC·모바일",
          meta: "플레조 · 2010–2011",
          desc: "Cafe24 기반 쇼핑몰 PC·모바일 화면 제작",
          points: [],
          tags: ["Photoshop", "HTML·CSS"],
        },
        {
          slug: "harfko",
          role: "both",
          title: "HARFKO2019 온라인 박람회",
          meta: "2019 · 프리랜서",
          desc: "한국냉동공조산업협회 HARFKO2019 온라인 전시 제작·관리",
          points: [],
          tags: [],
        },
      ],
    },
    {
      title: "브랜딩·패키지",
      items: [
        {
          slug: "wiseselection-branding",
          role: "design",
          title: "CI·BI, 배송 패키지",
          meta: "와이즈셀렉션 · 2018–2020",
          desc: "영양제 추천·판매 서비스의 CI·BI와 배송 패키지 제작",
          points: [
            "CI·BI 제작",
            "소비자에게 전달되는 배송 패키지 구성·제작",
          ],
          tags: ["Photoshop", "Illustrator"],
        },
        {
          slug: "plejo-package",
          role: "design",
          title: "이어폰 제품 패키지",
          meta: "플레조 · 2010–2011",
          desc: "자사 제품 패키지와 매뉴얼 제작",
          points: [
            "제품 패키지 디자인",
            "제품 매뉴얼 제작",
          ],
          tags: ["Photoshop", "Illustrator"],
        },
      ],
    },
    {
      title: "이벤트·상세페이지·인쇄물",
      items: [
        {
          slug: "appletree-event",
          role: "both",
          title: "본사·지점 이벤트 페이지",
          meta: "애플트리팩토리 · 2011–2014",
          desc: "본사와 지점 이벤트 기획·진행, 이벤트 페이지 제작",
          points: [
            "본사·지점 이벤트 기획과 진행",
            "카페와 업체(하나투어, 세피앙, 더다인 등) 제휴 이벤트 기획·진행",
          ],
          tags: ["Photoshop", "HTML·CSS", "JavaScript", "PHP·MySQL"],
        },
        {
          slug: "plejo-detail",
          role: "both",
          title: "제품 상세페이지",
          meta: "플레조 · 2010–2011",
          desc: "제품 촬영부터 상품페이지 제작까지",
          points: [
            "제품 사진 촬영",
            "상품페이지 디자인과 HTML·CSS 제작",
          ],
          tags: ["Photoshop", "HTML·CSS", "촬영"],
        },
        {
          slug: "appletree-print",
          role: "design",
          title: "회사소개서·상품안내서·홍보물",
          meta: "애플트리팩토리 · 2011–2014",
          desc: "회사와 상품을 알리는 인쇄물 디자인",
          points: [
            "회사소개서, 상품안내서",
            "오프라인 행사용 홍보물",
          ],
          tags: ["Photoshop", "Illustrator"],
        },
      ],
    },
    {
      title: "제품 촬영",
      items: [
        {
          slug: "wiseselection-photo",
          role: "design",
          title: "입고 제품 촬영·보정",
          meta: "와이즈셀렉션 · 2018–2020",
          desc: "입고 제품의 촬영 방향 설정과 촬영·보정",
          points: [
            "신규 입고 제품의 정보 등록용 촬영",
            "썸네일 리뉴얼 방향 설정과 테스트 촬영",
          ],
          tags: ["촬영", "Photoshop"],
        },
      ],
    },
  ],
};
