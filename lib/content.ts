import { isReleased } from './publish-gate';
import { scheduledGuides } from './scheduled/guides';
import { scheduledVehicles } from './scheduled/vehicles';
import { isRegionPublished } from './region-registry';

export const categories = [
  {
    slug: 'vehicles',
    name: '차종별',
    title: '내 차에 맞는 배터리부터',
    description: '제조사와 차종으로 교체 전 확인할 정보를 찾아보세요.',
    eyebrow: 'FIND YOUR CAR',
  },
  {
    slug: 'regions',
    name: '지역별',
    title: '내가 있는 곳에서 시작하세요',
    description: '지역을 선택하고 주차 위치와 현장 조건을 미리 확인하세요.',
    eyebrow: 'FIND YOUR AREA',
  },
  {
    slug: 'battery-info',
    name: '배터리/차량 정보',
    title: '알고 바꾸면, 더 안심되니까',
    description:
      '방전 증상부터 배터리 종류까지. 내 차에 필요한 정보를 쉽게 정리했습니다.',
    eyebrow: 'BATTERY JOURNAL',
  },
  {
    slug: 'service',
    name: '출장교체 · 비용',
    title: '교체 과정은 간단하게, 비용은 명확하게',
    description: '제품과 작업 조건을 확인한 뒤, 총비용과 일정을 상담하세요.',
    eyebrow: 'HOW IT WORKS',
  },
  {
    slug: 'blog',
    name: '블로그',
    title: '배터리콜 블로그',
    description: '배터리 관리 팁부터 현장 이야기까지, 배터리콜의 유용한 이야기.',
    eyebrow: 'BLOG',
  },
];
export type VehicleBody =
  | 'sedan'
  | 'suv'
  | 'minivan'
  | 'compact'
  | 'truck'
  | 'trunk'
  | 'hybrid';
export type VehicleGeneration = {
  label: string;
  years?: string;
  fuel?: string;
  isg?: boolean;
  battery: string;
  note?: string;
};
export type Vehicle = {
  slug: string;
  brand: string;
  name: string;
  /** 화면에 표시하는 차급 (예: 준중형, 중형 SUV) */
  vehicleClass: string;
  note: string;
  guide?: string;
  body?: VehicleBody;
  /** draft는 목록·라우트·사이트맵·홈·문의 선택 어디에도 노출하지 않는다 */
  status: 'draft' | 'published';
  publishedAt?: string;
  generations?: VehicleGeneration[];
  /** 내부용, 화면에 쓰지 않음 */
  sources?: string[];
};

export const allVehicles: Vehicle[] = [
  {
    slug: 'grandeur',
    brand: '현대',
    name: '그랜저',
    vehicleClass: '준대형',
    body: 'sedan',
    status: 'published',
    note: '연식 · 엔진 · ISG 유무 확인',
    guide: 'grandeur-battery-check',
  },
  {
    slug: 'avante',
    brand: '현대',
    name: '아반떼',
    vehicleClass: '준중형',
    body: 'sedan',
    status: 'published',
    note: '세대 · 장착 배터리 규격 확인',
    guide: 'avante-starting-check',
  },
  {
    slug: 'sorento',
    brand: '기아',
    name: '쏘렌토',
    vehicleClass: '중형 SUV',
    body: 'suv',
    status: 'published',
    note: '가솔린 · 디젤 · 하이브리드 구분',
    guide: 'sorento-battery-guide',
  },
  {
    slug: 'sportage',
    brand: '기아',
    name: '스포티지',
    vehicleClass: '준중형 SUV',
    body: 'suv',
    status: 'published',
    note: '연식 · 엔진 · 배터리 타입 확인',
    guide: 'sportage-battery-guide',
  },
  {
    slug: 'g80',
    brand: '제네시스',
    name: 'G80',
    vehicleClass: '대형',
    body: 'sedan',
    status: 'published',
    note: '장착 위치 · 배터리 종류 확인',
    guide: 'g80-battery-check',
  },
  {
    slug: 'bmw-5',
    brand: '수입차',
    name: 'BMW 5시리즈',
    vehicleClass: '중형',
    body: 'sedan',
    status: 'published',
    note: '차대 정보 · 배터리 종류 확인',
    guide: 'bmw-5-battery-check',
  },
  {
    slug: 'k5',
    brand: '기아',
    name: 'K5',
    vehicleClass: '중형',
    body: 'sedan',
    status: 'published',
    note: '세대 · 엔진 · ISG 유무 확인',
    guide: 'k5-battery-spec-check',
  },
  {
    slug: 'k7',
    brand: '기아',
    name: 'K7',
    vehicleClass: '준대형',
    note: '세대 · 장착 배터리 규격 확인',
    body: 'sedan',
    status: 'published',
    publishedAt: '2026-11-05',
  },
  {
    slug: 'santafe',
    brand: '현대',
    name: '싼타페',
    vehicleClass: '중형 SUV',
    note: '세대 · 장착 배터리 규격 확인',
    body: 'suv',
    status: 'published',
    publishedAt: '2026-11-05',
  },
  {
    slug: 'starex',
    brand: '현대',
    name: '스타렉스',
    vehicleClass: '승합',
    note: '세대 · 장착 배터리 규격 확인',
    body: 'minivan',
    status: 'published',
    publishedAt: '2026-11-05',
  },
  {
    slug: 'sonata',
    brand: '현대',
    name: '쏘나타',
    vehicleClass: '중형',
    note: '세대 · 장착 배터리 규격 확인',
    body: 'sedan',
    status: 'published',
    publishedAt: '2026-11-05',
  },
  {
    slug: 'porter',
    brand: '현대',
    name: '포터',
    vehicleClass: '소형 화물',
    note: '세대 · 장착 배터리 규격 확인',
    body: 'truck',
    status: 'published',
    publishedAt: '2026-11-09',
  },
  {
    slug: 'bongo',
    brand: '기아',
    name: '봉고',
    vehicleClass: '소형 화물',
    note: '세대 · 장착 배터리 규격 확인',
    body: 'truck',
    status: 'published',
    publishedAt: '2026-11-09',
  },
  {
    slug: 'k3',
    brand: '기아',
    name: 'K3',
    vehicleClass: '준중형',
    note: '세대 · 장착 배터리 규격 확인',
    body: 'sedan',
    status: 'published',
    publishedAt: '2026-11-09',
  },
  {
    slug: 'carnival',
    brand: '기아',
    name: '카니발',
    vehicleClass: '미니밴',
    note: '세대 · 장착 배터리 규격 확인',
    body: 'minivan',
    status: 'published',
    publishedAt: '2026-11-09',
  },
  {
    slug: 'tucson',
    brand: '현대',
    name: '투싼',
    vehicleClass: '준중형 SUV',
    note: '세대 · 장착 배터리 규격 확인',
    body: 'suv',
    status: 'published',
    publishedAt: '2026-11-09',
  },
  {
    slug: 'spark',
    brand: '쉐보레',
    name: '스파크',
    vehicleClass: '경차',
    note: '세대 · 장착 배터리 규격 확인',
    body: 'compact',
    status: 'published',
    publishedAt: '2026-11-23',
  },
  {
    slug: 'morning',
    brand: '기아',
    name: '모닝',
    vehicleClass: '경차',
    note: '세대 · 장착 배터리 규격 확인',
    body: 'compact',
    status: 'published',
    publishedAt: '2026-11-23',
  },
  {
    slug: 'mohave',
    brand: '기아',
    name: '모하비',
    vehicleClass: '대형 SUV',
    note: '세대 · 장착 배터리 규격 확인',
    body: 'suv',
    status: 'published',
    publishedAt: '2026-11-11',
  },
  {
    slug: 'veracruz',
    brand: '현대',
    name: '베라크루즈',
    vehicleClass: '대형 SUV',
    note: '세대 · 장착 배터리 규격 확인',
    body: 'suv',
    status: 'published',
    publishedAt: '2026-11-11',
  },
  {
    slug: 'sm3',
    brand: '르노삼성',
    name: 'SM3',
    vehicleClass: '준중형',
    note: '세대 · 장착 배터리 규격 확인',
    body: 'sedan',
    status: 'published',
    publishedAt: '2026-11-24',
  },
  {
    slug: 'sm5',
    brand: '르노삼성',
    name: 'SM5',
    vehicleClass: '중형',
    note: '세대 · 장착 배터리 규격 확인',
    body: 'sedan',
    status: 'published',
    publishedAt: '2026-11-24',
  },
  {
    slug: 'sm7',
    brand: '르노삼성',
    name: 'SM7',
    vehicleClass: '준대형',
    note: '세대 · 장착 배터리 규격 확인',
    body: 'trunk',
    status: 'published',
    publishedAt: '2026-11-23',
  },
  {
    slug: 'k9',
    brand: '기아',
    name: 'K9',
    vehicleClass: '대형',
    note: '세대 · 장착 배터리 규격 확인',
    body: 'trunk',
    status: 'published',
    publishedAt: '2026-11-23',
  },
  {
    slug: 'ioniq',
    brand: '현대',
    name: '아이오닉',
    vehicleClass: '준중형',
    note: '세대 · 장착 배터리 규격 확인',
    body: 'hybrid',
    status: 'published',
    publishedAt: '2026-11-24',
  },
  {
    slug: 'genesis-dh',
    brand: '제네시스',
    name: '제네시스 DH',
    vehicleClass: '대형',
    note: '세대 · 장착 배터리 규격 확인',
    body: 'trunk',
    status: 'published',
    publishedAt: '2026-11-23',
  },
  {
    slug: 'avante-ad',
    brand: '현대',
    name: '아반떼 AD',
    vehicleClass: '준중형',
    note: '세대 · 장착 배터리 규격 확인',
    body: 'sedan',
    status: 'published',
    publishedAt: '2026-11-11',
  },
  {
    slug: 'avante-hd',
    brand: '현대',
    name: '아반떼 HD',
    vehicleClass: '준중형',
    note: '세대 · 장착 배터리 규격 확인',
    body: 'sedan',
    status: 'published',
    publishedAt: '2026-11-11',
  },
  {
    slug: 'ray',
    brand: '기아',
    name: '레이',
    vehicleClass: '경차',
    note: '세대 · 장착 배터리 규격 확인',
    body: 'compact',
    status: 'published',
    publishedAt: '2026-11-11',
  },
  {
    slug: 'casper',
    brand: '현대',
    name: '캐스퍼',
    vehicleClass: '경차',
    note: '세대 · 장착 배터리 규격 확인',
    body: 'compact',
    status: 'published',
    publishedAt: '2026-11-24',
  },
  {
    slug: 'palisade',
    brand: '현대',
    name: '팰리세이드',
    vehicleClass: '대형 SUV',
    note: '세대 · 장착 배터리 규격 확인',
    body: 'suv',
    status: 'published',
    publishedAt: '2026-11-24',
  },
  {
    slug: 'tivoli',
    brand: 'KG모빌리티',
    name: '티볼리',
    vehicleClass: '소형 SUV',
    note: '세대 · 장착 배터리 규격 확인',
    body: 'suv',
    status: 'published',
    publishedAt: '2026-11-24',
  },  {
    slug: 'korando',
    brand: 'KG모빌리티',
    name: '코란도',
    vehicleClass: '준중형 SUV',
    note: '세대 · 장착 배터리 규격 확인',
    body: 'suv',
    status: 'published',
    publishedAt: '2026-12-02',
  },
];

/** 공개(published) 차종만. 사이트 전체가 이 목록만 쓴다. */
export const vehicles: Vehicle[] = [...allVehicles, ...scheduledVehicles].filter(
  (v) => v.status === 'published' && isReleased(v),
);
export type Region = {
  slug: string;
  name: string;
  areas: string[];
  note: string;
  /** true: 파트너 준비 중인 보류 권역. 페이지(200)는 유지하되 CTA·방문 약속·사이트맵 제외 */
  hold: boolean;
  /** 운영 권역 전용 본문 (권역별 실제 정보). 보류 권역은 없음 */
  profile?: {
    summary: string;
    living: string[];
    parking: string;
    route: string;
    checks: string[];
    faqs: { q: string; a: string }[];
  };
};
const regionPages: Region[] = [
  {
    slug: 'daegu',
    name: '대구',
    areas: [],
    hold: false,
    note: '아파트 단지 지하주차장이 많아 층수와 진입 높이를 함께 알려주세요.',
    profile: {
      summary:
        '대구는 아파트 단지와 상가 밀집 지역이 넓게 이어진 도시라 지하주차장이나 기계식 주차에서 방전되는 경우가 많습니다. 현장에서 배터리 상태를 확인하고 교체까지 이어서 진행합니다.',
      living: [
        '수성구·달서구 대단지 아파트 지역',
        '북구·동구 주거지와 상가 밀집 지역',
        '중구·서구 도심 및 시장 주변 노상·유료 주차장',
        '달성군 산업단지와 외곽 주거지',
      ],
      parking:
        '대단지 아파트는 차단기 등록 차량만 진입할 수 있고 지하 2~3층까지 내려가는 곳이 많습니다. 도심 상가 지역은 노상 주차가 많아 정차 위치와 주변 통행 여건을 먼저 확인합니다.',
      route:
        '대구 안에서도 생활권마다 도로 사정이 다르므로 상담 때 단지명이나 가까운 건물명을 알려주시면 방문 동선을 맞춰 안내합니다. 방문 가능 여부와 시간은 상담 시 확인해 드립니다.',
      checks: [
        '아파트 지하주차장이면 층수와 차단기 등록 여부',
        '기계식 주차장이면 차량을 평지로 옮길 수 있는지',
        '보닛을 열 수 있는 측면 공간이 확보되는지',
      ],
      faqs: [
        {
          q: '대구 아파트 지하주차장에서도 교체할 수 있나요?',
          a: '가능합니다. 다만 진입 높이 제한과 통신 음영이 있는 곳이 있어, 상담 때 단지명과 지하 층수를 알려주시면 작업 가능 여부를 먼저 확인합니다.',
        },
        {
          q: '구까지 알려드려야 하나요?',
          a: '구·동 단위로 알려주시면 방문 동선을 맞추기 쉽습니다. 정확한 주소가 어렵다면 가까운 건물명이면 충분합니다.',
        },
        {
          q: '방문 시간은 얼마나 걸리나요?',
          a: '현재 위치와 작업 상황에 따라 달라 확정 시간을 미리 안내하지 않습니다. 상담 시 가능한 시간을 먼저 알려드립니다.',
        },
      ],
    },
  },
  {
    slug: 'gumi',
    name: '구미',
    areas: [],
    hold: false,
    note: '산업단지 주차장과 아파트 단지를 구분해 위치를 알려주세요.',
    profile: {
      summary:
        '구미는 국가산업단지 근무자의 출퇴근 차량이 많아, 공장 주변 주차장에서 시동이 걸리지 않는 문의가 잦은 지역입니다. 근무 시간 사이에 맞춰 현장에서 교체하는 방식으로 안내합니다.',
      living: [
        '인동·진평 등 아파트 밀집 주거지',
        '옥계·공단 인근 산업단지 근무지',
        '원평·송정 등 구도심과 상가 지역',
        '봉곡·형곡 등 신규 주거 단지',
      ],
      parking:
        '산업단지는 사업장 출입 절차가 있는 곳이 많아 방문 전에 출입 가능 여부를 알려주셔야 합니다. 주거 단지는 지상 주차가 많아 비교적 보닛 작업 공간을 확보하기 쉬운 편입니다.',
      route:
        '산업단지와 주거지가 나뉘어 있어 근무지에서 출발할지 집 근처에서 만날지에 따라 동선이 달라집니다. 상담 때 차량 위치를 알려주시면 가능한 방식을 안내합니다.',
      checks: [
        '사업장 출입증이나 방문 등록이 필요한지',
        '차량이 주차된 구역과 가까운 정문 위치',
        '근무 시간 중이라면 차량을 잠시 맡길 수 있는 시간대',
      ],
      faqs: [
        {
          q: '회사 주차장에서도 교체할 수 있나요?',
          a: '사업장 출입 승인이 가능한 곳이면 진행할 수 있습니다. 출입 절차가 있다면 상담 때 미리 알려주세요.',
        },
        {
          q: '퇴근 후에도 상담할 수 있나요?',
          a: '상담과 접수는 24시간 운영합니다. 방문 가능 시간은 접수 후 일정에 따라 안내합니다.',
        },
        {
          q: '구미 외곽도 가능한가요?',
          a: '위치에 따라 달라 상담 때 확인합니다. 읍·면 지역은 정확한 위치를 알려주시면 가능 여부를 먼저 답변드립니다.',
        },
      ],
    },
  },
  {
    slug: 'chilgok',
    name: '칠곡',
    areas: [],
    hold: false,
    note: '읍·면 지역은 가까운 건물이나 도로명을 알려주세요.',
    profile: {
      summary:
        '칠곡은 대구 북구와 맞닿은 지역으로, 왜관·북삼·석적 등 읍 단위 시가지와 농공단지, 농촌 마을이 함께 있습니다. 아파트와 노상 주차, 공장 주변 주차가 섞여 있어 위치 확인을 먼저 진행합니다.',
      living: [
        '왜관읍 시가지와 주택가',
        '북삼읍 아파트 단지와 산업 지역',
        '석적읍 신규 주거 단지',
        '대구 북구와 맞닿은 경계 지역',
      ],
      parking:
        '시가지 외곽에는 지상 주차와 노상 주차가 많아 작업 공간은 비교적 넉넉한 편입니다. 반면 농촌 마을 안쪽 도로는 폭이 좁을 수 있어 접근 가능한 길을 미리 확인합니다.',
      route:
        '대구 북구와 연결되는 도로 이용이 많아 경계 지역은 상담 때 정확한 위치에 따라 방문 방법을 안내합니다. 읍·면 지역은 주소 대신 가까운 건물명이나 도로명이 도움이 됩니다.',
      checks: [
        '차량이 있는 도로 폭과 정차 가능 여부',
        '농공단지라면 사업장 출입 방법',
        '주변에 눈에 띄는 건물이나 표지판',
      ],
      faqs: [
        {
          q: '읍·면 지역도 방문하나요?',
          a: '위치에 따라 달라지므로 상담 때 정확한 장소를 확인한 뒤 가능 여부를 안내합니다.',
        },
        {
          q: '대구 북구와 칠곡 경계에 있는데 어느 쪽인가요?',
          a: '행정구역과 관계없이 차량 위치를 기준으로 방문 방법을 안내합니다. 가까운 건물명을 알려주세요.',
        },
        {
          q: '좁은 길에 주차해 있어도 되나요?',
          a: '작업 공간이 확보되는지가 중요합니다. 사진이나 도로 상황을 알려주시면 작업 가능 여부를 먼저 확인합니다.',
        },
      ],
    },
  },
  {
    slug: 'gyeongsan',
    name: '경산',
    areas: [],
    hold: false,
    note: '대학가·신규 단지는 건물명이나 단지명을 알려주세요.',
    profile: {
      summary:
        '경산은 대학 인근 원룸 지역과 중산·옥산 등 신규 아파트 단지가 함께 있고, 대구 수성구·동구와 가까운 생활권입니다. 원룸 밀집 지역은 주차 공간이 좁은 경우가 많아 위치를 먼저 확인합니다.',
      living: [
        '대학가 주변 원룸·오피스텔 밀집 지역',
        '중산·옥산 등 대단지 아파트',
        '하양·진량 등 읍 단위 시가지',
        '대구 수성구·동구와 맞닿은 경계 지역',
      ],
      parking:
        '대학가는 원룸 건물 앞이나 골목 주차가 많아 주변 차량 간격이 좁을 수 있습니다. 신규 아파트 단지는 지하주차장 구조라 층수와 차단기 등록 여부를 알려주셔야 합니다.',
      route:
        '대구와 연결되는 도로가 많아 상담 때 출발 지점과 주차 위치를 확인해 방문 방법을 안내합니다. 방문 가능 여부와 시간은 접수 후 알려드립니다.',
      checks: [
        '골목 주차라면 보닛을 열 수 있는 간격이 있는지',
        '아파트 지하주차장이면 층수와 차단기 등록 여부',
        '원룸 건물 이름이나 가까운 대학 정문',
      ],
      faqs: [
        {
          q: '원룸 앞 골목에서도 교체할 수 있나요?',
          a: '작업 공간이 확보되면 가능합니다. 차량 간격이 좁다면 사진으로 상황을 알려주세요.',
        },
        {
          q: '대학가에서 주차 단속이 걱정됩니다.',
          a: '작업 시간은 차량과 상황에 따라 달라집니다. 단속 구간이라면 접수 때 미리 알려주세요.',
        },
        {
          q: '대구와 경산 경계 지역도 같은 방식인가요?',
          a: '차량이 있는 정확한 위치를 기준으로 방문 방법을 안내합니다.',
        },
      ],
    },
  },
  {
    slug: 'seoul',
    name: '서울',
    hold: true,
    areas: [
      '강남구',
      '서초구',
      '송파구',
      '강동구',
      '마포구',
      '영등포구',
      '강서구',
      '노원구',
    ],
    note: '아파트 지하주차장에서는 층수와 진입 높이를 함께 알려주세요.',
  },
  {
    slug: 'gyeonggi',
    name: '경기',
    hold: true,
    areas: [
      '수원시',
      '성남시',
      '용인시',
      '화성시',
      '고양시',
      '부천시',
      '안양시',
      '김포시',
    ],
    note: '시·구와 주차 위치를 알려주시면 이동 거리와 작업 조건을 확인하기 쉽습니다.',
  },
  {
    slug: 'incheon',
    name: '인천',
    hold: true,
    areas: [
      '연수구',
      '남동구',
      '부평구',
      '서구',
      '계양구',
      '미추홀구',
      '중구',
      '동구',
    ],
    note: '섬 지역이나 출입 제한 구역은 이동 경로와 출입 가능 여부를 먼저 확인하세요.',
  },
];
export type PostCategorySlug = 'emergency' | 'vehicles' | 'cost' | 'blog';
export const postCategories: {
  slug: PostCategorySlug;
  name: string;
  description: string;
}[] = [
  {
    slug: 'emergency',
    name: '방전·응급조치',
    description: '시동이 안 걸릴 때 안전하게 확인할 순서',
  },
  {
    slug: 'vehicles',
    name: '차량별 배터리',
    description: '차종과 연식에 맞춘 규격·교체 정보',
  },
  {
    slug: 'cost',
    name: '교체비용·관리',
    description: '견적 항목과 배터리 수명 관리 기준',
  },
  {
    slug: 'blog',
    name: '블로그',
    description: '배터리 관리 팁부터 현장 이야기까지 유용한 정보',
  },
];
export type GuideSectionHighlight = {
  label: string;
  value: string;
};

export type GuideSection = {
  title: string;
  body: string;
  paragraphs?: string[];
  image?: string;
  imageCaption?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
  highlights?: GuideSectionHighlight[];
};

export type Guide = {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  keyword: string;
  vehicle?: string;
  region?: string;
  tag: string;
  sections: GuideSection[];
  status: 'sample' | 'draft' | 'published';
  image?: string;
  publishedAt?: string;
  updatedAt?: string;
  author?: string;
  reviewedBy?: string;
  sources?: { title: string; url: string }[];
  relatedLinks?: { title: string; url: string }[];
  postCategories?: PostCategorySlug[];
};

export function guideMatchesPostCategory(
  guide: Guide,
  category: PostCategorySlug,
) {
  if (guide.postCategories?.length)
    return guide.postCategories.includes(category);
  if (category === 'blog')
    return (
      guide.category === 'blog' ||
      /블로그|상식|팁|관리/.test(`${guide.keyword} ${guide.title}`)
    );
  if (category === 'vehicles')
    return Boolean(guide.vehicle) || guide.category === 'vehicles';
  if (category === 'cost')
    return (
      guide.category === 'service' ||
      /비용|가격|수명|교체/.test(`${guide.keyword} ${guide.title}`)
    );
  return /방전|시동|점프|긴급/.test(
    `${guide.keyword} ${guide.title} ${guide.tag}`,
  );
}
// 가이드 섹션 사진 필드 묶음 (2026-12-02 추가 가이드용)
const gimg = (src: string, w: number, h: number, alt: string, caption: string) => ({
  image: `/images/field/${src}.webp`,
  imageWidth: w,
  imageHeight: h,
  imageAlt: alt,
  imageCaption: caption,
});
const allGuides: Guide[] = [
  {
    slug: 'grandeur-battery-check',
    category: 'vehicles',
    vehicle: 'grandeur',
    tag: '현대 · 그랜저',
    keyword: '그랜저 출장 배터리 교체',
    title: '그랜저 출장 배터리 교체, 연식만 알려주면 될까요?',
    excerpt:
      '같은 그랜저라도 확인할 정보가 다릅니다. 상담 전에 준비하면 좋은 세 가지.',
    status: 'sample',
    sections: [
      {
        title: '연식과 엔진 종류를 함께 확인해요',
        body: '그랜저라는 차명만으로 교체 제품을 확정하지 않습니다. 연식, 엔진 종류, 하이브리드 여부를 함께 전달해 주세요.',
      },
      {
        title: '기존 배터리 정보를 준비해요',
        body: '안전하게 확인할 수 있다면 장착된 배터리 라벨 사진을 준비하세요. 제품명과 용량 정보는 상담 시 규격을 확인하는 데 도움이 됩니다. 정확한 호환성은 차량 매뉴얼과 제조사 기준으로 확인해야 합니다.',
      },
      {
        title: '견적에는 작업 조건도 포함해요',
        body: '주차 장소와 시동 가능 여부를 알려주고, 제품·출장·장착·추가 작업을 합한 총비용인지 확인하세요.',
      },
    ],
  },
  {
    slug: 'avante-starting-check',
    category: 'vehicles',
    vehicle: 'avante',
    tag: '현대 · 아반떼',
    keyword: '아반떼 시동 불량 배터리 출장 교체',
    title: '아반떼 시동이 안 걸릴 때, 교체 문의 전 확인할 것',
    excerpt: '시동 반응과 주차 위치를 정리하면 상담이 더 정확해집니다.',
    status: 'sample',
    sections: [
      {
        title: '시동을 걸 때 반응을 기록해요',
        body: '계기판 점등, 소리, 마지막 운행 시점을 상담 시 설명해 주세요. 시동 불량만으로 배터리 교체가 필요하다고 확정할 수는 없습니다.',
      },
      {
        title: '차량의 세대와 연식을 알려주세요',
        body: '아반떼의 세대와 엔진, 기존 배터리 정보로 적용 제품을 확인합니다. 실제 장착 전 규격을 다시 확인해야 합니다.',
      },
      {
        title: '주차 장소를 구체적으로 전달해요',
        body: '지상인지 지하인지, 차량 보닛을 열 수 있는 공간이 있는지 알려주세요. 안전하지 않은 도로 위에서는 우선 안전을 확보하고 긴급출동 등 적절한 지원을 요청하세요.',
      },
    ],
  },
  {
    slug: 'sorento-battery-guide',
    category: 'vehicles',
    vehicle: 'sorento',
    tag: '기아 · 쏘렌토',
    keyword: '쏘렌토 출장 배터리 교체 확인',
    title: '쏘렌토 배터리 교체, 가솔린·디젤·하이브리드부터 구분하세요',
    excerpt:
      '차종명 다음으로 중요한 엔진과 배터리 정보. 문의 전에 한 번에 정리하세요.',
    status: 'sample',
    sections: [
      {
        title: '엔진과 차량 사양을 구분해요',
        body: '동일한 차명이라도 차량 사양에 따라 확인 항목이 달라집니다. 연식과 가솔린·디젤·하이브리드 여부를 함께 알려주세요.',
      },
      {
        title: '기존 제품과 호환 규격을 확인해요',
        body: '현재 배터리 라벨과 차량 매뉴얼을 바탕으로 상담하세요. 용량만 보고 임의로 제품을 선택하지 말고 제조사 규격을 확인해야 합니다.',
      },
      {
        title: '교체 범위와 비용을 먼저 확인해요',
        body: '해당 차량의 배터리 종류와 작업 가능 범위, 교체 후 확인 항목을 안내받고 진행 여부를 결정하세요.',
      },
    ],
  },
  {
    slug: 'sportage-battery-guide',
    category: 'vehicles',
    vehicle: 'sportage',
    tag: '기아 · 스포티지',
    keyword: '스포티지 출장 배터리 교체 준비',
    title: '스포티지 배터리 교체 상담, 라벨 사진이 도움이 되는 이유',
    excerpt: '연식과 사양을 전달하고 기존 배터리 정보를 함께 확인하세요.',
    status: 'sample',
    sections: [
      {
        title: '차명에 세대와 연식을 더해요',
        body: '스포티지는 여러 세대와 엔진 사양이 있습니다. 차량등록증이나 매뉴얼에서 연식과 엔진 정보를 확인해 주세요.',
      },
      {
        title: '라벨에서 제품 정보를 확인해요',
        body: '안전하게 접근할 수 있을 때 기존 배터리 라벨을 촬영하세요. 직접 단자를 분리하거나 제품을 꺼낼 필요는 없습니다.',
      },
      {
        title: '주차 위치를 알려주세요',
        body: '실내·야외 주차 여부와 작업 공간을 알려주면 출장 가능 조건을 확인하는 데 도움이 됩니다.',
      },
    ],
  },
  {
    slug: 'g80-battery-check',
    category: 'vehicles',
    vehicle: 'g80',
    tag: '제네시스 · G80',
    keyword: 'G80 출장 배터리 교체 비용 확인',
    title: 'G80 출장 배터리 교체, 제품 가격 외에 확인할 항목',
    excerpt: '장착과 교체 후 확인 작업까지 견적에 포함되어 있는지 살펴보세요.',
    status: 'sample',
    sections: [
      {
        title: '세대와 차량 사양을 전달해요',
        body: 'G80의 연식과 엔진, 현재 장착된 배터리 정보를 바탕으로 제품과 작업 범위를 확인합니다.',
      },
      {
        title: '작업 항목을 나눠 확인해요',
        body: '제품 가격 외에 출장비와 장착비, 차량별로 필요한 추가 작업이 있는지 문의하세요.',
      },
      {
        title: '교체 후 확인 항목을 물어보세요',
        body: '시동과 경고등을 확인하고, 차종과 연식에 따라 달라지는 점은 상담 때 알려 주세요. 모든 차량에 같은 작업이 적용되지는 않습니다.',
      },
    ],
  },
  {
    slug: 'bmw-5-battery-check',
    category: 'vehicles',
    vehicle: 'bmw-5',
    tag: '수입차 · BMW',
    keyword: 'BMW 5시리즈 출장 배터리 교체',
    title: 'BMW 5시리즈 배터리 교체, 규격과 종류부터 확인하세요',
    excerpt: '정확한 모델과 세대 정보로 제품 규격과 작업 범위를 상담하세요.',
    status: 'sample',
    sections: [
      {
        title: '정확한 모델과 세대를 알려주세요',
        body: '5시리즈 안에서도 연식, 엔진, 세대에 따라 확인 항목이 달라집니다. 모델명과 차량 사양을 먼저 준비해 주세요.',
      },
      {
        title: '배터리 규격과 종류를 확인해요',
        body: '제품 종류와 용량 변경 가능 여부는 해당 차량의 제조사 정비 기준에 따라 확인해야 합니다.',
      },
      {
        title: '출장 가능 범위를 먼저 문의하세요',
        body: '차량에 필요한 장비와 작업이 출장으로 가능한지 확인하고, 전체 견적과 보증 조건을 안내받으세요.',
      },
    ],
  },
  {
    slug: 'underground-parking',
    category: 'regions',
    region: 'seoul',
    tag: '지역 · 주차 환경',
    keyword: '서울 지하주차장 출장 배터리 교체',
    title: '서울 지하주차장 배터리 교체, 문의할 때 이 정보도 보내세요',
    excerpt: '지하 층수, 진입 높이, 주차 위치. 방문 전에 확인할 작은 차이.',
    status: 'sample',
    sections: [
      {
        title: '주소와 주차 위치를 함께 준비해요',
        body: '상담 시 시·구와 지상·지하 여부를 먼저 알려주세요. 상세 주소는 실제 상담 채널에서 필요한 범위로 전달하세요.',
      },
      {
        title: '출입 조건을 확인해요',
        body: '주차장 진입 높이 제한, 방문 차량 등록 필요 여부, 작업 공간을 확인하세요. 현장 조건에 따라 출장 가능 여부가 달라질 수 있습니다.',
      },
      {
        title: '시간과 비용은 상담으로 확정해요',
        body: '지역만으로 도착 시간이나 출장비를 확정할 수 없습니다. 현재 위치와 작업 조건을 바탕으로 최종 안내를 받아주세요.',
      },
    ],
  },
  {
    slug: 'agm-efb-guide',
    category: 'battery-info',
    tag: '배터리 기초',
    keyword: 'AGM EFB 배터리 차이 교체',
    title: 'AGM·EFB·일반 배터리, 이름보다 먼저 볼 것은?',
    excerpt:
      '배터리 이름이 낯설어도 괜찮아요. 내 차량의 지정 규격부터 확인하면 됩니다.',
    status: 'sample',
    sections: [
      {
        title: '차량 지정 규격이 우선이에요',
        body: 'AGM·EFB 등 제품 종류만 보고 교체 제품을 선택하기보다 차량 매뉴얼과 기존 장착 규격을 먼저 확인하세요.',
      },
      {
        title: '용량 외의 조건도 확인해요',
        body: '크기, 단자 방향, 장착 방식 등도 적합해야 합니다. 제품의 숫자가 같다고 모든 차량에 호환되는 것은 아닙니다.',
      },
      {
        title: '상담할 때 사진을 활용해요',
        body: '차명, 연식, 엔진 정보와 함께 기존 배터리 라벨을 준비하면 확인에 도움이 됩니다. 실제 제품 선정은 제조사 자료와 현장 확인을 거쳐야 합니다.',
      },
    ],
    relatedLinks: [
      {
        title: 'AGM배터리가격, 일반 배터리로 바꾸면 더 드는 경우가 있습니다',
        url: '/guides/agm-battery-price-factors',
      },
    ],
  },
  {
    slug: 'discharge-or-replace',
    category: 'battery-info',
    tag: '증상 체크',
    keyword: '배터리 방전 교체 필요 확인',
    title: '한 번 방전됐는데, 바로 교체해야 할까요?',
    excerpt:
      '방전이라는 증상만으로 결정하기 전, 사용 이력과 점검 결과를 확인하세요.',
    status: 'sample',
    sections: [
      {
        title: '최근 사용 상황을 정리해요',
        body: '마지막 운행 시점과 블랙박스 사용 여부, 방전이 반복되었는지 등 최근 상황을 정리해 주세요.',
      },
      {
        title: '교체 여부는 점검 후 결정해요',
        body: '시동이 걸리지 않는 원인은 여러 가지일 수 있습니다. 배터리와 충전 계통 등의 점검 결과를 바탕으로 필요한 조치를 안내받으세요.',
      },
      {
        title: '반복되는 증상은 함께 전달해요',
        body: '충전이나 긴급출동을 받은 이력이 있다면 상담 시 알려주세요. 단순 교체 외에 추가 점검이 필요한지 확인하는 데 도움이 됩니다.',
      },
    ],
  },
  {
    slug: 'replacement-cost',
    category: 'service',
    tag: '비용 체크',
    keyword: '출장 배터리 교체 비용 포함 항목',
    title: '출장 배터리 교체 비용, 총액에서 확인할 4가지',
    excerpt: '제품·출장·장착·추가 작업. 숫자 하나보다 포함 범위가 중요합니다.',
    status: 'sample',
    sections: [
      {
        title: '제품과 장착비를 확인해요',
        body: '제품의 브랜드와 규격, 장착 작업이 견적에 포함되는지 확인하세요. 비용 예시만으로 최종 금액을 확정하지 않습니다.',
      },
      {
        title: '출장 조건을 확인해요',
        body: '지역, 시간대, 주차 환경에 따라 별도 조건이 있을 수 있습니다. 예약 전에 출장비 포함 여부를 확인하세요.',
      },
      {
        title: '추가 작업과 보증을 확인해요',
        body: '기존 배터리 처리, 보증 범위와 증빙 제공 여부를 안내받으세요. 최종 총액에 동의한 뒤 작업을 진행하는 순서가 좋습니다.',
      },
    ],
  },
  {
    slug: 'car-battery-discharge-first-response',
    category: 'battery-info',
    tag: '방전 · 응급 대처',
    keyword: '자동차배터리방전',
    title: '자동차 배터리 방전, 시동이 안 걸릴 때 먼저 확인할 6가지',
    excerpt:
      '계기판 반응부터 보험 긴급출동 확인까지, 주차장에서 안전하게 판단하는 순서를 정리했습니다.',
    status: 'published',
    publishedAt: '2026-09-14',
    updatedAt: '2026-09-14',
    author: '배터리콜 편집팀',
    reviewedBy: '배터리콜 안전 검수',
    postCategories: ['emergency'],
    sections: [
      {
        title: '우선 차가 서 있는 장소부터 안전한지 보세요',
        body: '시동이 안 걸리면 배터리부터 만지기보다 현재 위치가 안전한지 확인하는 것이 먼저입니다. 차가 도로 가장자리나 통행이 많은 곳에 있다면 비상등을 켜고, 차량 밖으로 나가는 것이 더 위험한 상황인지 살피세요. 고속도로나 터널처럼 2차 사고 위험이 큰 장소에서는 현장에서 직접 점프를 시도하지 말고 도로 관리기관이나 보험사 긴급출동의 안내를 받는 편이 안전합니다. 지하주차장이라면 층수, 기둥 번호, 진입 높이와 차단기 등록 여부를 메모해 두세요. 출동 요청 때 이 정보를 한 번에 전달하면 작업 차량이 헤매는 시간을 줄일 수 있습니다.',
      },
      {
        title: '계기판과 시동 소리로 증상을 짧게 기록하세요',
        body: '스마트키로 문은 열리는지, 실내등과 계기판이 평소보다 어두운지, 시동 버튼을 눌렀을 때 딸깍거리는 소리가 나는지 확인하세요. 전원이 거의 들어오지 않거나 계기판이 깜빡이면서 시동 모터가 돌지 않는다면 12V 배터리 전압 저하를 의심할 수 있습니다. 반대로 계기판은 선명하고 시동 모터가 힘차게 도는데 엔진이 걸리지 않는다면 연료나 점화 등 다른 원인일 수 있습니다. 이 구분만으로 고장을 확정할 수는 없지만, 출동 기사에게 “불이 안 들어온다”, “딸깍 소리만 난다”, “모터는 도는데 시동이 안 된다”처럼 전달하면 필요한 장비를 판단하는 데 도움이 됩니다.',
      },
      {
        title: '반복 시동은 멈추고 최근 사용 이력을 떠올리세요',
        body: '시동을 여러 번 계속 걸면 남아 있는 전력을 더 소모할 수 있습니다. 한두 차례 확인했는데 반응이 같다면 반복 조작을 멈추세요. 마지막 운행이 언제였는지, 며칠 동안 짧은 거리만 탔는지, 블랙박스 주차 녹화나 실내등을 오래 사용했는지, 최근에도 방전된 적이 있는지 정리해 두면 좋습니다. 장기간 주차나 전기장치 사용 뒤 처음 생긴 방전과 짧은 기간에 반복되는 방전은 대응이 다를 수 있습니다. 반복된다면 배터리만 교체하기 전에 충전 계통과 대기 전류를 함께 점검해야 원인을 놓치지 않습니다.',
      },
      {
        title: '점프 스타트는 내 차량 설명서와 전압부터 확인하세요',
        body: '승용차라도 차종과 구동 방식에 따라 점프 단자 위치와 절차가 다릅니다. 특히 하이브리드·전기차는 일반 내연기관 차량과 구조가 다를 수 있으므로 고전압 계통이나 주황색 케이블을 직접 만지지 마세요. 현대자동차 사용설명서는 차량에 맞는 전압을 사용하고, 케이블을 잘못 연결하면 화재나 폭발 위험이 있다고 안내합니다. 배터리가 얼었거나 손상·누액이 의심되거나 단자 위치를 확실히 모르면 직접 시도하지 않는 것이 맞습니다. 점프 스타터를 보유하고 있더라도 제품 설명서와 차량 사용설명서가 모두 허용하는 방식으로만 사용하고, 조금이라도 불확실하면 전문가를 부르세요.',
      },
      {
        title: '보험 긴급출동의 배터리 충전 항목을 먼저 확인하세요',
        body: '자동차보험에 긴급출동 특약이 있다면 앱이나 고객센터에서 배터리 충전 서비스를 요청할 수 있는지 확인하세요. 보험사별로 가입 특약, 연간 이용 횟수, 대상 차량과 추가 비용 조건이 다르므로 “무료”라고 단정해서는 안 됩니다. 삼성화재 안내처럼 시동용 배터리 충전은 일시적으로 운행할 수 있게 하는 조치이며, 교체나 추가 작업 비용은 별도일 수 있습니다. 접수할 때 차량 번호, 정확한 위치, 차종과 연식, 시동 반응, 지하주차장 여부를 알려주세요. 전기차의 구동용 고전압 배터리 방전은 일반 시동용 배터리 충전 서비스와 다르므로 가입한 보험사의 안내를 따르세요.',
      },
      {
        title: '시동이 걸려도 교체 여부는 점검 결과로 결정하세요',
        body: '점프 후 시동이 걸렸다는 사실만으로 배터리가 정상이라고 볼 수는 없습니다. 반대로 한 번 방전됐다고 바로 교체해야 하는 것도 아닙니다. 배터리 사용 기간, 방전 횟수, 충전 후 전압 유지 상태, 발전기 충전 상태와 차량별 규격을 함께 확인해야 합니다. 경고등이 계속 켜지거나 타는 냄새, 연기, 배터리 변형이나 누액이 보이면 운행을 중단하고 즉시 전문가의 안내를 받으세요. 교체 상담을 할 때는 차명만 말하지 말고 연식, 엔진 또는 하이브리드 여부, 기존 배터리 라벨 사진, 주차 환경을 전달하세요. 제품 가격뿐 아니라 출장비·장착비·폐배터리 처리와 보증을 포함한 총비용을 작업 전에 확인하는 것이 좋습니다.',
      },
    ],
    sources: [
      {
        title: '현대자동차 사용설명서 — 비상 시동',
        url: 'https://ownersmanual.hyundai.com/full_webhelp/us4/2026/ko_kr/id30acfcf3cbda.html',
      },
      {
        title: '삼성화재 — 고장출동서비스 배터리 충전 안내',
        url: 'https://m.samsungfire.com/v2/html/customer/07/F_070_040_004.html',
      },
    ],
    relatedLinks: [
      {
        title: '한 번 방전됐는데, 바로 교체해야 할까요?',
        url: '/guides/discharge-or-replace',
      },
      {
        title: '출장 배터리 교체 비용, 총액에서 확인할 4가지',
        url: '/guides/replacement-cost',
      },
      { title: '배터리 정보 전체 보기', url: '/battery-info' },
      {
        title: '배터리터미널, 하얀 가루가 꼈는데 배터리를 갈아야 할까?',
        url: '/guides/battery-terminal-corrosion-check',
      },
    ],
  },
  {
    slug: 'battery-terminal-corrosion-check',
    category: 'battery-info',
    tag: '배터리 정보 · 단자',
    keyword: '배터리터미널',
    title: '배터리터미널, 하얀 가루가 꼈는데 배터리를 갈아야 할까?',
    excerpt:
      '단자 부식과 헐거움은 그 자체로 교체 사유가 아닙니다. 접촉 문제인지 배터리 문제인지 나누는 기준과, 단자를 다룰 때의 위험을 정리했습니다.',
    status: 'published',
    publishedAt: '2026-09-15',
    updatedAt: '2026-09-15',
    author: '배터리콜 출장 정비팀',
    reviewedBy: '배터리콜 안전 검수',
    postCategories: ['emergency', 'cost'],
    sections: [
      {
        title: '결론부터 — 가루가 꼈다고 곧바로 교체는 아닙니다',
        body: '배터리 단자에 하얗거나 푸른 가루가 붙어 있고 시동이 잘 안 걸린다면, 그 가루 자체가 교체 사유는 아닙니다. 접촉이 나빠져서 생긴 증상이라면 단자를 정리하고 제대로 조이는 것만으로 시동이 돌아오는 경우가 있고, 반대로 배터리가 이미 수명을 다한 상태라면 아무리 깨끗이 닦아도 며칠 안에 같은 일이 반복됩니다. 그래서 순서는 하나입니다. 지금 증상이 접촉 문제인지 배터리 문제인지부터 나누고, 그다음에 교체를 이야기합니다. 아래 두 번째 항목의 구분만 해두고 전화하면 기사가 충전기만 들고 갈지 배터리를 싣고 갈지 판단할 수 있습니다.',
      },
      {
        title: '단자 문제인지 배터리 문제인지 나누는 법',
        body: '접촉 불량 쪽은 증상이 들쭉날쭉합니다. 어제는 멀쩡히 걸렸는데 오늘 아침만 아무 반응이 없거나, 실내등은 밝은데 시동만 안 되거나, 차를 흔들거나 문을 세게 닫은 뒤 갑자기 걸리는 식입니다. 반면 배터리 수명이나 대기전류 쪽은 증상이 서서히, 그리고 일정하게 나빠집니다. 며칠에 걸쳐 시동 걸리는 소리가 점점 느려지고, 기온이 떨어진 아침마다 반복되며, 최근에 이미 한 번 이상 방전된 적이 있습니다. 둘 중 어느 쪽인지 애매하면 교체부터 결정하지 말고 전압과 충전 상태를 재보는 편이 돈이 덜 듭니다. 전화로 “어제는 됐는데 오늘만 안 된다”와 “며칠째 점점 느려진다”는 서로 다른 정보이고, 기사는 이 한마디로 준비물을 바꿉니다.',
      },
      {
        title: '하얀 가루와 푸른 가루의 정체',
        body: '단자 주변의 가루는 배터리에서 나온 산성 증기와 금속이 만나 생긴 부식물입니다. 색은 단자와 케이블 재질에 따라 희거나 푸르게 나타납니다. 보기 싫은 것으로 끝나지 않고, 부식층이 두꺼워지면 전기가 지나가는 면적이 줄어 시동에 필요한 전류가 제대로 흐르지 못합니다. 맨손으로 만지거나 입으로 불어 털어내지 마세요. 현대자동차 사용설명서도 배터리 전해액에 부식성이 강한 묽은 황산이 들어 있어 몸에 닿으면 즉시 물로 씻어내야 한다고 안내합니다. 옷에 닿으면 시간이 지난 뒤 구멍이 납니다. 가루가 유난히 많이 쌓여 있다면 단순한 노후가 아니라 과충전이나 케이스 누액의 신호일 수 있으니, 닦아내기 전에 그 상태 그대로 사진을 한 장 찍어두세요.',
      },
      {
        title: '단자 규격이 달라서 새 배터리가 안 맞는 경우',
        body: '배터리를 바꿨는데 케이블 단자가 헐겁거나 아예 들어가지 않는 일이 생깁니다. 단자 기둥의 굵기와 형태가 규격 계열마다 다르기 때문입니다. 흔히 유럽형과 일본형으로 나누는데, 같은 12V 배터리라도 지름이 달라 그대로는 체결되지 않습니다. 여기에 (+)와 (−)가 각각 어느 쪽에 붙어 있는지, 즉 단자 방향까지 맞아야 케이블 길이가 닿습니다. 제품 코드 끝의 L이나 R 같은 글자가 방향 표기이긴 하지만 규격 계열과 판매처에 따라 설명이 엇갈리는 경우가 있어, 글자만 보고 주문하면 반대 제품을 받을 수 있습니다. 가장 확실한 방법은 기존 배터리 라벨을 찍고, 단자가 보이도록 위에서 한 장 더 찍어 그대로 보내는 것입니다. 사진 두 장이 문장 열 줄보다 정확합니다.',
      },
      {
        title: '단자를 푸는 순서와, 그 전에 알아야 할 위험',
        body: '정비에서 단자를 분리할 때는 (−)를 먼저 풀고 (+)를 나중에, 조립할 때는 그 반대 순서로 합니다. 이 순서를 지키는 이유는 감전이 아니라 단락 때문입니다. (+)를 먼저 풀다가 공구가 차체에 닿으면 그 순간 큰 전류가 흘러 불꽃이 튀고 공구가 달궈집니다. 현대자동차 사용설명서도 점프 케이블의 양극과 음극이 서로 닿으면 불꽃이 튈 수 있다고 경고하고, 방전된 배터리의 음극 단자에 직접 연결하지 말고 배터리에서 떨어진 차체의 견고한 금속에 접지하라고 안내합니다. 배터리 주변에는 가연성 가스가 모여 있을 수 있어 불꽃 자체가 위험 요인입니다. 12V라 감전 위험은 낮지만 단락과 화재 위험은 실재합니다. 환기가 나쁜 지하주차장에서 혼자, 어두운 곳에서, 처음 해보는 상태로 손대는 것은 권하지 않습니다. 조금이라도 확신이 서지 않으면 그대로 두고 사람을 부르세요.',
      },
      {
        title: '단자를 분리하면 같이 사라지는 것들',
        body: '전원이 끊기면 차가 기억하고 있던 값이 초기화될 수 있습니다. 시계와 라디오 주파수, 내비게이션 설정처럼 눈에 바로 보이는 것도 있고, 자동변속기 학습값이나 파워윈도 오토 기능, 오토스탑 관련 학습처럼 교체 후 한동안 어색하게 느껴지는 것도 있습니다. 차종에 따라서는 오디오 잠금 코드를 다시 입력해야 할 수 있으니 교체 전에 설정값을 메모해 두면 편합니다. 작업이 끝난 뒤에 항목이 추가되는 견적이라면 미리 확인하세요.',
      },
      {
        title: '청소했는데 또 끼거나 며칠 만에 또 방전된다면',
        body: '단자를 정리하고 조였는데 얼마 지나지 않아 같은 자리에 다시 부식이 생기거나 또 방전된다면, 원인이 단자가 아니었을 가능성이 큽니다. 발전기 충전 전압이 맞지 않아 과충전되고 있거나, 배터리 케이스에서 액이 새고 있거나, 시동을 끈 뒤에도 전기가 계속 빠져나가는 대기전류 문제일 수 있습니다. 블랙박스 상시 전원 설정, 며칠씩 세워두는 주차 패턴, 짧은 거리만 반복하는 운행도 흔한 원인입니다. 이때는 배터리를 한 번 더 사는 것이 아니라 충전 계통과 대기전류를 함께 점검해야 합니다. 같은 증상으로 두 번째 부르셨다면 그건 교체가 아니라 진단이 필요한 상황입니다.',
      },
      {
        title: '이 상태면 손대지 말고 부르세요',
        body: '배터리 몸통이 부풀었거나 액이 새어 나온 자국이 있는 경우, 단자 주변이 뜨겁거나 타는 냄새와 연기가 나는 경우, 한파에 배터리가 얼었을 가능성이 있는 경우에는 단자 정리도 점프도 시도하지 마세요. 하이브리드나 전기차의 주황색 케이블과 고전압 부품은 어떤 경우에도 직접 만지지 않습니다. 구동용 고전압 배터리 문제는 일반 시동용 배터리 충전 서비스와 대응 자체가 다르니 가입한 보험사와 제조사 안내를 따르세요. 자동차보험 긴급출동 특약이 있다면 배터리 충전을 접수할 수 있는 경우가 많지만, 삼성화재 안내처럼 충전은 일시적으로 운행할 수 있게 해주는 조치이고 배터리 교체 비용은 고객 부담인 경우가 있으니 무료라고 단정하지 마세요. 차가 도로 가장자리나 통행이 많은 곳에 서 있다면 보닛을 여는 것보다 안전한 장소로 대피하는 순서가 먼저입니다.',
      },
    ],
    sources: [
      {
        title: '현대자동차 사용설명서 — 비상 시동',
        url: 'https://ownersmanual.hyundai.com/full_webhelp/us4/2026/ko_kr/id30acfcf3cbda.html',
      },
      {
        title: '삼성화재 — 고장출동서비스 배터리 충전 안내',
        url: 'https://m.samsungfire.com/v2/html/customer/07/F_070_040_004.html',
      },
    ],
    relatedLinks: [
      {
        title: '자동차 배터리 방전, 시동이 안 걸릴 때 먼저 확인할 6가지',
        url: '/guides/car-battery-discharge-first-response',
      },
      {
        title: '자동차 배터리 수명 다했을 때 나타나는 전조증상 4가지',
        url: '/guides/battery-replacement-lifespan-signs',
      },
      {
        title: 'K5배터리, 시동 안 걸릴 때 라벨에서 규격 확인하는 순서',
        url: '/guides/k5-battery-spec-check',
      },
      {
        title: '한 번 방전됐는데, 바로 교체해야 할까요?',
        url: '/guides/discharge-or-replace',
      },
    ],
  },
  {
    slug: 'avante-battery-replacement-cost',
    category: 'service',
    vehicle: 'avante',
    tag: '현대 · 아반떼 · 비용',
    keyword: '아반떼배터리교체비용',
    title: '아반떼배터리교체비용, 지금 시동 안 걸릴 때 5분 안에 할 조치',
    excerpt:
      '계기판 반응 확인부터 보험 긴급출동, 라벨 규격 읽는 법까지. 아반떼 배터리 교체비용을 항목별로 나눠 판단하는 순서를 정리했습니다.',
    status: 'published',
    publishedAt: '2026-09-14',
    updatedAt: '2026-09-14',
    author: '배터리콜 출장 정비팀',
    reviewedBy: '배터리콜 안전 검수',
    postCategories: ['vehicles', 'cost'],
    sections: [
      {
        title: '지금 5분 안에 할 일 — 순서만 지키면 됩니다',
        body: '주차장에서 시동이 안 걸리는 상황이라면 교체비용을 검색하기 전에 할 일이 셋 있습니다. 첫째, 스마트키로 문이 열리는지와 계기판에 불이 들어오는지 5초만 확인하세요. 둘째, 가입한 자동차보험 앱을 열어 긴급출동 특약으로 배터리 충전을 접수할 수 있는지 보세요. 셋째, 기다리는 동안 차량등록증에서 아반떼 세대와 연식, 오토스탑(ISG) 장착 여부를 메모해 두세요. 이 세 가지만 해두면 뒤에 이어질 통화가 절반으로 줄어듭니다. 시동 버튼을 열 번 더 누르는 것보다 훨씬 빠르고, 지금 상황이 정말 배터리 문제인지도 이 단계에서 상당 부분 갈립니다.',
      },
      {
        title: '계기판 반응으로 방전인지 아닌지부터 나눕니다',
        body: '전원이 아예 안 들어오거나 실내등이 평소보다 어둡고 시동 버튼을 눌렀을 때 딸깍 소리만 반복된다면 12V 배터리 전압이 떨어진 쪽을 먼저 의심합니다. 반대로 계기판이 선명하고 시동 모터는 힘차게 도는데 엔진만 안 걸린다면 배터리보다 연료나 점화 계통일 수 있습니다. 이 구분만으로 고장을 확정할 수는 없지만, 전화로 “불이 아예 안 들어와요”, “딸깍 소리만 나요”, “모터는 도는데 안 걸려요” 중 하나로 말해주면 기사가 충전기만 들고 갈지 배터리를 싣고 갈지 판단합니다. 여기서 어긋나면 왕복이 한 번 더 생기고 그 시간은 그대로 기다림이 됩니다. 시동은 두세 번까지만 시도하고 멈추세요. 남은 전기를 더 쓰면 충전으로 될 일도 교체로 넘어갑니다.',
      },
      {
        title: '교체를 부르기 전에 보험 긴급출동부터 확인하세요',
        body: '자동차보험에 긴급출동 특약이 들어 있다면 배터리 충전 서비스를 요청할 수 있는 경우가 많습니다. 다만 무료라고 단정하지 마세요. 가입한 특약 종류, 연간 이용 횟수, 대상 차량과 추가 비용 조건이 보험사마다 다릅니다. 삼성화재 안내처럼 긴급출동의 배터리 충전은 일시적으로 운행할 수 있게 해주는 조치이고, 배터리를 새로 넣는 교체와 그 비용은 별개입니다. 충전으로 시동이 걸려도 배터리 수명이 끝났다면 며칠 안에 같은 일이 반복됩니다. 접수할 때는 차량번호와 지하 몇 층인지, 기둥 번호나 출입구 이름, 차단기 방문등록이 필요한지를 함께 알려주세요. 위치 설명이 부정확해서 기사가 헤매는 시간이 실제로 가장 깁니다.',
      },
      {
        title: '아반떼 배터리 규격은 라벨 세 줄이면 정해집니다',
        body: '견적을 물을 때 “아반떼요”라고만 하면 답이 안 나옵니다. 같은 이름으로 MD, AD, CN7 세대가 있고 가솔린·LPI·하이브리드가 섞여 있어서 지정 배터리가 갈립니다. 보닛을 열 수 있는 상황이라면 단자는 건드리지 말고 라벨만 사진으로 찍으세요. 필요한 건 세 줄입니다. 제품 규격 표기, 용량(Ah), 그리고 단자가 어느 쪽에 붙어 있는지. 오토스탑(ISG)이 달린 차는 일반 납산 대신 AGM이나 EFB가 지정돼 있을 수 있고, 지정과 다른 제품으로 바꾸면 시동 정지 기능이 제대로 동작하지 않거나 수명이 빨리 끝납니다. 최종 호환은 차량 사용설명서와 제조사 기준으로 확인해야 하니, 라벨 사진과 차량등록증 사진을 그대로 보내는 편이 가장 정확합니다.',
      },
      {
        title: '교체비용은 숫자 하나가 아니라 네 항목입니다',
        body: '아반떼 배터리 교체비용을 물으면 보통 금액 하나가 돌아오는데, 실제로는 제품가, 출장비, 장착 공임, 폐배터리 처리가 합쳐진 값입니다. 어느 항목이 빠졌는지 모르면 견적끼리 비교가 되지 않습니다. 그러니 총액을 묻기보다 “이 네 개가 다 들어간 금액인가요”라고 물어보세요. 금액이 움직이는 이유도 정해져 있습니다. AGM·EFB 지정 차량인지, 지하 몇 층이고 보닛을 열 공간이 나오는지, 심야나 새벽인지, 배터리를 싣고 가야 하는지 충전만 하면 되는지에 따라 달라집니다. 저는 현장에서 총액을 먼저 말씀드리고 동의를 받은 뒤에 공구를 꺼냅니다. 작업이 끝난 다음에 항목이 추가되는 견적이라면 그 자리에서 멈추는 것이 맞습니다.',
      },
      {
        title: '온라인 제품가와 출장 총액을 비교할 때 빠지는 것',
        body: '인터넷에서 본 배터리 가격과 출장 교체 총액을 나란히 놓고 비싸다고 느끼기 쉽습니다. 서로 다른 것을 비교하고 있어서 그렇습니다. 온라인 가격에는 지금 못 움직이는 차까지 사람이 가는 비용, 장착, 폐배터리 회수, 교체 후 시동과 경고등 확인이 들어 있지 않습니다. 반대로 차가 아직 굴러가고 정비소까지 갈 수 있다면 제품을 사서 입고 교체하는 쪽이 쌀 수 있습니다. 판단 기준은 단순합니다. 지금 차가 움직이느냐입니다. 움직이지 않는 차는 어차피 누군가 현장에 와야 하고 그 비용은 어느 방식으로도 사라지지 않습니다. 배터리는 무겁고 단자 순서를 틀리면 단락이나 스파크가 생길 수 있는 부품이라, 지하주차장에서 혼자 교체를 시도하는 것은 권하지 않습니다.',
      },
      {
        title: '이 상태라면 손대지 말고 사람을 부르세요',
        body: '배터리 몸통이 부풀어 있거나 액이 새어 나온 자국이 있는 경우, 타는 냄새나 연기가 나는 경우, 한파에 배터리가 얼었을 가능성이 있는 경우에는 점프도 시도하지 마세요. 현대자동차 사용설명서도 차량에 맞는 전압을 사용해야 하며 케이블을 잘못 연결하면 화재나 폭발 위험이 있다고 안내합니다. 하이브리드나 전기차라면 주황색 케이블과 고전압 계통은 어떤 경우에도 직접 만지지 않습니다. 구동용 고전압 배터리가 방전된 상황은 일반 시동용 배터리 충전 서비스와 대응 자체가 다르니 가입한 보험사와 제조사 안내를 따르세요. 차가 고속도로나 터널, 통행이 많은 도로 가장자리에 서 있다면 현장에서 보닛을 여는 것보다 안전한 곳으로 대피한 뒤 도로 관리기관과 긴급출동을 부르는 순서가 먼저입니다.',
      },
      {
        title: '교체하고 얼마 안 돼 또 방전된다면',
        body: '새 배터리를 넣었는데 몇 주 만에 같은 증상이 오면 배터리가 원인이 아니었을 가능성을 봐야 합니다. 발전기 충전 전압이 낮거나, 시동을 끈 뒤에도 전기가 계속 빠져나가는 대기전류 문제, 블랙박스 상시 전원 설정, 며칠씩 세워두는 주행 패턴이 실제 원인인 경우가 있습니다. 이때는 배터리를 한 번 더 바꾸는 것이 아니라 충전 계통과 대기전류를 함께 점검해야 합니다. 상담할 때 최근 몇 번 방전됐는지, 마지막 운행이 언제였는지, 하루 주행 거리가 짧은 편인지 알려주시면 점검 범위를 좁힐 수 있습니다. 같은 증상으로 두 번째 부르셨다면 그건 교체가 아니라 진단이 필요한 상황입니다.',
      },
    ],
    sources: [
      {
        title: '현대자동차 사용설명서 — 비상 시동',
        url: 'https://ownersmanual.hyundai.com/full_webhelp/us4/2026/ko_kr/id30acfcf3cbda.html',
      },
      {
        title: '삼성화재 — 고장출동서비스 배터리 충전 안내',
        url: 'https://m.samsungfire.com/v2/html/customer/07/F_070_040_004.html',
      },
    ],
    relatedLinks: [
      {
        title: '아반떼 시동이 안 걸릴 때, 교체 문의 전 확인할 것',
        url: '/guides/avante-starting-check',
      },
      {
        title: '자동차 배터리 방전, 시동이 안 걸릴 때 먼저 확인할 6가지',
        url: '/guides/car-battery-discharge-first-response',
      },
      {
        title: '출장 배터리 교체 비용, 총액에서 확인할 4가지',
        url: '/guides/replacement-cost',
      },
      {
        title: '한 번 방전됐는데, 바로 교체해야 할까요?',
        url: '/guides/discharge-or-replace',
      },
      {
        title: 'K5배터리, 시동 안 걸릴 때 라벨에서 규격 확인하는 순서',
        url: '/guides/k5-battery-spec-check',
      },
    ],
  },
  {
    slug: 'k5-battery-spec-check',
    category: 'vehicles',
    vehicle: 'k5',
    tag: '기아 · K5 · 규격',
    keyword: 'K5배터리',
    title: 'K5배터리, 시동 안 걸릴 때 라벨에서 규격 확인하는 순서',
    excerpt:
      '세대와 엔진, 오토스탑 유무에 따라 지정 배터리가 갈립니다. 지금 할 조치부터 라벨에서 규격을 읽는 법까지 순서대로 정리했습니다.',
    status: 'published',
    publishedAt: '2026-09-15',
    updatedAt: '2026-09-15',
    author: '배터리콜 출장 정비팀',
    reviewedBy: '배터리콜 안전 검수',
    postCategories: ['vehicles', 'emergency'],
    sections: [
      {
        title: '지금 시동이 안 걸린다면, 이 세 가지부터',
        body: 'K5 배터리 규격을 찾아보기 전에 3분이면 끝나는 일이 셋 있습니다. 첫째, 스마트키로 문이 열리는지와 계기판에 불이 들어오는지 확인하세요. 둘째, 가입한 자동차보험 앱을 열어 긴급출동 특약으로 배터리 충전을 접수할 수 있는지 보세요. 셋째, 기다리는 동안 차량등록증에서 최초등록일과 형식을 확인하고, 계기판 주변에 오토스탑(ISG) 버튼이 있는지, 하이브리드인지 메모해 두세요. 이 셋만 해두면 이어질 통화가 절반으로 줄어듭니다. 시동 버튼을 열 번 더 누르는 것보다 훨씬 빠르고, 남은 전기를 아껴야 충전으로 끝날 일이 교체로 넘어가지 않습니다.',
      },
      {
        title: '같은 K5라도 지정 배터리가 갈리는 지점',
        body: 'K5는 이름이 하나지만 2010년 이후 1세대 TF, 2세대 JF, 3세대 DL3로 이어졌고 그 안에 가솔린 2.0과 1.6 터보, LPI, 하이브리드가 섞여 있습니다. 세대와 엔진, 그리고 오토스탑(ISG) 장착 여부에 따라 차량이 지정한 배터리의 용량과 규격, 타입이 달라집니다. 그래서 “K5요”라고만 말하면 정확한 답이 나오지 않습니다. 인터넷에서 본 “K5는 몇 규격”이라는 한 줄을 그대로 믿고 주문하면 크기가 맞지 않아 트레이에 고정되지 않거나, 단자 방향이 반대라 케이블이 닿지 않는 일이 생깁니다. 규격은 차명이 아니라 그 차에 실제로 들어 있는 배터리와 사용설명서가 정합니다.',
      },
      {
        title: '라벨 네 줄이면 규격이 정해집니다',
        body: '보닛을 열 수 있는 상황이라면 단자나 고정 브래킷은 건드리지 말고 배터리 윗면 라벨만 사진으로 찍으세요. 필요한 건 네 가지입니다. 규격 표기(제품 코드), 용량인 Ah 수치, 시동 성능을 나타내는 CCA 수치, 그리고 (+)와 (−) 단자가 각각 어느 쪽에 붙어 있는지입니다. 코드 끝에 붙는 L이나 R 같은 글자는 단자 방향을 뜻하는데, 같은 글자라도 DIN과 JIS처럼 규격 계열이 다르거나 판매처 안내가 다르면 설명이 엇갈리는 경우가 있습니다. 그러니 방향을 말로 옮기려 애쓰지 말고, 라벨 사진과 단자가 보이도록 위에서 찍은 사진을 함께 보내세요. 기존에 들어 있던 것과 같은 표기로 맞추는 것이 가장 확실합니다.',
      },
      {
        title: '보닛을 못 열거나 라벨이 지워졌을 때',
        body: '지하주차장이 어둡거나 라벨이 오래돼 읽히지 않는 경우도 많습니다. 그럴 때는 차량등록증을 펴세요. 최초등록일로 연식을, 차명과 형식으로 세대를 좁힐 수 있고, 차대번호가 있으면 사양 확인이 더 정확해집니다. 차량 사용설명서 뒤쪽 제원표에도 지정 배터리 정보가 실려 있습니다. 그래도 확실하지 않으면 기아 고객센터나 서비스 거점에 차대번호로 문의하는 방법이 있습니다. 정리하면 라벨 사진, 사용설명서 제원표, 차대번호 조회 순서입니다. 이 중 하나만 확보돼도 규격 때문에 헛걸음할 일은 거의 없습니다.',
      },
      {
        title: '오토스탑(ISG)이 달려 있다면 일반 배터리로 바꾸지 마세요',
        body: '신호 대기에서 엔진이 잠깐 꺼졌다 켜지는 기능이 있는 차는 시동을 거는 횟수 자체가 많습니다. 이런 차에는 AGM이나 EFB 같은 타입이 지정돼 있는 경우가 있고, 값이 싸다는 이유로 일반 납산 배터리로 바꾸면 오토스탑이 동작하지 않거나 배터리 수명이 예상보다 빨리 끝날 수 있습니다. 반대로 지정이 일반형인 차에 굳이 AGM을 넣을 이유도 없습니다. 판단 기준은 취향이 아니라 차량 지정 규격입니다. 기존 라벨에 AGM 또는 EFB 표기가 있는지부터 보고, 없으면 사용설명서 제원표를 확인하세요. 차종과 연식에 따라 지정 규격이 다르니 상담할 때 연식과 엔진을 함께 알려 주세요.',
      },
      {
        title: 'K5 하이브리드는 배터리가 두 개입니다',
        body: '하이브리드는 주행을 담당하는 고전압 배터리와 시동·전장을 담당하는 12V 보조배터리가 따로 있습니다. 지금 시동이 안 걸리는 증상은 대개 12V 쪽 문제지만, 어느 쪽이든 주황색 케이블과 고전압 부품은 절대 직접 만지지 마세요. 감전 위험이 있고 일반 공구로 다룰 수 있는 계통이 아닙니다. 12V 보조배터리는 차종과 연식에 따라 엔진룸이 아닌 다른 위치에 있을 수 있으니, 찾지 못했다고 실내 트림을 무리해서 뜯지 마세요. 일부 하이브리드에는 12V 보조배터리를 임시로 되살리는 기능이 마련돼 있기도 하니 차량 사용설명서에 해당 항목이 있는지 먼저 확인하는 편이 빠릅니다. 확실하지 않으면 접수할 때 하이브리드라는 사실을 먼저 알리세요. 대응 장비가 달라집니다.',
      },
      {
        title: '가격을 물을 때는 금액 하나가 아니라 항목으로',
        body: 'K5 배터리 교체 금액을 물으면 숫자 하나가 돌아오기 쉬운데, 실제로는 제품가, 출장비, 장착 공임, 폐배터리 처리가 합쳐진 값입니다. 어느 항목이 빠졌는지 모르면 견적끼리 비교가 되지 않으니 “이 네 개가 다 포함된 금액인가요”라고 물어보세요. 금액이 움직이는 이유도 정해져 있습니다. AGM·EFB 지정인지, 용량이 얼마인지, 지하 몇 층이고 보닛을 열 공간이 나오는지, 심야인지, 충전으로 끝날 상황인지 배터리를 싣고 가야 하는지에 따라 달라집니다. 제품 가격은 브랜드와 유통 경로, 시기에 따라서도 바뀌므로 이 글에서는 금액을 못 박지 않습니다. 작업 전에 총액을 확인하고, 끝난 뒤에 항목이 붙는 견적이라면 그 자리에서 멈추는 것이 맞습니다.',
      },
      {
        title: '이 상태라면 손대지 말고 사람을 부르세요',
        body: '배터리 몸통이 부풀어 있거나 액이 새어 나온 자국이 있는 경우, 타는 냄새나 연기가 나는 경우, 한파에 배터리가 얼었을 가능성이 있는 경우에는 점프도 시도하지 마세요. 현대자동차 사용설명서는 반드시 12V 배터리를 사용해야 하며 전압이 다른 배터리를 쓰면 파열되거나 폭발할 수 있다고 안내하고, 점프 케이블의 양극과 음극이 서로 닿으면 불꽃이 튈 수 있다고 경고합니다. 또 방전된 배터리의 음극 단자에 직접 연결하지 말고 배터리에서 떨어진 차체의 견고한 금속에 접지하라고 안내합니다. 전해액에는 묽은 황산이 들어 있어 피부나 눈에 닿으면 즉시 물로 씻어내야 합니다. 차가 고속도로나 터널, 통행이 많은 도로 가장자리에 서 있다면 보닛을 여는 것보다 안전한 곳으로 대피한 뒤 도로 관리기관과 긴급출동을 부르는 순서가 먼저입니다.',
      },
    ],
    sources: [
      {
        title: '현대자동차 사용설명서 — 비상 시동',
        url: 'https://ownersmanual.hyundai.com/full_webhelp/us4/2026/ko_kr/id30acfcf3cbda.html',
      },
      {
        title: '삼성화재 — 고장출동서비스 배터리 충전 안내',
        url: 'https://m.samsungfire.com/v2/html/customer/07/F_070_040_004.html',
      },
      {
        title: '기아 고객센터 — 차량 구매·소유 정보 문의',
        url: 'https://www.kia.com/kr/customer-service/center/faq',
      },
    ],
    relatedLinks: [
      {
        title: 'AGM·EFB·일반 배터리, 이름보다 먼저 볼 것은?',
        url: '/guides/agm-efb-guide',
      },
      {
        title: '자동차 배터리 방전, 시동이 안 걸릴 때 먼저 확인할 6가지',
        url: '/guides/car-battery-discharge-first-response',
      },
      {
        title: '출장 배터리 교체 비용, 총액에서 확인할 4가지',
        url: '/guides/replacement-cost',
      },
      {
        title: '한 번 방전됐는데, 바로 교체해야 할까요?',
        url: '/guides/discharge-or-replace',
      },
    ],
  },
  {
    slug: 'winter-battery-care-tips',
    category: 'blog',
    tag: '블로그 · 배터리 관리',
    keyword: '겨울철자동차배터리관리',
    title: '겨울철 자동차 배터리 방전 예방과 관리 팁 5가지',
    excerpt:
      '기온이 영하로 떨어지면 배터리 성능은 급격히 감소합니다. 겨울철 방전 없이 안전하게 시동을 거는 핵심 관리법을 정리했습니다.',
    status: 'published',
    publishedAt: '2026-09-15',
    updatedAt: '2026-09-15',
    author: '배터리콜 에디터',
    reviewedBy: '배터리콜 기술팀',
    postCategories: ['blog'],
    sections: [
      {
        title: '추운 날씨에 배터리가 쉽게 방전되는 이유',
        body: '기온이 영하로 내려가면 배터리 내부 전해액의 유동성이 떨어지고 화학 반응 속도가 둔화됩니다. 0도에서는 상온 대비 약 70~80%, 영하 10도 이하에서는 50% 수준까지 출력이 저하될 수 있습니다. 반면 추운 날씨에 엔진 오일 점도가 높아져 시동 시 필요한 전류는 평소보다 2배 가까이 증가하기 때문에, 성능이 저하된 배터리는 첫 시동을 걸지 못하고 방전 증상을 일으킵니다.',
      },
      {
        title: '실내 또는 지하주차장 이용하기',
        body: '겨울철 야외 주차가 불가피한 경우 찬 바람을 직접 맞지 않는 벽 쪽이나 바람막이가 있는 곳에 주차하세요. 가급적 지하주차장이나 실내에 주차하면 외부 영하 기온과의 온도 차이로 배터리 전압 급강하를 효과적으로 방지할 수 있습니다.',
      },
      {
        title: '블랙박스 저전압 차단 설정 및 주차 모드 점검',
        body: '상시 녹화 블랙박스는 겨울철 배터리 방전의 대표적인 주원인입니다. 동절기에는 저전압 차단 기준을 평소보다 높은 12.2V~12.4V 수준으로 올려두거나, 주차 시간이 3일 이상 길어질 때는 주차 녹화를 꺼두는 것이 안전합니다.',
      },
      {
        title: '주 1~2회, 30분 이상 충분한 주행',
        body: '짧은 출퇴근 거리나 단거리 주행만 반복하면 시동 시 소모된 전력을 알터네이터(발전기)가 다 채우지 못해 점진적 방전이 발생합니다. 최소 주 1회 이상은 30분~1시간가량 정속 주행을 해 배터리가 완충될 수 있도록 시간을 확보해 주세요.',
      },
      {
        title: '배터리 단자 주변 청결 유지와 점검',
        body: '배터리 단자 주변에 백색 가루(황산납 산화물)나 먼지가 쌓여 있으면 접촉 불량이나 미세 누전이 발생할 수 있습니다. 마른 천이나 칫솔로 단자 주변을 깨끗이 닦아내고 결합 상태가 헐겁지 않은지 주기적으로 확인하세요.',
      },
    ],
    sources: [
      {
        title: '한국소비자원 동절기 차량 배터리 관리 가이드',
        url: 'https://www.kca.go.kr',
      },
    ],
  },
  {
    slug: 'battery-replacement-lifespan-signs',
    category: 'blog',
    tag: '블로그 · 교체 상식',
    keyword: '자동차배터리수명증상',
    title: '자동차 배터리 수명 다했을 때 나타나는 전조증상 4가지',
    excerpt:
      '완전 방전으로 길에서 멈추기 전에 배터리가 보내는 경고 신호를 미리 알아채고 대처하는 방법.',
    status: 'published',
    publishedAt: '2026-09-15',
    updatedAt: '2026-09-15',
    author: '배터리콜 에디터',
    reviewedBy: '배터리콜 현장 정비팀',
    postCategories: ['blog'],
    sections: [
      {
        title: '시동 걸 때 스타트 모터 소리가 둔탁해질 때',
        body: '시동 버튼을 누르거나 키를 돌렸을 때, 평소 힘차게 "카랑카랑" 돌던 스타트 모터가 "드-르-륵" 하며 힘없이 돌아간다면 배터리의 순간 방전 능력(CCA)이 임계치에 도달했다는 명확한 신호입니다.',
      },
      {
        title: '헤드라이트 및 실내 전장기기 밝기 저하',
        body: '정차 상태에서 창문을 올리거나 에어컨, 열선 시트를 켤 때 실내등이나 전조등이 일시적으로 어두워진다면 배터리가 전압을 안정적으로 유지하지 못하고 있음을 뜻합니다.',
      },
      {
        title: '오토스탑(ISG) 기능이 작동하지 않을 때',
        body: '정차 시 자동으로 엔진이 꺼졌다가 다시 켜지는 ISG(Idle Stop & Go) 기능은 배터리 충전 상태(SOC)가 70~75% 이상일 때만 작동합니다. 날씨나 운행 조건에 관계없이 ISG가 계속 작동하지 않는다면 배터리 교체 시기가 임박했음을 시사합니다.',
      },
      {
        title: '사용 기간 3년 또는 주행거리 5만km 초과',
        body: '일반적인 무보수 납축전지(MF)나 고성능 AGM 배터리도 통상 3~4년(약 50,000~60,000km)이 지나면 내부 극판 부식과 활물질 탈락으로 성능 저하가 일어납니다. 제조일자 라벨을 확인하고 3년이 넘었다면 정기적인 전압 측정을 권장합니다.',
      },
    ],
    sources: [
      {
        title: '교통안전공단 자동차 배터리 점검 요령',
        url: 'https://www.kotsa.or.kr',
      },
    ],
  },
  {
    slug: 'grandeur-generation-history',
    category: 'blog',
    tag: '블로그 · 자동차 역사',
    keyword: '그랜저변천사',
    title: '[그랜저 40년 파노라마] 각그랜저부터 GN7까지 — 대한민국 ‘성공의 상징’ 7세대 변천사와 기술 극복기',
    excerpt:
      '부의 상징 1세대 각그랜저부터 프레임리스 도어의 XG, 국민 대형차가 된 HG와 미래지향 플래그십 GN7까지. 각 세대별 대중 반응과 고질병, 그리고 기술적 진화 과정을 파노라마로 짚어봅니다.',
    status: 'published',
    publishedAt: '2026-09-15',
    updatedAt: '2026-09-15',
    author: '배터리콜 자동차 문화팀',
    reviewedBy: '배터리콜 기술 검수',
    postCategories: ['blog'],
    sections: [
      {
        title: '1세대 각(角)그랜저 (1986~1992): 대한민국 ‘성공’의 아이콘이 탄생하다',
        body: '1986년 서울 아시안게임과 1988년 서울 올림픽을 앞두고 현대자동차가 일본 미쓰비시와 손잡고 탄생시킨 최고급 대형 세단입니다. 칼로 자른 듯한 직선형 디자인과 거대한 격자 그릴로 ‘각그랜저’라는 불멸의 별명을 얻었습니다. 당시 아파트 한 채 값에 육박하는 가격이었으며, 기업 총수와 고위 관료의 전유물로 군림했습니다. 카뷰레터 방식에서 국내 최초 전자제어 분사(MPI) 및 전륜구동 대형 레이아웃을 도입해 넓은 실내 공간을 확보했습니다. 다만 초기에는 기화기-인젝션 전환기 연료 분사 제어 불안정과 고전압 점화 계통 부품의 내구성 한계로 겨울철 냉간 시동 불량 이슈가 종종 발생했으나, 이후 부품 국산화와 점화 코일 보강으로 안정화되었습니다.',
        image: 'https://upload.wikimedia.org/wikipedia/commons/4/41/Hyundai_Grandeur_L_Silver_%281%29.jpg',
        imageCaption: '1세대 현대 그랜저(L형). 직선 위주의 각진 차체로 \'각그랜저\'라 불리며 80년대 부의 정점으로 군림했습니다. (출처: Wikimedia Commons)',
        highlights: [
          { label: '출시 시기', value: '1986년 ~ 1992년 (1세대)' },
          { label: '파워트레인/전장', value: '2.0L / 2.4L / 3.0L V6, 12V 60~70Ah MF 배터리' },
          { label: '당시 대중 반응', value: '“성공하면 타는 차”, 국내 최고 권위와 부의 상징' },
          { label: '주요 이슈 & 개선', value: '초기 MPI 인젝션 접촉 불량 → 점화계통 및 국산 부품 고도화로 개선' },
        ],
      },
      {
        title: '2세대 뉴 그랜저 (1992~1998): 곡선미의 완성, 기술의 첨단화',
        body: '각진 이미지를 완전히 벗어던지고 유려하고 볼륨감 넘치는 90년대 곡선형 에어로다이내믹 디자인을 적용했습니다. 국내 최초로 조수석 에어백, 차체 자세 제어(TCS), 전자제어 서스펜션(ECS) 등 당대 최첨단 기술이 대거 집약되었습니다. 3.5L V6 엔진까지 라인업을 확장하며 여전히 쇼퍼드리븐(기사가 운전하는 차)의 정점을 지켰습니다. 하지만 급격하게 늘어난 전자제어 장비와 센서류로 인해 정비 현장에서 전기 회로 단선이나 전자장비 에러가 빈번했고, 늘어난 암전류(대기 전력)로 인해 장기 주차 시 배터리 방전 불만이 본격화되던 시기였습니다. 현대차는 ECU 및 전장 모듈 하네스 배선을 일체화하고 배터리 규격을 80Ah급으로 확대하며 이 문제를 풀어나갔습니다.',
        image: 'https://upload.wikimedia.org/wikipedia/commons/3/3f/20100728_hyundai_grandeur_02.jpg',
        imageCaption: '2세대 뉴 그랜저. 90년대 첨단 편의장비와 유선형 플래그십 세단의 진수를 보여준 모델. (출처: Wikimedia Commons)',
        highlights: [
          { label: '출시 시기', value: '1992년 ~ 1998년 (2세대)' },
          { label: '파워트레인/전장', value: '2.0 / 2.5 / 3.0 / 3.5 V6, 전자제어 서스펜션(ECS)' },
          { label: '당시 대중 반응', value: '중후하면서도 모던한 최고급 귀족 세단의 위상 확립' },
          { label: '주요 이슈 & 개선', value: '초기 전장 부품 암전류 방전 → 고용량 80Ah 배터리 표준화 및 배선 강화' },
        ],
      },
      {
        title: '3세대 그랜저 XG (1998~2005): 독자 개발과 ‘오너 드리븐’으로의 대전환',
        body: '미쓰비시의 그늘에서 완전히 벗어나 현대자동차가 독자 플랫폼과 독자 V6 델타/시그마 엔진으로 개발한 기념비적 모델입니다. 뒷좌석 중심 쇼퍼드리븐에서 차주가 직접 모는 ‘오너 드리븐 럭셔리’로 패러다임을 바꿨으며, 창틀이 없는 파격적인 ‘프레임리스 도어(Frameless Door)’를 채택해 젊은 층과 전문직에 폭발적인 인기를 끌었습니다. 그러나 프레임리스 도어 특유의 고속 풍절음, 겨울철 유리창 고무패킹 결빙으로 인한 창문 열림 불량, 도어 레귤레이터 모터 고장 등의 고질병이 발생했습니다. 2002년 페이스리프트 모델인 뉴 그랜저 XG에서는 웨더스트립 고무 설계를 전면 수정하고 단차를 개선하며 내구성을 완벽하게 보완했습니다.',
        image: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/00_HYUNDAI_XG_1.jpg',
        imageCaption: '3세대 그랜저 XG. 날렵한 프레임리스 도어로 젊고 세련된 오너 드라이버 시대를 열었습니다. (출처: Wikimedia Commons)',
        highlights: [
          { label: '출시 시기', value: '1998년 ~ 2005년 (3세대)' },
          { label: '파워트레인/전장', value: '2.0 / 2.5 델타 V6, 3.0 시그마 V6, 12V 80Ah DIN/JIS' },
          { label: '당시 대중 반응', value: '“성공한 30~40대 전문직의 로망”, 파격적 프레임리스 도어 찬사' },
          { label: '주요 이슈 & 개선', value: '도어 모터 잔고장 및 풍절음 → 뉴XG에서 웨더스트립 재설계로 정숙성 확보' },
        ],
      },
      {
        title: '4세대 그랜저 TG (2005~2011): 부드러움의 극치, ‘국민 대형차’의 초석',
        body: '독자 개발 V6 뮤(Mu) 2.7L와 람다(Lambda) 3.3L 엔진을 탑재하여 경이적인 정숙성과 구름 위를 달리는 듯한 소프트한 승차감을 완성했습니다. 스마트키 시스템, 웰컴 라이트, 버튼 시동 등 첨단 편의장치가 보편화되기 시작한 세대입니다. 이 시기 스마트키 수신 모듈이 주차 중에도 지속적으로 전력을 소비하는 암전류 문제가 일부 제기되어 방전 사례가 늘어났고, 하체 부싱 노후화에 따른 찌걱거리는 소음이 대표적인 관리 이슈였습니다. 이에 현대차는 BCM(바디 컨트롤 모듈) 펌웨어 업데이트를 통해 절전 슬립 모드를 강화했고, 정비 시장에서도 AGM 또는 고성능 배터리 장착 트렌드가 시작되었습니다.',
        image: 'https://upload.wikimedia.org/wikipedia/commons/b/bf/00_hyundai_grandeur_tg_1.jpg',
        imageCaption: '4세대 그랜저 TG. 넉넉한 공간과 실키한 V6 정숙성으로 역대급 패밀리 세단으로 안착했습니다. (출처: Wikimedia Commons)',
        highlights: [
          { label: '출시 시기', value: '2005년 ~ 2011년 (4세대)' },
          { label: '파워트레인/전장', value: '2.7 뮤 V6, 3.3 람다 V6, 스마트키 시스템 보편화' },
          { label: '당시 대중 반응', value: '“물침대 승차감”, 부드러움과 안락함의 대명사로 자리매김' },
          { label: '주요 이슈 & 개선', value: '스마트키 상시 대기전력 방전 이슈 → BCM 절전 로직 개선 및 배터리 센서 도입' },
        ],
      },
      {
        title: '5세대 그랜저 HG (2011~2016): 5G 그랜저, 국내 판매 1위 돌풍',
        body: '“요즘 어떻게 지내냐는 친구의 말에 그랜저로 대답했습니다.”라는 전설적인 광고 카피와 함께 등장했습니다. 플루이딕 스컬프처 디자인 언어로 과감하고 역동적인 날개를 달았으며, 직분사(GDI) 엔진과 첫 하이브리드(HEV) 모델을 선보였습니다. 출시 직후 쏘나타와 아반떼를 누르고 국내 베스트셀링카 1위에 오르는 기염을 토했습니다. 한편 초기 2.4 GDI 엔진의 엔진오일 소모 및 카본 누적 이슈와 실내 배기가스 유입 논란이 일었으나, 현대차는 대대적인 피스톤 링 무상 개선 및 리어 벤트 밸브 개선 작업을 단행하여 품질을 안정화시켰습니다.',
        image: 'https://upload.wikimedia.org/wikipedia/commons/8/8f/01_Hyundai_Grandeur_%28HG%29.jpg',
        imageCaption: '5세대 그랜저 HG. 과감한 캐릭터 라인과 하이브리드 도입으로 국민 베스트셀러에 등극했습니다. (출처: Wikimedia Commons)',
        highlights: [
          { label: '출시 시기', value: '2011년 ~ 2016년 (5세대)' },
          { label: '파워트레인/전장', value: '2.4 GDI, 3.0 람다 GDI, 2.4 하이브리드(HEV)' },
          { label: '당시 대중 반응', value: '광고 신드롬, 중형차를 뛰어넘는 대중적 프리미엄 패밀리카' },
          { label: '주요 이슈 & 개선', value: '세타2 GDI 엔진오일 소모 이슈 → 평생 보증 및 하이브리드 리튬이온 고도화' },
        ],
      },
      {
        title: '6세대 그랜저 IG & 더 뉴 그랜저 (2016~2022): 젊어진 감각과 역대급 파격',
        body: '단단하고 민첩해진 주행 감각(R&H)과 깔끔하게 정돈된 유럽풍 디자인으로 그랜저의 평균 구매 연령대를 30~40대까지 크게 끌어내렸습니다. 2019년 페이스리프트된 ‘더 뉴 그랜저’는 휠베이스를 60mm 늘려 제네시스 G80에 육박하는 광활한 뒷좌석을 만들었고, 그릴과 헤드램프가 일체화된 파격적인 파라메트릭 쥬얼 디자인으로 호불호 논란을 일으켰으나 결과는 4년 연속 대한민국 신차 판매 1위라는 압도적인 흥행이었습니다.',
        image: 'https://upload.wikimedia.org/wikipedia/commons/4/4e/Hyundai_Grandeur_IG_white_%281%29.jpg',
        imageCaption: '6세대 그랜저 IG. 젊어진 주행성과 탄탄한 하체, 최첨단 ADAS 안전 시스템을 기본화했습니다. (출처: Wikimedia Commons)',
        highlights: [
          { label: '출시 시기', value: '2016년 ~ 2022년 (6세대)' },
          { label: '파워트레인/전장', value: '2.5 스마트스트림, 3.3 람다, 2.4 하이브리드, 현대 스마트센스' },
          { label: '당시 대중 반응', value: '“젊은 그랜저”, 페이스리프트 마름모 그릴 논란 딛고 판매 1위 석권' },
          { label: '주요 이슈 & 개선', value: '스마트스트림 오일 게이지 이슈 → 오일 레벨 게이지 교체 및 ECU 제어 업데이트' },
        ],
      },
      {
        title: '7세대 디 올 뉴 그랜저 GN7 (2022~현재): 1세대 오마주와 플래그십의 귀환',
        body: '길이 5,035mm로 역사상 가장 거대한 체구를 자랑하며, 1세대 각그랜저의 1스포크 스티어링 휠과 쿼터글래스를 현대적으로 오마주했습니다. 전면부를 가로지르는 ‘심리스 호라이즌 램프’와 프레임리스 도어의 부활, 전동식 플러시 도어 핸들 등 최첨단 기술이 총망라되었습니다. 초기에는 200개가 넘는 첨단 전자제어기(ECU)와 신규 인포테인먼트(ccNC) 간 무선 통신 충돌로 인한 배터리 방전 및 소프트웨어 버그가 보고되었으나, 무선(OTA) 소프트웨어 업데이트를 지속 배포하며 소프트웨어 정의 자동차(SDV)의 정석으로 진화했습니다.',
        image: 'https://upload.wikimedia.org/wikipedia/commons/a/a2/00_Hyundai_Grandeur_%28GN7%29.jpg',
        imageCaption: '7세대 디 올 뉴 그랜저 GN7. 1세대 각그랜저의 헤리티지와 미래적인 수평형 램프의 융합. (출처: Wikimedia Commons)',
        highlights: [
          { label: '출시 시기', value: '2022년 ~ 현재 (7세대)' },
          { label: '파워트레인/전장', value: '1.6T 하이브리드, 2.5/3.5 GDI, ccNC, AGM 80~90Ah 배터리' },
          { label: '당시 대중 반응', value: '“우주선 같은 존재감”, 각그랜저 오마주에 대한 열광과 사전계약 10만 대 돌파' },
          { label: '주요 이슈 & 개선', value: '초기 복잡 전장으로 인한 배터리 방전 버그 → OTA 지속 업데이트 및 BMS 안정화' },
        ],
      },
    ],
    sources: [
      {
        title: '현대자동차 그랜저 공식 역사 아카이브',
        url: 'https://www.hyundai.com',
      },
      {
        title: '나무위키 현대 그랜저 세대별 모델 변천사',
        url: 'https://namu.wiki/w/%ED%98%84%EB%8C%80%20%EA%B7%B8%EB%9E%9C%EC%A0%80',
      },
    ],
  },
  {
    slug: 'sonata-40-year-evolution',
    category: 'blog',
    tag: '블로그 · 브랜드 헤리티지',
    keyword: '쏘나타변천사',
    title: '[쏘나타 40년 드라마] ‘소나 타는 차’에서 세계를 흔든 국민 중형차로 — 8세대의 눈물겨운 실패와 기술 독립사',
    excerpt:
      '첫 실패를 딛고 일어선 1세대부터 S 엠블럼 도난 신드롬의 쏘나타2, 삼엽충 디자인과 세타 엔진 위기를 극복하고 완성된 쏘나타 디 엣지까지. 대한민국 아빠들의 자동차 쏘나타 40년 흥망성쇠를 돌아봅니다.',
    status: 'published',
    publishedAt: '2026-09-15',
    updatedAt: '2026-09-15',
    author: '배터리콜 자동차 문화팀',
    reviewedBy: '배터리콜 기술 검수',
    postCategories: ['blog'],
    sections: [
      {
        title: '1세대 소나타 (1985~1987): 이름 때문에 놀림받던 비운의 출발',
        body: '기존 후륜구동 중형차 스텔라의 보디에 크루즈 컨트롤, 파워 시트 등 고급 옵션을 얹어 출시한 첫 모델이었습니다. 하지만 외관이 스텔라와 거의 구분되지 않았고, 대중들 사이에서 “소(牛)나 타는 차”라는 짓궂은 언어유희로 놀림을 받으며 참담한 판매 실패를 겪었습니다. 이에 현대차는 된소리 표기인 ‘쏘나타’로 공식 차명을 바꾸고, 대대적인 풀체인지 개발에 돌입하게 됩니다.',
        image: 'https://upload.wikimedia.org/wikipedia/commons/f/f6/1991_Hyundai_Sonata_Y2_PE_%283%29.jpg',
        imageCaption: '1세대의 실패를 딛고 전륜구동과 현대적 디자인으로 대성공을 거둔 2세대 쏘나타 Y2. (출처: Wikimedia Commons)',
        highlights: [
          { label: '출시 시기', value: '1985년 ~ 1987년 (1세대 및 Y2 직전)' },
          { label: '구동 방식', value: 'FR(후륜구동) 기반 스텔라 파생 차체' },
          { label: '당시 대중 반응', value: '“소나 타는 차” 조롱과 스텔라와의 차별화 실패' },
          { label: '주요 이슈 & 극복', value: '상품성 부재 반성 → 독자 전륜구동 플랫폼 Y2 개발의 도폭선' },
        ],
      },
      {
        title: '2세대 쏘나타 Y2 (1988~1993): 주지아로 디자인과 전륜구동 혁신',
        body: '이탈리아의 거장 조르제토 주지아로가 빚어낸 유선형 디자인과 현대차 최초의 자체 전륜구동(FF) 중형 플랫폼이 결합된 역사적 모델입니다. 서울 올림픽 열기와 마이카(My Car) 붐을 타고 폭발적인 판매량을 기록했으며, 캐나다 퀘벡 브로몽 공장까지 지으며 야심차게 북미 수출길에 올랐습니다. 넓은 실내와 편안한 거주성으로 한국 중형 패밀리카의 기준을 세웠습니다.',
        image: 'https://upload.wikimedia.org/wikipedia/commons/f/f6/1991_Hyundai_Sonata_Y2_PE_%283%29.jpg',
        imageCaption: '2세대 쏘나타 Y2 페이스리프트. 수출 시장에서도 당당히 경쟁을 시작했습니다. (출처: Wikimedia Commons)',
        highlights: [
          { label: '출시 시기', value: '1988년 ~ 1993년 (2세대 Y2)' },
          { label: '파워트레인', value: '1.8L / 2.0L / 2.4L 시리우스 MPI, 3.0L V6' },
          { label: '당시 대중 반응', value: '마이카 붐과 맞물려 중산층의 최고 상징으로 급부상' },
          { label: '주요 이슈 & 극복', value: '북미 공장 품질 편차 겪음 → 품질 최우선 경영의 뼈아픈 교훈 획득' },
        ],
      },
      {
        title: '3세대 쏘나타 II & 쏘나타 III (1993~1998): S 엠블럼 도난 신드롬과 국민 중형차',
        body: '둥글둥글한 곡선형 디자인과 우수한 비례감으로 쏘나타 역사상 최고의 명작 중 하나로 꼽힙니다. 트렁크의 ‘SONATA’에서 ‘S’를 떼어가면 서울대에 합격하고, ‘III’를 떼면 수능 300점을 받는다는 도시전설 때문에 전국 수험생들이 엠블럼을 훔쳐가는 진풍경이 벌어지기도 했습니다. 운전석 에어백과 ABS 브레이크가 본격 보급되어 안전성에서도 큰 진전을 이뤘습니다.',
        image: 'https://upload.wikimedia.org/wikipedia/commons/d/df/Hyundai_Sonata_II_DOHC_Y3_Titanium_%281%29.jpg',
        imageCaption: '3세대 쏘나타 II. 세련된 곡선형 디자인으로 수험생들의 S자 도난 신드롬을 낳은 전설적 모델. (출처: Wikimedia Commons)',
        highlights: [
          { label: '출시 시기', value: '1993년 ~ 1998년 (3세대 Y3)' },
          { label: '안전/편의사양', value: '국내 중형차 최초 운전석 에어백 및 ABS 적용' },
          { label: '당시 대중 반응', value: '독보적 판매 1위, 수험생 부적으로 S 엠블럼 도난 광풍' },
          { label: '주요 이슈 & 극복', value: '쏘나타3 헤드램프 디자인 호불호 → 파워트레인 내구성 보강으로 만회' },
        ],
      },
      {
        title: '4세대 EF 쏘나타 (1998~2004): IMF 외환위기를 뚫어낸 독자 기술의 승리',
        body: '1998년 국가 부도 위기 속에서 출시된 EF 쏘나타는 현대자동차가 독자 개발한 V6 델타 엔진과 세계적 수준의 더블 위시본/멀티링크 서스펜션을 전격 탑재했습니다. 당시 벤츠를 닮았다는 우아한 디자인으로 침체된 내수 시장을 흔들었습니다. 초기 자동변속기(HIVEC)의 변속 충격과 미션 슬립 문제가 보고되었으나, TCU(변속기 제어기) 로직 개선과 2001년 ‘뉴 EF 쏘나타’ 페이스리프트를 거치며 완성도를 극대화했습니다.',
        image: 'https://upload.wikimedia.org/wikipedia/commons/3/3b/0_Hyundai_Sonata_%28EF%2C_1998%29_0.jpg',
        imageCaption: '4세대 EF 쏘나타. 독자 기술 플랫폼과 더블 위시본 서스펜션으로 주행성을 끌어올렸습니다. (출처: Wikimedia Commons)',
        highlights: [
          { label: '출시 시기', value: '1998년 ~ 2004년 (4세대 EF)' },
          { label: '기술 독립', value: '독자 V6 델타 엔진, 인공지능 HIVEC 자동변속기' },
          { label: '당시 대중 반응', value: '고급 외제차 느낌의 디자인으로 IMF 침체기를 뚫고 대히트' },
          { label: '주요 이슈 & 극복', value: '초기 변속 충격 이슈 → TCU 소프트웨어 및 뉴EF 유압회로 개선' },
        ],
      },
      {
        title: '5세대 NF 쏘나타 (2004~2009): 순수 독자 세타(Theta) 엔진으로 세계를 놀라게 하다',
        body: '현대차가 자체 개발한 4기통 순수 독자 ‘세타(Theta) 엔진’을 세계 최초로 얹은 상징적인 모델입니다. 이 세타 엔진은 다임러 크라이슬러와 미쓰비시에 로열티를 받고 역수출할 정도로 세계적인 기술력을 인정받았습니다. 단단해진 섀시와 높은 충돌 안전성으로 미국 시장에서 토요타 캠리, 혼다 어코드와 어깨를 나란히 하며 품질 평가 최상위권을 휩쓸었습니다.',
        image: 'https://upload.wikimedia.org/wikipedia/commons/6/68/0_Hyundai_Sonata_%28NF%29_0.jpg',
        imageCaption: '5세대 NF 쏘나타. 세계 엔진 시장에 기술을 역수출한 세타 엔진의 주인공. (출처: Wikimedia Commons)',
        highlights: [
          { label: '출시 시기', value: '2004년 ~ 2009년 (5세대 NF)' },
          { label: '핵심 엔진', value: '순수 독자 2.0 / 2.4 세타(Theta) 엔진 탑재' },
          { label: '당시 대중 반응', value: '“엔진 기술 독립의 쾌거”, 탄탄하고 믿음직한 내구성 찬사' },
          { label: '주요 이슈 & 극복', value: '무난한 디자인 지적 → 쏘나타 트랜스폼에서 실내 고급화로 대응' },
        ],
      },
      {
        title: '6세대 YF 쏘나타 (2009~2014): 파격적인 삼엽충 디자인과 글로벌 초대박',
        body: '난초의 선을 형상화한 ‘플루이딕 스컬프처’ 디자인은 출시 당시 국내에서 “삼엽충 같다”는 거센 디자인 논란을 낳았습니다. 그러나 북미 시장에서는 보수적인 패밀리 세단 시장의 판도를 바꾼 파격적인 쿠페형 세단으로 찬사를 받으며 매달 2만 대 이상 불티나게 팔려나갔습니다. 직분사 2.4 GDI 엔진의 커넥팅 로드 베어링 마모 소음 결함이 불거졌을 때, 현대차는 미국과 한국에서 전격 평생 보증과 전면 리콜을 단행하며 위기를 정면 돌파했습니다.',
        image: 'https://upload.wikimedia.org/wikipedia/commons/e/e8/HYUNDAI_SONATA_YF_China.jpg',
        imageCaption: '6세대 YF 쏘나타. 4도어 쿠페 스타일의 파격적인 유선형 실루엣으로 북미에서 돌풍을 일으켰습니다. (출처: Wikimedia Commons)',
        highlights: [
          { label: '출시 시기', value: '2009년 ~ 2014년 (6세대 YF)' },
          { label: '파워트레인', value: '2.0/2.4 GDI, 2.0 터보 GDI, 쏘나타 최초 하이브리드' },
          { label: '당시 대중 반응', value: '“삼엽충” 디자인 논란 속에서도 북미 수입차 판매 최상위권 질주' },
          { label: '주요 이슈 & 극복', value: '세타2 베어링 결함 위기 → 대대적 리콜 및 평생 보증으로 고객 신뢰 회복' },
        ],
      },
      {
        title: '7세대 LF 쏘나타 (2014~2019): ‘본질로의 회귀’, 기본기를 갈고닦다',
        body: '화려함 대신 정갈함과 섀시 기본기에 집중했습니다. 초고장력 강판 비율을 51%까지 대폭 끌어올리고 구조용 접착제를 대폭 확대하여 주행 안정성과 차체 강성을 비약적으로 높였습니다. 화려한 기교는 줄었지만 묵직하고 단단한 독일 세단 느낌의 주행감으로 실제 차주들 사이에서 역대 가장 높은 만족도를 이끌어냈습니다.',
        image: 'https://upload.wikimedia.org/wikipedia/commons/6/6b/0_Hyundai_Sonata_%28LF%29_0.jpg',
        imageCaption: '7세대 LF 쏘나타. 초고장력 강판을 51%로 대폭 늘려 단단한 차체 기본기를 완성했습니다. (출처: Wikimedia Commons)',
        highlights: [
          { label: '출시 시기', value: '2014년 ~ 2019년 (7세대 LF)' },
          { label: '차체 혁신', value: '초고장력 강판(AHSS) 51%, 구조용 접착제 119m 적용' },
          { label: '당시 대중 반응', value: '다소 보수적 디자인 평이었으나, 타본 사람들은 입을 모아 극찬한 완성도' },
          { label: '주요 이슈 & 극복', value: '택시 이미지 탈피 과제 → 뉴 라이즈 페이스리프트로 스포티함 보강' },
        ],
      },
      {
        title: '8세대 DN8 & 쏘나타 디 엣지 (2019~현재): 센슈어스 스포티니스의 정점',
        body: '3세대 신규 플랫폼과 3세대 스마트스트림 파워트레인을 적용하여 무게중심을 낮추고 민첩함을 극대화했습니다. 초기 전면부 주간주행등 라인이 ‘메기’를 닮았다는 인터넷 밈으로 곤욕을 치르기도 했으나, 2023년 페이스리프트 모델 ‘쏘나타 디 엣지’에서 수평형 일자 눈(심리스 호라이즌)과 커브드 디스플레이를 채택하며 완벽하게 환골탈태했습니다. 40년 동안 한국 도로를 지켜온 쏘나타는 이제 전동화와 스마트 모빌리티 시대로 발걸음을 옮기고 있습니다.',
        image: 'https://upload.wikimedia.org/wikipedia/commons/7/7c/0_Hyundai_Sonata_%28DN8%29fl_1.jpg',
        imageCaption: '8세대 페이스리프트 쏘나타 디 엣지. 심리스 호라이즌 램프로 하이테크 미래 세단으로 완성되었습니다. (출처: Wikimedia Commons)',
        highlights: [
          { label: '출시 시기', value: '2019년 ~ 현재 (8세대 DN8)' },
          { label: '플랫폼/전장', value: '3세대 통합 플랫폼, 스마트스트림 2.0 / 1.6T / 2.0 HEV / N Line' },
          { label: '당시 대중 반응', value: '초기 메기룩 논란 ➔ ‘디 엣지’에서 심리스 호라이즌 디자인 대호평' },
          { label: '주요 이슈 & 극복', value: 'SUV 대세화 속 세단 입지 위기 → 하이브리드 고효율과 하이테크 감성으로 반등' },
        ],
      },
    ],
    sources: [
      {
        title: '현대자동차 쏘나타 공식 모델 히스토리',
        url: 'https://www.hyundai.com',
      },
      {
        title: '나무위키 현대 쏘나타 세대별 변천사',
        url: 'https://namu.wiki/w/%ED%98%84%EB%8C%80%20%EC%8F%98%EB%82%98%ED%83%80',
      },
    ],
  },
  {
    slug: 'agm-battery-price-factors',
    category: 'service',
    tag: '배터리 정보 · 비용',
    keyword: 'AGM배터리가격',
    title: 'AGM배터리가격, 일반 배터리로 바꾸면 더 드는 경우가 있습니다',
    excerpt:
      '가격을 비교하기 전에 내 차가 AGM 지정인지부터 확인해야 합니다. 값을 가르는 항목과, 싼 제품으로 바꿨다 되돌리게 되는 경우를 정리했습니다.',
    status: 'published',
    publishedAt: '2026-09-15',
    updatedAt: '2026-09-15',
    author: '배터리콜 출장 정비팀',
    reviewedBy: '배터리콜 안전 검수',
    postCategories: ['cost', 'vehicles'],
    sections: [
      {
        title: '결론부터 — 비교 대상은 내 차가 정합니다',
        body: 'AGM 배터리 가격을 일반 납산 배터리와 나란히 놓고 비싸다고 느끼기 쉬운데, 그 비교가 성립하는 차인지부터 봐야 합니다. 차량이 AGM 또는 EFB를 지정하고 있다면 비교 대상은 일반 납산이 아니라 같은 타입의 다른 제품입니다. 반대로 지정이 일반형인 차라면 굳이 AGM을 넣을 이유가 없고, 값만 더 나갑니다. 확인은 두 곳이면 끝납니다. 기존 배터리 라벨에 AGM이나 EFB 표기가 있는지, 그리고 차량 사용설명서 제원표에 지정 타입이 무엇으로 적혀 있는지입니다. 이 확인 없이 가격만 비교하면 싸게 샀는데 더 쓰게 되는 쪽으로 가기 쉽습니다.',
      },
      {
        title: '내 차가 AGM 지정인지 30초 확인',
        body: '가장 빠른 신호는 오토스탑(ISG)입니다. 신호 대기에서 엔진이 잠깐 꺼졌다가 브레이크를 떼면 다시 걸리는 기능이 있는 차는 시동 횟수가 일반 차보다 훨씬 많아, 그 부담을 견디도록 AGM이나 EFB가 지정돼 있는 경우가 있습니다. 실내 스위치 중 A 글자에 화살표가 둘린 버튼이 있으면 해당 기능이 달린 차입니다. 다음은 라벨입니다. 보닛을 열 수 있는 상황이면 단자는 건드리지 말고 배터리 윗면만 사진으로 찍어 AGM·EFB 표기와 용량(Ah), 단자 방향을 확인하세요. 그래도 애매하면 사용설명서 제원표나 차대번호 조회가 마지막 기준입니다. 차명과 연식만으로는 타입이 갈리는 경우가 있어 단정하지 않는 편이 안전합니다.',
      },
      {
        title: 'AGM이 비싼 이유는 구조가 다르기 때문입니다',
        body: '일반 납산 배터리가 전해액이 담긴 통이라면, AGM은 유리섬유 매트에 전해액을 머금게 한 흡수식 구조에 밀폐 방식을 씁니다. 그만큼 재료와 공정이 달라 원가가 올라갑니다. 대신 짧은 시동을 반복하는 사용 조건과 깊은 방전 뒤 다시 채워지는 상황을 더 잘 견디도록 만들어져 있습니다. EFB는 일반 납산을 보강한 중간 단계로, 가격도 대체로 그 사이에 놓입니다. 다만 몇 배 비싸다는 식의 배수는 제품, 용량, 브랜드, 시기에 따라 크게 달라지므로 이 글에서 숫자로 못 박지 않습니다. 같은 AGM끼리도 용량과 시동 성능이 다르면 값이 다릅니다.',
      },
      {
        title: '가격을 가르는 항목 다섯 가지',
        body: '첫째는 용량(Ah)과 시동 성능(CCA)입니다. 숫자가 올라가면 값도 올라갑니다. 둘째는 규격과 단자 방향입니다. 흔한 규격일수록 재고가 많아 구하기 쉽고, 드문 규격은 조달 조건이 붙습니다. 셋째는 타입입니다. 같은 차에 AGM과 EFB가 모두 가능한 경우라면 선택에 따라 값이 갈립니다. 넷째는 브랜드와 보증 조건입니다. 보증 기간과 처리 방식이 값에 들어 있습니다. 다섯째는 시기와 경로입니다. 한파가 오면 수요가 몰리고, 온라인 최저가와 출장 교체 총액은 애초에 포함 항목이 다릅니다. 견적을 받을 때 이 다섯 가지를 각각 물으면 숫자가 왜 다른지가 대부분 설명됩니다.',
      },
      {
        title: '싼 일반형으로 바꿨다가 되돌리게 되는 경우',
        body: 'AGM이 지정된 차에 값이 싸다는 이유로 일반 납산을 끼우면 두 가지가 생길 수 있습니다. 하나는 오토스탑이 동작하지 않거나 비활성화되는 것이고, 다른 하나는 그 차의 충전 제어와 맞지 않아 배터리 수명이 예상보다 빨리 끝나는 것입니다. 제품값 차이만큼 아꼈다가 교체 주기가 짧아지면 출장비와 공임이 한 번 더 붙어 총비용이 역전될 수 있습니다. 싸게 사는 것과 적게 쓰는 것은 다릅니다. 판단 기준은 차량 지정 규격입니다.',
      },
      {
        title: '출장 교체 총액은 제품가 하나가 아닙니다',
        body: '출장으로 바꾸는 경우 총액은 제품가, 출장비, 장착 공임, 폐배터리 처리가 합쳐진 값입니다. 온라인에서 본 제품 가격과 총액을 나란히 놓으면 당연히 차이가 납니다. 온라인 가격에는 지금 움직이지 못하는 차까지 사람이 가는 비용, 장착, 폐배터리 회수, 교체 후 시동과 경고등 확인이 들어 있지 않습니다. 그러니 총액 하나를 묻기보다 “이 네 항목이 다 포함된 금액인가요”라고 물어보세요. 작업이 끝난 뒤에 항목이 추가되는 견적이라면 그 자리에서 멈추는 것이 맞습니다. 금액은 조건과 시기에 따라 움직이므로 이 글에서 확정 금액을 제시하지 않습니다.',
      },
      {
        title: '차가 움직이는 상태인지가 선택을 가릅니다',
        body: '아직 시동이 걸리고 정비소까지 갈 수 있다면 제품을 사서 입고 교체하는 쪽이 쌀 수 있습니다. 반대로 주차장에서 이미 멈춘 차라면 누군가는 현장에 와야 하고, 그 비용은 어느 방식으로도 사라지지 않습니다. 배터리는 무겁고 단자 순서를 틀리면 단락이나 불꽃이 생길 수 있는 부품이라, 지하주차장에서 혼자 교체를 시도하는 것은 권하지 않습니다. 가격 비교는 차가 아직 움직일 때 해두는 것이 가장 유리합니다. 수명 신호가 보이기 시작했다면 멈춘 다음이 아니라 그 전에 알아보세요.',
      },
      {
        title: '지금 시동이 안 걸리는 상황이라면 순서가 다릅니다',
        body: '이미 멈춘 상태라면 가격 조사보다 먼저 할 일이 있습니다. 계기판에 불이 들어오는지, 시동 버튼을 눌렀을 때 딸깍 소리만 나는지 확인하고, 가입한 자동차보험 앱에서 긴급출동으로 배터리 충전을 접수할 수 있는지 보세요. 삼성화재 안내처럼 긴급출동의 배터리 충전은 일시적으로 운행할 수 있게 해주는 조치이고 교체 비용은 고객 부담인 경우가 있으니 무료라고 단정하지 마세요. 배터리가 부풀었거나 액이 새거나 타는 냄새가 나면 점프도 시도하지 말고, 하이브리드·전기차의 주황색 케이블과 고전압 부품은 어떤 경우에도 직접 만지지 않습니다. 현대자동차 사용설명서도 반드시 12V 배터리를 사용해야 하며 전압이 다르면 파열되거나 폭발할 수 있다고 경고합니다.',
      },
    ],
    sources: [
      {
        title: '현대자동차 사용설명서 — 비상 시동',
        url: 'https://ownersmanual.hyundai.com/full_webhelp/us4/2026/ko_kr/id30acfcf3cbda.html',
      },
      {
        title: '삼성화재 — 고장출동서비스 배터리 충전 안내',
        url: 'https://m.samsungfire.com/v2/html/customer/07/F_070_040_004.html',
      },
    ],
    relatedLinks: [
      {
        title: 'AGM·EFB·일반 배터리, 이름보다 먼저 볼 것은?',
        url: '/guides/agm-efb-guide',
      },
      {
        title: 'K5배터리, 시동 안 걸릴 때 라벨에서 규격 확인하는 순서',
        url: '/guides/k5-battery-spec-check',
      },
      {
        title: '배터리터미널, 하얀 가루가 꼈는데 배터리를 갈아야 할까?',
        url: '/guides/battery-terminal-corrosion-check',
      },
      {
        title: '출장 배터리 교체 비용, 총액에서 확인할 4가지',
        url: '/guides/replacement-cost',
      },
    ],
  },
  {
    slug: 'car-battery-choice-checklist',
    category: 'battery-info',
    tag: '배터리 정보 · 고르는 법',
    keyword: '자동차 배터리 고르는 법',
    title: '자동차 배터리 고르는 법: 브랜드보다 먼저 볼 5가지',
    excerpt:
      '오토스탑 차량, 규격, 제조일자, 잦은 방전 원인까지. 로케트·델코·아트라스·쏠라이트를 보기 전에 확인할 기준을 정리했습니다.',
    status: 'published',
    publishedAt: '2026-11-03',
    updatedAt: '2026-11-03',
    author: '배터리콜',
    postCategories: ['vehicles', 'cost'],
    relatedLinks: [
      { title: '차종별 배터리 교체 안내', url: '/vehicles' },
      { title: '배터리 정보 모아보기', url: '/battery-info' },
      { title: '국산차 배터리 규격 조견표', url: '/battery-spec' },
      { title: '그랜저 세대별 배터리 규격', url: '/vehicles/grandeur' },
      { title: '쏘나타 세대별 배터리 규격', url: '/vehicles/sonata' },
      { title: '싼타페 세대별 배터리 규격', url: '/vehicles/santafe' },
    ],
    sections: [
      {
        title: '브랜드를 보기 전에 확인할 5가지',
        body: '배터리를 바꿔야 할 때 가장 먼저 나오는 질문이 "어느 브랜드가 제일 좋아요?"입니다. 국내에서 많이 보이는 이름은 로케트, 델코, 아트라스BX, 쏠라이트입니다. 로케트는 세방전지, 델코는 클라리오스, 아트라스BX는 한국앤컴퍼니(한국타이어 계열), 쏠라이트는 현대성우가 만듭니다. 그런데 어느 쪽이든 내 차에 맞지 않으면 좋은 배터리가 아닙니다. 브랜드를 보기 전에 아래 5가지부터 확인하세요.',
      },
      {
        title: '1. 내 차에 공회전 제한(오토스탑) 장치가 있나요?',
        body: '신호에서 엔진이 저절로 꺼졌다 켜지는 차는 시동을 아주 자주 겁니다. 이런 차는 AGM 같은 특수 배터리가 맞춰져 있습니다. 가격이 아깝다고 일반형으로 내리면 수명이 빨리 줄 수 있습니다.',
      },
      {
        title: '2. 규격이 맞나요? (크기와 단자 위치)',
        image: '/images/field/field-label-02.webp',
        imageCaption: '배터리 라벨에 규격과 용량이 표시된 모습입니다.',
        imageAlt: '배터리 윗면 라벨에 규격과 용량 표기가 보이는 사진',
        imageWidth: 1200,
        imageHeight: 900,
        body: '배터리는 같은 용량이어도 상자 크기와 +,- 단자 위치가 다릅니다. 폭스바겐이나 BMW 같은 유럽차는 독일식(DIN) 규격을 쓰는 경우가 많습니다. 용량이 조금 더 큰 배터리는 쓸 수 있지만, 크기가 안 들어가면 소용없습니다. 지금 달린 배터리 라벨을 사진으로 찍어 두세요.',
      },
      {
        title: '3. 제조일자는 언제인가요?',
        body: '배터리도 만든 날부터 나이를 먹습니다. 창고에 오래 있던 배터리는 새것이어도 수명이 짧을 수 있습니다. 라벨의 제조일자를 확인하세요.',
      },
      {
        title: '4. 수입차·하이브리드는 배터리 종류부터 확인하세요',
        body: '수입차와 하이브리드 차량은 크기가 같아 보여도 배터리 종류(AGM 등)와 위치가 다른 경우가 많습니다. 차종과 연식을 알려 주시면 맞는 제품을 먼저 확인해 드립니다.',
      },
      {
        title: '5. 자주 방전된다면 배터리만의 문제가 아닐 수 있습니다',
        body: '블랙박스 상시 녹화, 짧은 거리 반복 운전은 방전의 흔한 원인입니다. 배터리만 바꾸고 다시 방전되는 경우가 있으니 사용 습관도 같이 점검하세요.',
      },
      {
        title: '그래서 브랜드 차이는 없나요?',
        body: '한 배터리 재생센터가 2026년 9월에 공개한 비공식 방전 실험(80규격, 40규격)에서는 로케트·델코·쏠라이트 중 쏠라이트가 두 번 모두 가장 오래 버텼습니다. 다만 실험실 조건이 아니고 한 번씩 한 결과라, "이 브랜드가 무조건 낫다"의 근거로 보기는 어렵습니다. 같은 급이라면 제조일자가 신선하고 규격이 맞는 제품이 우선입니다.',
      },
      {
        title: '출장 교체 비용은 무엇에 따라 달라지나요?',
        body: '금액은 차와 상황에 따라 달라서 이 글에서는 숫자를 적지 않습니다. 달라지는 요소는 아래와 같습니다.',
        paragraphs: [
          '금액은 차와 상황에 따라 달라서 이 글에서는 숫자를 적지 않습니다. 달라지는 요소는 아래와 같습니다.',
          '· 배터리 종류: 일반형, AGM, EFB 중 무엇이 맞는 차인가',
          '· 용량과 규격: 크기와 단자 방향이 맞는 제품인가',
          '· 차종: 수입차·하이브리드처럼 전용 배터리가 필요한 차인가',
          '· 출장 거리와 시간대',
          '· 헌 배터리를 반납하는가',
          '차종과 연식, 지금 달린 배터리 라벨을 알려 주시면 해당 조건으로 안내해 드립니다.',
        ],
      },
      {
        title: '배터리콜 출장 교체는 이렇게 진행됩니다',
        image: '/images/field/field-tester-01.webp',
        imageCaption: '배터리 테스터의 집게를 단자에 물려 측정하는 모습입니다.',
        imageAlt: '배터리 단자에 테스터 집게를 물려 측정하는 사진',
        imageWidth: 1200,
        imageHeight: 846,
        body: '위치와 차종을 확인하고 방문합니다.',
        paragraphs: [
          '1. 위치와 차종을 확인하고 방문합니다.',
          '2. 지금 배터리의 전압과 상태를 먼저 측정합니다. 교체가 필요 없으면 그렇게 말씀드립니다.',
          '3. 차에 맞는 규격의 신품으로 교체합니다.',
          '4. 교체 후 시동 전압과 충전 전압이 정상인지 확인하고, 단자를 정리합니다.',
          '5. 헌 배터리를 수거하고 현장에서 결제합니다.',
        ],
      },
      {
        title: '자주 묻는 질문',
        body: 'Q. 용량 큰 배터리를 달아도 되나요?',
        paragraphs: [
          'Q. 용량 큰 배터리를 달아도 되나요?',
          'A. 크기가 맞고 단자 위치가 같으면 약간 큰 용량은 가능합니다. 차에 따라 다르니 먼저 규격을 확인하세요.',
          'Q. 방전된 배터리는 무조건 교체인가요?',
          'A. 충전으로 회복되는 경우도 있지만, 원인(블랙박스, 짧은 운전, 배터리 노후)을 먼저 확인합니다.',
        ],
      },
    ],
  },
  // 2026-12-02 대구 사례 3편·정보 2편 (원본: _협업/assets/batterycall-daegu/guides_new.ts, 문구 수정 금지)
  {
    slug: 'trax-battery-replacement-case',
    category: 'blog',
    tag: '교체 사례 · 쉐보레 트랙스',
    keyword: '트랙스 배터리 교체',
    title: '트랙스 배터리 교체 사례: 기존 GB57820 확인부터 교체 후 측정까지',
    excerpt:
      '쉐보레 트랙스 배터리를 바꾼 현장 사진입니다. 기존 라벨 확인, 분리, 새 배터리 장착, 측정기로 확인하는 순서를 그대로 담았습니다.',
    status: 'published',
    publishedAt: '2026-12-02',
    updatedAt: '2026-12-02',
    author: '배터리콜',
    postCategories: ['vehicles', 'blog'],
    relatedLinks: [
      { title: '배터리 라벨 규격 읽는 법', url: '/guides/battery-spec-code-reading' },
      { title: '국산차 배터리 규격 조견표', url: '/battery-spec' },
      { title: '대구 출장 배터리 교체', url: '/regions/daegu' },
    ],
    sections: [
      {
        title: '어떤 차였나요?',
        ...gimg('case-trax-01', 1200, 900, '흰색 쉐보레 트랙스 뒷모습, 번호판은 가림 처리', '작업한 쉐보레 트랙스입니다. 번호판은 가렸습니다.'),
        body: '흰색 쉐보레 트랙스입니다. 이 차는 보닛을 열면 엔진룸 안 한쪽에 배터리가 있습니다. 작업 장소와 차주 정보는 적지 않습니다.',
      },
      {
        title: '교체 전, 달려 있던 배터리 모습',
        ...gimg('case-trax-02', 900, 1200, '트랙스 엔진룸에 장착된 기존 로케트 배터리', '교체 전 엔진룸에 달려 있던 배터리입니다.'),
        body: '보닛을 열고 먼저 지금 달린 배터리의 라벨과 단자 상태를 봅니다. 바로 새 배터리부터 꺼내지 않습니다.',
      },
      {
        title: '단자는 (-)부터 풉니다',
        ...gimg('case-trax-03', 900, 1200, '장갑 낀 손을 (+) 단자 덮개에 올린 모습, 라벨에 GB 57820·12V 78AH 표기', '분리 전 단자 쪽을 확인하는 모습입니다. 라벨에 GB 57820, 12V 78Ah가 보입니다.'),
        body: '분리할 때는 (-) 단자를 먼저 풀고 (+) 단자를 나중에 풉니다. 공구가 차체에 닿아 불꽃이 튀는 것을 막기 위한 순서입니다. 그다음 고정 브래킷을 풀고 배터리를 들어냅니다.',
      },
      {
        title: '떼어 낸 배터리 라벨: GB 57820',
        ...gimg('case-trax-04', 900, 1200, '바닥에 놓인 기존 배터리, 라벨에 GB 57820 표기', '떼어 낸 기존 배터리입니다. 라벨에 GB 57820이 보입니다.'),
        body: '떼어 낸 배터리는 로케트 제품이고 라벨에 GB 57820, 12V 78Ah가 적혀 있습니다. 57820 같은 다섯 자리 번호는 유럽식(DIN) 규격 번호입니다. 앞자리 5는 100Ah 아래, 다음 두 자리 78은 용량 78Ah를 뜻합니다. 새 배터리도 이 번호와 크기, 단자 방향이 맞는지 보고 고릅니다.',
      },
      {
        title: '빈 자리도 한 번 봅니다',
        ...gimg('case-trax-05', 900, 1200, '배터리를 빼낸 뒤 드러난 빈 배터리 받침대', '배터리를 빼낸 뒤의 받침대입니다.'),
        body: '배터리를 빼면 받침대와 고정 부위가 드러납니다. 새 배터리가 흔들리지 않게 들어갈 자리인지 확인합니다.',
      },
      {
        title: '새 배터리 장착',
        ...gimg('case-trax-06', 900, 1200, '새 로케트 배터리를 자리에 넣고 작업하는 모습', '새 배터리를 자리에 넣고 고정하는 모습입니다.'),
        body: '새 배터리를 같은 자리에 넣고 고정한 뒤, 이번에는 (+) 단자부터 연결하고 (-) 단자를 나중에 연결합니다.',
      },
      {
        title: '교체 후 측정, 그리고 날짜 표시',
        ...gimg('case-trax-07', 900, 1200, '새 배터리 단자에 측정기 집게를 물려 확인하는 모습', '교체한 배터리를 측정기로 확인하는 모습입니다.'),
        body: '마지막으로 배터리 측정기를 단자에 물려 상태를 확인합니다. 측정기 화면에는 14.82V가 보입니다. 이 정도 숫자는 보통 시동이 걸린 상태에서 발전기가 배터리를 충전하는 전압을 볼 때 나옵니다. 새 배터리 윗면에는 교체한 날짜를 적어 두었습니다. 다음에 배터리 나이를 가늠할 때 이 날짜가 기준이 됩니다.',
      },
      {
        title: '트랙스 배터리, 문의할 때 보내 주세요',
        body: '같은 트랙스라도 연식과 사양에 따라 맞는 배터리가 다를 수 있습니다.',
        paragraphs: [
          '같은 트랙스라도 연식과 사양에 따라 맞는 배터리가 다를 수 있습니다. 아래를 문자로 보내 주시면 빠릅니다.',
          '· 연식과 연료(가솔린, 디젤)',
          '· 신호 대기 때 시동이 저절로 꺼지는 기능(오토스탑)이 있는지',
          '· 지금 달린 배터리 라벨 사진',
          '· 차가 있는 곳(지상, 지하 몇 층)',
        ],
      },
    ],
  },
  {
    slug: 'korando-c-battery-replacement-case',
    category: 'blog',
    tag: '교체 사례 · 쌍용 코란도C',
    keyword: '코란도C 배터리',
    title: '코란도C 배터리 교체 사례: GB 90R 라벨과 단자 커버 확인',
    excerpt:
      '쌍용 코란도C 배터리를 바꾼 현장 사진입니다. 라벨의 GB 90R이 무슨 뜻인지, 단자 커버와 고정은 어떻게 푸는지 순서대로 담았습니다.',
    status: 'published',
    publishedAt: '2026-12-02',
    updatedAt: '2026-12-02',
    author: '배터리콜',
    postCategories: ['vehicles', 'blog'],
    relatedLinks: [
      { title: '배터리 라벨 규격 읽는 법', url: '/guides/battery-spec-code-reading' },
      { title: '티볼리 배터리 규격', url: '/vehicles/tivoli' },
      { title: '대구 출장 배터리 교체', url: '/regions/daegu' },
    ],
    sections: [
      {
        title: '어떤 차였나요?',
        ...gimg('case-korando-01', 1200, 900, '흰색 쌍용 코란도C 뒷모습, 번호판은 가림 처리', '작업한 쌍용 코란도C입니다. 번호판은 가렸습니다.'),
        body: '흰색 쌍용 코란도C입니다. 배터리는 보닛 안 엔진룸에 있습니다. 작업 장소와 차주 정보는 적지 않습니다.',
      },
      {
        title: '단자부터 풉니다',
        ...gimg('case-korando-02', 900, 1200, '(+) 단자 덮개를 연 상태에서 장갑 낀 두 손으로 배터리를 다루는 모습', '단자 쪽을 작업하는 모습입니다.'),
        body: '(-) 단자를 먼저 풀고 (+) 단자를 나중에 풉니다. 단자 볼트가 굳어 있으면 무리하게 돌리지 않고 상태를 보며 풉니다.',
      },
      {
        title: '(+) 단자에는 커버가 있습니다',
        ...gimg('case-korando-03', 900, 1200, '커버를 열어 드러난 배터리 플러스 단자와 고정 볼트', '(+) 단자 커버를 연 모습입니다.'),
        body: '(+) 단자는 플라스틱 커버로 덮여 있습니다. 커버를 열어야 단자 볼트가 보입니다. 다시 연결한 뒤에는 커버를 꼭 닫아 둡니다. 금속 공구나 물건이 닿는 것을 막아 주기 때문입니다.',
      },
      {
        title: '라벨의 GB 90R은 무슨 뜻일까요?',
        ...gimg('case-korando-04', 900, 1200, '로케트 GB 90R 라벨이 보이는 배터리의 고정 부위를 공구로 작업하는 모습', 'GB 90R 라벨이 보이는 배터리의 고정 부위를 공구로 작업하는 모습입니다.'),
        body: '사진 속 배터리 라벨에는 로케트 GB 90R이 적혀 있습니다. GB는 제조사가 붙인 제품 표기, 90은 용량 급, R은 단자 방향을 뜻합니다. 새 배터리도 크기와 단자 방향(R)이 같은 것으로 맞춥니다. 방향이 반대인 제품을 넣으면 케이블이 닿지 않거나 연결이 무리해질 수 있습니다.',
      },
      {
        title: '새 배터리를 넣습니다',
        ...gimg('field-work-04', 1200, 900, '장갑 낀 손으로 새 로케트 배터리를 엔진룸 자리에 내려놓는 모습', '새 배터리를 자리에 내려놓는 모습입니다.'),
        body: '새 배터리를 받침대에 맞춰 내려놓고 고정 브래킷을 다시 조입니다. (+) 단자부터 연결하고 (-) 단자를 마지막에 연결합니다.',
      },
      {
        title: '장착 후 측정',
        ...gimg('field-tester-01', 1200, 846, '배터리 단자에 측정기 집게를 물려 확인하는 사진', '교체한 배터리를 측정기로 확인하는 모습입니다.'),
        body: '배터리 측정기로 상태를 확인하고, 단자 커버를 닫은 뒤 시동을 걸어 봅니다.',
      },
      {
        title: '코란도C 배터리, 문의할 때 보내 주세요',
        body: '코란도C는 연식과 엔진에 따라 배터리가 다를 수 있습니다.',
        paragraphs: [
          '코란도C는 연식과 엔진에 따라 배터리가 다를 수 있습니다. 아래를 문자로 보내 주시면 빠릅니다.',
          '· 연식과 연료',
          '· 지금 달린 배터리 라벨 사진(GB 90R처럼 적힌 부분)',
          '· 차가 있는 곳(지상, 지하 몇 층)',
        ],
      },
    ],
  },
  {
    slug: 'truck-battery-replacement-case',
    category: 'blog',
    tag: '교체 사례 · 화물차',
    keyword: '화물차 배터리 교체',
    title: '화물차 배터리 교체 사례: 차체 옆 받침대에 놓인 배터리 2개',
    excerpt:
      '화물차는 배터리가 엔진룸이 아니라 차체 옆 아래에 달린 경우가 있습니다. 배터리 2개가 나란히 놓인 화물차 현장 사진으로 확인할 점을 정리했습니다.',
    status: 'published',
    publishedAt: '2026-12-02',
    updatedAt: '2026-12-02',
    author: '배터리콜',
    postCategories: ['vehicles', 'blog'],
    relatedLinks: [
      { title: '배터리 라벨 규격 읽는 법', url: '/guides/battery-spec-code-reading' },
      { title: '국산차 배터리 규격 조견표', url: '/battery-spec' },
      { title: '대구 출장 배터리 교체', url: '/regions/daegu' },
    ],
    sections: [
      {
        title: '어떤 차였나요?',
        ...gimg('case-truck-01', 1200, 900, '적재함이 있는 흰색 화물차 뒷모습, 글자와 번호판은 가림 처리', '작업한 화물차입니다. 차에 붙은 글자와 번호판은 가렸습니다.'),
        body: '적재함이 있는 화물차입니다. 작업 장소와 차주 정보는 적지 않습니다.',
      },
      {
        title: '배터리가 엔진룸에 없습니다',
        ...gimg('case-truck-02', 900, 1200, '화물차 차체 옆 아래 받침대에 배터리 두 개가 나란히 놓인 모습', '차체 옆 아래 받침대에 배터리 2개가 나란히 놓여 있습니다.'),
        body: '이 화물차는 배터리가 엔진룸이 아니라 차체 옆 아래쪽 받침대에 놓여 있습니다. 배터리 2개가 나란히 있습니다. 그래서 출장 때는 차 옆으로 작업할 공간이 있는지가 중요합니다.',
      },
      {
        title: '배터리가 2개면 둘 다 봅니다',
        ...gimg('field-label-02', 1200, 900, '델코 DF90R 라벨에 710 CCA, 12V, 90Ah가 적힌 배터리', '델코 DF90R 라벨이 보이는 배터리입니다.'),
        body: '24V를 쓰는 중대형 화물차는 12V 배터리 2개를 이어서(직렬) 씁니다. 이런 차는 한 개만 약해져도 시동이 힘들어질 수 있어 두 개 상태를 함께 확인합니다. 사진 속 라벨에는 델코 DF90R, 12V, 90Ah, 710 CCA가 적혀 있습니다.',
      },
      {
        title: '단자와 배선도 같이 봅니다',
        ...gimg('case-truck-03', 900, 1200, '차체 아래 배터리 단자와 연결 배선', '차체 아래쪽 배터리 단자와 배선입니다.'),
        body: '차체 아래쪽은 흙먼지와 물이 튀는 자리입니다. 단자에 녹이나 흰 가루가 끼었는지, 배선이 헐거운지 함께 확인합니다.',
      },
      {
        title: '작업을 마친 배터리 자리',
        ...gimg('case-truck-04', 900, 1200, '작업 뒤 화물차 배터리 받침대와 정리된 배선', '작업을 마친 뒤 배터리 받침대 모습입니다.'),
        body: '배터리를 고정하고 단자를 조인 뒤 배선을 정리합니다. 시동을 걸어 정상인지 확인하고 마무리합니다.',
      },
      {
        title: '화물차 배터리, 문의할 때 보내 주세요',
        body: '화물차는 차종과 톤수에 따라 배터리 개수와 위치가 다릅니다.',
        paragraphs: [
          '화물차는 차종과 톤수에 따라 배터리 개수와 위치가 다릅니다. 아래를 문자로 보내 주시면 빠릅니다.',
          '· 차종과 톤수(예: 1톤, 2.5톤)',
          '· 배터리 위치와 라벨 사진',
          '· 차가 있는 곳(공장 마당, 도로변 등)과 옆 작업 공간',
        ],
      },
    ],
  },
  {
    slug: 'dashcam-parking-mode-battery-drain',
    category: 'battery-info',
    tag: '방전·응급조치',
    keyword: '블랙박스 방전',
    title: '블랙박스 방전, 배터리 바꾸기 전에 확인할 4가지',
    excerpt:
      '주차 녹화를 켜 둔 차가 아침에 시동이 안 걸린다면 배터리만의 문제가 아닐 수 있습니다. 교체 전에 볼 설정과 습관 4가지를 정리했습니다.',
    status: 'published',
    publishedAt: '2026-12-02',
    updatedAt: '2026-12-02',
    author: '배터리콜',
    postCategories: ['emergency'],
    relatedLinks: [
      { title: '방전됐을 때 먼저 확인할 6가지', url: '/guides/car-battery-discharge-first-response' },
      { title: '배터리 교체 시기 신호', url: '/guides/battery-replacement-lifespan-signs' },
      { title: '대구 출장 배터리 교체', url: '/regions/daegu' },
    ],
    sections: [
      {
        title: '왜 블랙박스 때문에 방전될까요?',
        body: '블랙박스 주차 녹화를 켜 두면 시동을 끈 뒤에도 블랙박스가 차 배터리 전기를 씁니다. 차를 오래 세워 두거나 짧은 거리만 타면 쓴 만큼 다시 충전되지 않습니다. 날이 추우면 배터리가 낼 수 있는 힘도 줄어 같은 조건에서도 방전이 더 잘 생깁니다.',
      },
      {
        title: '1. 저전압 차단 설정을 보세요',
        body: '블랙박스에는 보통 배터리 전압이 일정 아래로 내려가면 녹화를 멈추는 저전압 차단 설정이 있습니다. 이 값이 너무 낮게 맞춰져 있으면 시동 걸 힘까지 블랙박스가 써 버립니다. 설정 값은 제품마다 다르니 블랙박스 설명서나 설치한 곳에 확인하세요. 겨울에는 한 단계 높여 두면 시동 걸 힘을 더 남길 수 있습니다.',
      },
      {
        title: '2. 주차 녹화 방식과 시간을 보세요',
        body: '계속 녹화하는 방식보다 충격이 있을 때만 녹화하거나, 녹화 시간을 정해 두는 방식이 전기를 덜 씁니다. 며칠 세워 둘 계획이라면 그동안은 주차 녹화를 꺼 두는 것도 방법입니다.',
      },
      {
        title: '3. 운행 습관을 보세요',
        body: '주말에만 타는 차, 집과 마트만 오가는 짧은 운전이 반복되는 차는 충전이 늘 모자랍니다. 일주일에 한 번은 30분 이상 달려 주면 충전에 도움이 됩니다.',
      },
      {
        title: '4. 배터리 나이를 보세요',
        ...gimg('field-tester-02', 900, 1200, '배터리 단자에 측정기를 연결해 상태를 확인하는 모습', '배터리 측정기로 상태를 확인하는 모습입니다.'),
        body: '오래된 배터리는 같은 설정에서도 버티지 못합니다. 설정과 습관을 바꿨는데도 방전이 반복되면 배터리 상태를 측정해 보는 것이 순서입니다. 측정 결과 아직 쓸 만하면 교체를 권하지 않습니다.',
      },
      {
        title: '블랙박스 보조배터리는?',
        body: '블랙박스 전용 보조배터리를 따로 달면 주차 녹화는 보조배터리 전기로 하고 차 배터리는 아낄 수 있습니다. 설치 비용이 드는 만큼 주차 녹화를 꼭 길게 써야 하는 경우에 맞는 방법입니다.',
      },
      {
        title: '자주 묻는 질문',
        body: 'Q. 블랙박스 때문에 방전됐는데 배터리를 꼭 바꿔야 하나요?',
        paragraphs: [
          'Q. 블랙박스 때문에 방전됐는데 배터리를 꼭 바꿔야 하나요?',
          'A. 한 번 방전됐다고 바로 교체할 필요는 없습니다. 충전 후 측정해 보고, 상태가 떨어졌을 때 교체합니다.',
          'Q. 방전된 채로 며칠 두면 어떻게 되나요?',
          'A. 완전히 방전된 상태로 오래 두면 배터리가 회복하기 어려워질 수 있습니다. 가능한 한 빨리 충전하거나 점검받으세요.',
        ],
      },
    ],
  },
  {
    slug: 'battery-spec-code-reading',
    category: 'battery-info',
    tag: '배터리 정보 · 규격',
    keyword: 'GB57820 DF90R 90R 배터리 규격',
    title: 'GB57820·DF90R·GB 90R, 배터리 라벨 규격 읽는 법',
    excerpt:
      '배터리 라벨의 숫자와 영문은 크기, 용량, 단자 방향을 알려 줍니다. 현장 사진 속 라벨로 읽는 법을 정리했습니다.',
    status: 'published',
    publishedAt: '2026-12-02',
    updatedAt: '2026-12-02',
    author: '배터리콜',
    postCategories: ['vehicles'],
    relatedLinks: [
      { title: '국산차 배터리 규격 조견표', url: '/battery-spec' },
      { title: '자동차 배터리 고르는 법', url: '/guides/car-battery-choice-checklist' },
      { title: '트랙스 배터리 교체 사례', url: '/guides/trax-battery-replacement-case' },
      { title: '코란도C 배터리 교체 사례', url: '/guides/korando-c-battery-replacement-case' },
    ],
    sections: [
      {
        title: '라벨에서 먼저 볼 4가지',
        ...gimg('field-label-02', 1200, 900, '델코 DF90R 라벨에 710 CCA, 12V, 90Ah가 적힌 배터리', '라벨에 규격(DF90R), CCA, 전압, 용량이 적혀 있습니다.'),
        body: '배터리 윗면이나 옆면 라벨에는 규격 번호, 전압(12V), 용량(Ah), CCA가 적혀 있습니다. 사진의 라벨에는 DF90R, 710 CCA, 12V, 90Ah가 보입니다. 이 네 가지만 읽을 줄 알면 맞는 배터리를 고르기 쉬워집니다.',
      },
      {
        title: '숫자+L/R 형태: 90R, 80L, DF90R',
        body: '국산차 라벨에서 볼 수 있는 형태입니다. 앞의 영문은 제조사가 붙이는 제품 표기입니다(로케트 GB, 델코 DF 등). 숫자는 용량 급입니다. 사진의 DF90R 라벨에도 90Ah가 적혀 있습니다. 마지막 L과 R은 단자 방향입니다. 같은 90이라도 L과 R은 단자 위치가 반대라서 서로 바꿔 달 수 없습니다. 지금 달린 배터리와 같은 문자로 맞추세요.',
      },
      {
        title: '다섯 자리 숫자: 57820, 56219, 57412, 60044',
        ...gimg('case-trax-03', 900, 1200, '라벨에 GB 57820, 12V 78AH 표기가 보이는 배터리', '라벨에 GB 57820, 12V 78Ah가 적힌 배터리입니다.'),
        body: '유럽식(DIN) 규격 번호입니다. 첫 자리가 5면 100Ah 아래, 6이면 100Ah 이상입니다. 다음 두 자리가 용량입니다.',
        paragraphs: [
          '유럽식(DIN) 규격 번호입니다. 첫 자리가 5면 100Ah 아래이고 다음 두 자리가 그대로 용량입니다. 첫 자리가 6이면 100Ah 이상이라 100에 다음 두 자리를 더합니다(예: 61017은 110Ah).',
          '· 57820: 78Ah (사진 속 라벨에도 12V 78Ah가 적혀 있습니다)',
          '· 56219: 62Ah',
          '· 57412: 74Ah',
          '· 60044: 100Ah (6 + 00이라 100Ah)',
          '마지막 두 자리는 같은 용량 안에서 크기, 단자 방향, 단자 모양을 나누는 번호입니다. 그래서 용량이 같아도 끝 번호가 다르면 크기가 맞는지 따로 확인해야 합니다.',
        ],
      },
      {
        title: 'AGM70, AGM80: 종류가 먼저 적힌 경우',
        body: 'AGM은 배터리 종류이고 뒤의 숫자는 용량입니다. 신호 대기 때 시동이 저절로 꺼지는 오토스탑 차에 들어갑니다. AGM이 달린 차는 AGM으로 바꾸는 것이 기본입니다. EFB는 일반형과 AGM 사이 등급으로, 오토스탑 차에 들어가기도 합니다. 값이 싸다고 일반형으로 바꾸면 수명이 빨리 줄 수 있습니다.',
      },
      {
        title: 'CCA는 추운 날 시동 힘입니다',
        body: 'CCA는 추운 날 시동을 걸 때 배터리가 한 번에 낼 수 있는 힘을 숫자로 나타낸 것입니다. 같은 규격이면 CCA가 조금 높은 쪽이 겨울 아침에 유리합니다. 다만 크기와 단자 방향이 맞는 것이 먼저입니다.',
      },
      {
        title: '고르는 순서',
        body: '1. 크기와 단자 방향이 맞는가',
        paragraphs: [
          '1. 크기와 단자 방향이 맞는가',
          '2. 종류(일반형, EFB, AGM)가 차에 맞는가',
          '3. 용량과 CCA가 원래 배터리와 같거나 조금 높은가',
          '4. 제조일자가 오래되지 않았는가',
          '헷갈리면 지금 달린 배터리 라벨을 사진으로 찍어 보내 주세요. 맞는 제품을 먼저 확인해 드립니다.',
        ],
      },
    ],
  },
  {
    "slug": "after-jump-start-guide",
    "category": "battery-info",
    "tag": "방전 · 점프 이후",
    "keyword": "자동차배터리점프",
    "title": "자동차 배터리 점프 후 해야 할 일: 얼마나 달리고, 또 방전되면 무엇을 볼까",
    "excerpt": "점프로 시동이 걸린 뒤 바로 끄면 안 되는 이유, 30분 주행이 완충이 아닌 이유, 다음 날 또 방전될 때 무엇을 확인할지 차근차근 정리했습니다.",
    "status": "published",
    "publishedAt": "2026-12-14",
    "updatedAt": "2026-12-14",
    "author": "배터리콜 편집팀",
    "reviewedBy": "배터리콜 안전 검수",
    "postCategories": [
      "emergency"
    ],
    "sections": [
      {
        "title": "점프는 응급 조치, 충전은 주행이 합니다",
        "body": "점프 케이블이나 점프스타터는 방전된 배터리 대신 순간적으로 전기를 보태 시동 모터를 돌리는 도구입니다. 배터리가 다시 채워지는 것은 아닙니다. 시동이 걸린 뒤에는 엔진이 돌면서 발전기가 전기를 만들고, 그 전기로 배터리가 조금씩 충전됩니다. 그래서 점프가 성공한 직후 바로 시동을 끄면 다시 걸리지 않을 수 있습니다. 기아 사용설명서에도 점프 후 일정 시간 시동을 끄지 말라는 취지의 안내가 있습니다. 케이블 분리는 연결의 반대 순서로 하며, 연결 위치는 차마다 다르니 매뉴얼을 따르세요."
      },
      {
        "title": "얼마나 달려야 할까: 30분은 기준일 뿐 완충이 아닙니다",
        "body": "하나로 정해진 공식 시간은 없습니다. 제조사와 차종에 따라 안내가 다르고, 전기차는 계기판에 주행 가능(READY) 표시가 뜬 상태를 유지하라는 식의 별도 절차를 두기도 합니다. 정비 설명에서는 흔히 30분 안팎을 기준으로 이야기하지만, 이는 다음 시동을 위한 최소한의 충전 기회에 가깝습니다. 많이 방전된 배터리는 그 이상 달려도 충분히 차지 않을 수 있고, 이럴 때는 외부 충전기로 충전하거나 배터리 상태를 점검받는 편이 낫다는 설명이 많습니다. 내 차 사용설명서를 먼저 확인하세요."
      },
      {
        "title": "달리는 동안 도움이 되는 습관",
        "body": "속도가 어느 정도 유지되는 길을 끊기지 않게 달리는 것이 막히는 시내를 오가는 것보다 충전에 유리하다는 설명이 여러 곳에 있습니다. 또 처음 한동안은 열선, 히터, 오디오, 휴대폰 충전처럼 꼭 필요하지 않은 전기 장치를 줄이면 배터리로 가는 전기가 늘어납니다. 배터리가 부풀었거나 액체가 새거나 연기·심한 냄새가 나면 점프나 충전을 멈추고 점검을 받으세요. 계기판의 배터리 경고등이 계속 켜져 있다면 방전만의 문제가 아니라 충전 계통 문제일 수 있으니, 무리하게 오래 달리지 말고 안전한 곳에서 점검을 받으세요."
      },
      {
        "title": "다음 날 또 방전된다면 의심할 것들",
        "body": "재방전의 원인은 한 가지로 단정하기 어렵습니다. 먼저 배터리 자체가 오래돼 충전을 붙잡지 못하는 경우가 있습니다. 짧은 거리만 반복해서 타면 쓰는 전기보다 채우는 전기가 적어 충전이 모자랄 수도 있습니다. 발전기나 벨트, 배선 같은 충전 계통에 문제가 있을 때도 점프 후 얼마 못 가 다시 꺼질 수 있습니다. 여기에 시동을 끈 뒤에도 흐르는 소량의 전류, 이른바 암전류가 평소보다 커진 경우도 있습니다. 시계나 경보 장치처럼 차가 원래 쓰는 전류가 있고, 나중에 단 장치가 전기를 계속 끌어 쓰기도 합니다.",
        "image": "/images/field/field-tester-03.webp",
        "imageCaption": "배터리 테스터를 단자에 물려 전압을 확인하는 모습입니다.",
        "imageAlt": "배터리 단자에 테스터 집게를 물리고 화면에 전압이 표시된 모습",
        "imageWidth": 1200,
        "imageHeight": 900
      },
      {
        "title": "블랙박스 상시전원도 확인해 보세요",
        "body": "주차 중에도 녹화하도록 상시전원을 연결한 블랙박스는 시동이 꺼진 뒤에도 배터리를 사용합니다. 블랙박스 제조사 매뉴얼들은 이 경우 배터리가 방전될 수 있다고 안내하고, 전압이 내려가면 녹화를 멈추는 저전압 차단 기능을 쓰도록 권합니다. 겨울이나 배터리 교체 시기가 지났을 때는 차단 기준을 높게 두라는 안내도 있습니다. 반대로 기준을 너무 낮추면 시동 여유가 줄어들 수 있습니다. 다만 블랙박스만 원인이라고 단정하지 마세요. 배터리 노후, 짧은 주행, 추운 날씨도 함께 영향을 줍니다. 원인이 분명하지 않으면 서비스센터나 전문가 점검을 받는 것이 안전합니다."
      },
      {
        "title": "자주 묻는 질문",
        "body": "Q. 점프 후 바로 시동을 끄면 어떻게 되나요? A. 충전이 거의 되지 않은 상태라 다시 시동이 걸리지 않을 수 있습니다. 제조사 매뉴얼에도 일정 시간 시동을 유지하라는 안내가 있으니, 정확한 기준은 내 차 사용설명서를 확인하세요. Q. 30분 달리면 배터리가 다 충전되나요? A. 아닙니다. 30분 안팎은 다음 시동에 필요한 최소한의 충전 기회로 보는 것이 맞습니다. 방전이 심했다면 더 달려도 부족할 수 있어 외부 충전이나 배터리 점검을 고려하세요. Q. 다음 날 또 방전되면 무엇부터 보나요? A. 배터리 노후, 충전 계통, 시동을 끈 뒤에도 전기를 쓰는 장치(블랙박스 상시전원 등)를 차례로 의심해 볼 수 있습니다. 반복된다면 직접 단정하기보다 점검을 받는 것이 좋습니다.",
        "paragraphs": [
          "Q. 점프 후 바로 시동을 끄면 어떻게 되나요?",
          "A. 충전이 거의 되지 않은 상태라 다시 시동이 걸리지 않을 수 있습니다. 제조사 매뉴얼에도 일정 시간 시동을 유지하라는 안내가 있으니, 정확한 기준은 내 차 사용설명서를 확인하세요.",
          "Q. 30분 달리면 배터리가 다 충전되나요?",
          "A. 아닙니다. 30분 안팎은 다음 시동에 필요한 최소한의 충전 기회로 보는 것이 맞습니다. 방전이 심했다면 더 달려도 부족할 수 있어 외부 충전이나 배터리 점검을 고려하세요.",
          "Q. 다음 날 또 방전되면 무엇부터 보나요?",
          "A. 배터리 노후, 충전 계통, 시동을 끈 뒤에도 전기를 쓰는 장치(블랙박스 상시전원 등)를 차례로 의심해 볼 수 있습니다. 반복된다면 직접 단정하기보다 점검을 받는 것이 좋습니다."
        ]
      }
    ],
    "sources": [
      {
        "title": "현대자동차 사용설명서 — 점프 스타트",
        "url": "https://ownersmanual.hyundai.com/full_webhelp/DN8/2026/ko_KR/id30acfcf3cbd.html"
      },
      {
        "title": "기아 사용설명서 — 점프스타트 요령",
        "url": "https://ownersmanual.kia.com/full_webhelp/PUEV/2024/ko_KR/topics/t00522.html"
      }
    ],
    "relatedLinks": [
      {
        "title": "자동차 배터리 방전, 시동이 안 걸릴 때 먼저 확인할 6가지",
        "url": "/guides/car-battery-discharge-first-response"
      },
      {
        "title": "자동차 점프선 연결 순서와 주의할 점",
        "url": "/guides/jump-cable-connection"
      },
      {
        "title": "점프스타터 고르는 법과 안전하게 쓰는 법",
        "url": "/guides/jump-starter-guide"
      },
      {
        "title": "차 시동 안 걸림, 배터리 문제인지 소리와 계기판으로 구분하는 법",
        "url": "/guides/car-wont-start-battery-check"
      },
      {
        "title": "국산차 배터리 규격 조견표",
        "url": "/battery-spec"
      }
    ]
  },
  {
    "slug": "car-wont-start-battery-check",
    "category": "battery-info",
    "tag": "방전 · 원인 구분",
    "keyword": "차시동안걸림",
    "title": "차 시동 안 걸림, 배터리 문제인지 소리와 계기판으로 구분하는 법",
    "excerpt": "시동이 안 걸릴 때 딸깍 소리, 계기판 밝기, 모터가 도는 느낌으로 배터리 문제인지 다른 원인인지 가늠하는 방법과 한계를 차근차근 정리했습니다.",
    "status": "published",
    "publishedAt": "2026-12-14",
    "updatedAt": "2026-12-14",
    "author": "배터리콜 편집팀",
    "reviewedBy": "배터리콜 안전 검수",
    "postCategories": [
      "emergency"
    ],
    "sections": [
      {
        "title": "시동 걸 때 무엇을 보고 들을까",
        "body": "시동을 걸려고 할 때 확인할 것은 세 가지입니다. 첫째, 어떤 소리가 나는가. 둘째, 계기판과 실내등이 얼마나 밝은가. 셋째, 시동 모터가 도는 느낌이 있는가. 안전하게 주차하고 주차 브레이크를 건 뒤 시동 버튼이나 키를 한 번만 돌려 이 세 가지를 기억해 두세요. 여러 번 반복하면 남은 전기까지 줄어 판단이 더 어려워집니다. 점프 연결이나 첫 대응 절차는 기존 방전 대응 가이드를 참고하시고, 여기서는 구분에만 집중하겠습니다."
      },
      {
        "title": "증상별로 의심해 볼 곳",
        "body": "자주 설명되는 경향은 다음과 같습니다. 따다다다 하고 빠르게 여러 번 딸깍거리면서 계기판이나 실내등이 어두우면 배터리 전기가 부족하거나 단자 접촉이 나쁜 경우를 먼저 의심합니다. '딱' 하고 굵은 소리가 한 번 나고 조용해지는데 계기판과 전조등은 밝다면 시동 모터나 그 연결 쪽을 의심합니다. 시동 모터는 평소처럼 힘차게 도는데 엔진이 걸리지 않으면 연료나 점화처럼 시동 계통의 다른 문제일 가능성이 큽니다. 모터가 느리고 힘겹게 돌다 가끔 걸린다면 배터리가 약해졌을 수 있습니다. 아무 소리도 없고 계기판도 꺼져 있다면 완전 방전이나 단자 분리, 퓨즈 같은 연결 문제도 생각해 볼 수 있습니다."
      },
      {
        "title": "소리만으로 확정할 수는 없습니다",
        "body": "위 구분은 어디까지나 가늠하는 요령입니다. 굵은 딸깍 한 번도 약해진 배터리나 접지 불량에서 나올 수 있다는 설명이 있고, 계기판이 켜져 있어도 시동 모터를 돌리는 데 필요한 전기는 따로 충분해야 하므로 밝기만으로 안심할 수도 없습니다. 전조등을 켠 채 시동을 걸 때 불빛이 크게 어두워지면 배터리나 연결 문제를 의심할 수 있다는 설명이 있지만, 이것도 방전을 더 키울 수 있으니 짧게만 보세요. 한두 가지 증상만으로 배터리 교체를 결정하지 말고, 같은 증상이 반복되는지와 점프 후 상태까지 함께 보는 것이 좋습니다."
      },
      {
        "title": "점프로 걸리는지, 걸린 뒤 어떤지 보기",
        "body": "점프로 시동이 걸리면 배터리 방전 쪽일 가능성이 높아집니다. 반대로 점프를 해도 딸깍 소리만 난다면 시동 모터나 연결 쪽을 더 의심하게 됩니다. 점프로 걸렸다가 곧 꺼지거나, 주행 중 배터리 경고등이 켜진다면 배터리만이 아니라 충전 계통도 살펴야 합니다. 단자가 헐겁거나 흰 가루 같은 부식이 보이는 것도 단서가 됩니다. 다만 단자를 만지거나 분리할 때는 시동을 끈 상태에서 매뉴얼을 확인하고 하세요. 배터리가 부풀었거나 액이 새거나 얼어 보이거나, 연기와 냄새가 난다면 점프나 충전을 시도하지 말고 도움을 요청하세요.",
        "image": "/images/field/field-terminal-01.webp",
        "imageCaption": "단자 주변에 부식 가루가 붙어 있는 모습입니다.",
        "imageAlt": "배터리 양극 단자 주변에 황갈색 부식 가루가 붙어 있는 모습",
        "imageWidth": 1200,
        "imageHeight": 900
      },
      {
        "title": "전기차·하이브리드는 해석이 다릅니다",
        "body": "전기차와 하이브리드에는 시동을 거는 시스템용 12V 보조배터리가 있고, 계기판에 주행 가능(READY) 표시가 뜨는지로 시동 여부를 봅니다. 보조배터리가 방전되면 일반 내연기관차에서 흔히 듣는 딸깍 소리조차 나지 않을 수 있다는 설명도 있습니다. 그래서 위의 소리 구분을 그대로 적용하면 틀릴 수 있습니다. 이런 차는 사용설명서의 12V 배터리 관련 절차를 먼저 확인하세요. 한국 제조사 매뉴얼에도 방전 원인이 분명하지 않으면 서비스센터 점검을 권하는 안내가 있으니, 구분이 어렵다면 점검을 의뢰하는 것이 안전합니다."
      },
      {
        "title": "자주 묻는 질문",
        "body": "Q. 딸깍 소리만 나면 배터리 문제인가요? A. 빠르게 여러 번 딸깍거리고 계기판이 어두우면 배터리 쪽을 의심하지만, 굵은 딸깍 한 번이면 시동 모터 쪽도 확인해야 합니다. 소리만으로 확정할 수 없습니다. Q. 시동 모터는 잘 도는데 안 걸리면요? A. 배터리보다 연료나 점화 같은 시동 계통의 다른 문제일 가능성이 큽니다. 이 경우 점프를 반복해도 해결되지 않을 수 있으니 점검을 받아 보세요. Q. 점프로 시동이 걸리면 배터리가 원인인 건가요? A. 배터리나 방전 쪽일 가능성이 높아지지만 그것만으로 단정하긴 어렵습니다. 걸린 뒤 곧 꺼지거나 경고등이 켜지면 충전 계통도 함께 점검하세요.",
        "paragraphs": [
          "Q. 딸깍 소리만 나면 배터리 문제인가요?",
          "A. 빠르게 여러 번 딸깍거리고 계기판이 어두우면 배터리 쪽을 의심하지만, 굵은 딸깍 한 번이면 시동 모터 쪽도 확인해야 합니다. 소리만으로 확정할 수 없습니다.",
          "Q. 시동 모터는 잘 도는데 안 걸리면요?",
          "A. 배터리보다 연료나 점화 같은 시동 계통의 다른 문제일 가능성이 큽니다. 이 경우 점프를 반복해도 해결되지 않을 수 있으니 점검을 받아 보세요.",
          "Q. 점프로 시동이 걸리면 배터리가 원인인 건가요?",
          "A. 배터리나 방전 쪽일 가능성이 높아지지만 그것만으로 단정하긴 어렵습니다. 걸린 뒤 곧 꺼지거나 경고등이 켜지면 충전 계통도 함께 점검하세요."
        ]
      }
    ],
    "sources": [
      {
        "title": "현대자동차 사용설명서 — 점프 스타트",
        "url": "https://ownersmanual.hyundai.com/full_webhelp/DN8/2026/ko_KR/id30acfcf3cbd.html"
      },
      {
        "title": "기아 사용설명서 — 점프스타트 요령",
        "url": "https://ownersmanual.kia.com/full_webhelp/PUEV/2024/ko_KR/topics/t00522.html"
      }
    ],
    "relatedLinks": [
      {
        "title": "자동차 배터리 방전, 시동이 안 걸릴 때 먼저 확인할 6가지",
        "url": "/guides/car-battery-discharge-first-response"
      },
      {
        "title": "자동차 배터리 점프 후 해야 할 일: 얼마나 달리고, 또 방전되면 무엇을 볼까",
        "url": "/guides/after-jump-start-guide"
      },
      {
        "title": "자동차 점프선 연결 순서와 주의할 점",
        "url": "/guides/jump-cable-connection"
      },
      {
        "title": "자동차 배터리 수명 다했을 때 나타나는 전조증상 4가지",
        "url": "/guides/battery-replacement-lifespan-signs"
      },
      {
        "title": "국산차 배터리 규격 조견표",
        "url": "/battery-spec"
      }
    ]
  },
  {
    "slug": "jump-starter-guide",
    "category": "battery-info",
    "tag": "방전 · 점프스타터",
    "keyword": "점프스타터",
    "title": "점프스타터 고르는 법과 안전하게 쓰는 법",
    "excerpt": "점프스타터를 살 때 확인할 것과 연결·보관 요령을 정리했습니다. 암페어 숫자보다 내 엔진 지원 표기와 안전 기능을 먼저 확인하고, 제품과 차량 설명서를 함께 보세요.",
    "status": "published",
    "publishedAt": "2026-12-14",
    "updatedAt": "2026-12-14",
    "author": "배터리콜 편집팀",
    "reviewedBy": "배터리콜 안전 검수",
    "postCategories": [
      "emergency",
      "blog"
    ],
    "sections": [
      {
        "title": "숫자보다 먼저 볼 것: 내 엔진 지원 여부",
        "body": "점프스타터 포장에는 큰 암페어 숫자가 눈에 띄게 적혀 있지만, 이 값은 대부분 아주 짧은 순간의 최대 전류입니다. 숫자만 보고 성능을 줄 세우기는 어렵습니다. 그래서 설명서나 상품 정보에 내 차의 엔진 종류(가솔린, 디젤)와 배기량 범위를 지원한다고 적혀 있는지 먼저 보는 편이 안전합니다. 디젤이나 배기량이 큰 차는 지원 범위를 특히 꼼꼼히 확인하세요. 또 차량 전압이 12V인지 확인해야 합니다. 승용차는 대부분 12V지만 일부 상용차는 24V이고, 전압이 맞지 않는 연결은 배터리 파열 위험이 있습니다.",
        "image": "/images/field/field-truck-01.webp",
        "imageCaption": "화물차 측면에 배터리 두 개가 나란히 달린 모습입니다.",
        "imageAlt": "화물차 측면 배터리함에 배터리 두 개가 나란히 장착된 모습",
        "imageWidth": 1200,
        "imageHeight": 900
      },
      {
        "title": "구매 전 확인할 안전 기능",
        "body": "집게를 거꾸로 꽂았을 때를 막아 주는 역극성 보호, 합선 방지, 과전류·과전압·과열 보호가 있는지 살펴보세요. 이런 기능이 제품마다 다르기 때문에 사양 표에서 직접 확인해야 합니다. 일부 제조사는 북미 안전 규격 인증을 안내하기도 하는데, 국내 인증 여부는 별도로 확인이 필요합니다."
      },
      {
        "title": "사용 순서",
        "body": "1. 변속기를 P에 두고 주차 브레이크를 걸고, 시동·조명·오디오·열선을 모두 끕니다.\n2. 점프스타터의 충전 상태와 케이블 피복, 집게 손상 여부를 확인합니다. 빨강·검정 집게가 서로 닿지 않게 합니다.\n3. 빨강(+) 집게를 차량 설명서가 안내한 양극 단자(또는 점프 단자)에 연결합니다.\n4. 검정(-) 집게는 설명서가 지정한 접지 위치, 또는 배터리에서 떨어진 도색 없는 튼튼한 금속 부분에 연결합니다.\n5. 벨트·팬 같은 움직이는 부품 근처에 집게와 선이 닿지 않게 한 뒤, 전원 스위치가 있는 제품이면 켜고 시동을 겁니다. 안 걸리면 제품이 정한 휴식 시간을 지킨 뒤 다시 시도합니다.\n6. 시동이 걸리면 검정 집게부터, 이어서 빨강 집게를 뗍니다.\n제품마다 연속 시동 시간과 대기 시간이 달라서 숫자는 해당 설명서를 따르세요."
      },
      {
        "title": "시동 이후와 보관",
        "body": "시동이 걸렸다고 문제가 끝난 것은 아닙니다. 차량 설명서가 안내하는 시간만큼 엔진을 유지하고 계기판 경고등을 살펴보세요. 방전이 반복된다면 배터리 수명이나 충전 계통 점검이 필요한 신호일 수 있습니다. 점프스타터 자체도 사용 후 충전해 두어야 다음에 쓸 수 있고, 설명서에 따라 주기적으로 완충해 보관합니다. 리튬이온 제품이므로 한여름 닫힌 차 안은 실내 온도가 크게 올라 위험할 수 있습니다. 소방 기관도 차량 안에 보조배터리류를 두지 말라고 안내합니다. 제조사가 정한 보관 온도 범위를 확인하고, 충전은 부속 충전기로 사람이 있을 때 하세요."
      },
      {
        "title": "이럴 땐 연결하지 마세요",
        "body": "배터리가 부풀었거나 금이 갔거나 액체가 새는 듯하면 점프를 시도하지 말고 긴급출동이나 정비 업체에 문의하세요. 한겨울에 얼었을 가능성이 있는 배터리도 같습니다. 하이브리드·전기차는 12V 보조 배터리 방식이 달라 별도 절차를 안내하는 경우가 있으니 차량 설명서의 점프 허용 여부와 단자 위치를 먼저 확인하세요. 배터리가 트렁크에 있는 차도 엔진룸에 점프용 단자가 따로 있을 수 있습니다. 이 글은 일반 안내이며, 최종 기준은 차량과 제품 설명서입니다."
      },
      {
        "title": "자주 묻는 질문",
        "body": "Q. 몇 A짜리를 사야 하나요? A. 숫자 자체보다 제품이 내 차의 엔진 종류와 배기량을 지원한다고 표기했는지가 우선입니다. 디젤이나 큰 배기량이면 더 꼼꼼히 보세요. Q. 차 안에 계속 두어도 되나요? A. 리튬이온 제품이라 여름철 차 안의 고온은 부담이 됩니다. 제조사가 정한 보관 온도 범위를 확인하고, 가능하면 차 밖에 두세요. Q. 시동이 걸리면 바로 분리해도 되나요? A. 분리 순서는 검정 집게가 먼저, 빨강이 나중입니다. 이후 엔진을 설명서가 안내한 시간 동안 유지하고, 방전이 반복되면 점검을 받으세요.",
        "paragraphs": [
          "Q. 몇 A짜리를 사야 하나요?",
          "A. 숫자 자체보다 제품이 내 차의 엔진 종류와 배기량을 지원한다고 표기했는지가 우선입니다. 디젤이나 큰 배기량이면 더 꼼꼼히 보세요.",
          "Q. 차 안에 계속 두어도 되나요?",
          "A. 리튬이온 제품이라 여름철 차 안의 고온은 부담이 됩니다. 제조사가 정한 보관 온도 범위를 확인하고, 가능하면 차 밖에 두세요.",
          "Q. 시동이 걸리면 바로 분리해도 되나요?",
          "A. 분리 순서는 검정 집게가 먼저, 빨강이 나중입니다. 이후 엔진을 설명서가 안내한 시간 동안 유지하고, 방전이 반복되면 점검을 받으세요."
        ]
      }
    ],
    "sources": [
      {
        "title": "현대자동차 사용설명서 — 12V 배터리 방전 시 점프 스타트 요령",
        "url": "https://ownersmanual.hyundai.com/full_webhelp/CE1/2024/ko_KR/id5fdde9f169f.html"
      },
      {
        "title": "기아 사용설명서 — 점프 케이블의 연결 순서",
        "url": "https://ownersmanual.kia.com/full_webhelp/SP3/2026/ko_KR/topics/t00935.html"
      }
    ],
    "relatedLinks": [
      {
        "title": "자동차 점프선 연결 순서와 주의할 점",
        "url": "/guides/jump-cable-connection"
      },
      {
        "title": "자동차 배터리 충전기 고르는 법과 안전하게 쓰는 순서",
        "url": "/guides/car-battery-charger-guide"
      },
      {
        "title": "자동차 배터리 점프 후 해야 할 일: 얼마나 달리고, 또 방전되면 무엇을 볼까",
        "url": "/guides/after-jump-start-guide"
      },
      {
        "title": "자동차 배터리 방전, 시동이 안 걸릴 때 먼저 확인할 6가지",
        "url": "/guides/car-battery-discharge-first-response"
      },
      {
        "title": "국산차 배터리 규격 조견표",
        "url": "/battery-spec"
      }
    ]
  },
  {
    "slug": "jump-cable-connection",
    "category": "battery-info",
    "tag": "방전 · 점프선",
    "keyword": "자동차점프선",
    "title": "자동차 점프선 연결 순서와 주의할 점",
    "excerpt": "점프선으로 시동을 걸 때의 연결 순서와 분리 순서, 위험한 상황을 정리했습니다. 차종마다 연결 위치가 다를 수 있으니 차량 설명서도 함께 확인하세요.",
    "status": "published",
    "publishedAt": "2026-12-14",
    "updatedAt": "2026-12-14",
    "author": "배터리콜 편집팀",
    "reviewedBy": "배터리콜 안전 검수",
    "postCategories": [
      "emergency"
    ],
    "sections": [
      {
        "title": "시작 전에 점검할 것",
        "body": "먼저 방전된 차의 변속기를 P에 두고 주차 브레이크를 걸어 둡니다. 실내등, 오디오, 열선 같은 전기장치도 모두 끕니다. 도와줄 차나 보조 배터리가 12V인지 확인하세요. 전압이 다르면 배터리 파열이나 폭발 위험이 있다고 제조사 설명서가 경고합니다. 두 차량은 서로 닿지 않도록 간격을 두고, 점프선 피복이나 집게가 손상되지 않았는지도 봅니다."
      },
      {
        "title": "연결 순서",
        "body": "1. 빨강 집게 하나를 방전된 차의 양극(+) 단자에 물립니다. 차종에 따라 배터리 단자가 아니라 엔진룸 퓨즈박스 안의 충전 단자를 안내하기도 합니다.\n2. 빨강 집게의 반대쪽을 도와주는 차(또는 보조 배터리)의 양극(+)에 연결합니다.\n3. 검정 집게 하나를 도와주는 쪽의 음극(-)에 연결합니다.\n4. 검정 집게의 반대쪽은 방전된 차의 설명서가 지정한 음극 충전 단자, 또는 배터리에서 떨어진 도색 없는 튼튼한 금속(차체 접지)에 연결합니다.\n5. 도와주는 차의 시동을 걸고 잠시 기다린 뒤 방전된 차의 시동을 겁니다.\n극성(+, -)과 순서를 한 번 더 확인하고 진행하세요.",
        "image": "/images/field/field-work-09.webp",
        "imageCaption": "장갑을 낀 손으로 엔진룸의 배터리 쪽을 작업하는 모습입니다.",
        "imageAlt": "장갑을 낀 두 손이 엔진룸 배터리 부근에서 작업하고 양극 단자 덮개가 열려 있는 모습",
        "imageWidth": 1200,
        "imageHeight": 900
      },
      {
        "title": "검정 집게를 금속에 다는 이유",
        "body": "방전 차 배터리의 음극 단자에 검정 집게를 바로 물리는 방식은 여러 설명서가 권하지 않습니다. 충전 중인 배터리 주변에는 가연성 가스가 생길 수 있고, 마지막 연결에서 튀는 불꽃이 그 가스 근처에서 생기면 위험하기 때문입니다. 그래서 배터리에서 떨어진 곳의 접지를 쓰라고 안내합니다. 다만 일부 차종은 전용 음극 충전 단자를 따로 두므로, 최종 기준은 내 차 설명서의 지정 위치입니다."
      },
      {
        "title": "분리 순서와 시동 이후",
        "body": "시동이 걸리면 연결의 반대 순서로 뗍니다. 먼저 검정 집게(접지 쪽 → 도와주는 쪽)를 분리하고, 이어서 빨강 집게(도와주는 쪽 → 방전 차)를 분리합니다. 분리하는 동안에도 양쪽 집게가 서로 닿지 않게 하세요. 이후에는 설명서가 안내한 시간만큼 시동을 유지하며 상태를 보세요. 같은 증상이 다시 나타나면 배터리 수명이나 충전 계통 점검이 필요할 수 있습니다."
      },
      {
        "title": "안전 주의와 예외",
        "body": "빨강과 검정 집게가 서로 닿거나 지정 위치 외에 닿으면 불꽃이 튈 수 있습니다. 시동이 걸릴 때 벨트나 팬 같은 움직이는 부품에 집게와 선이 걸리지 않게 하세요. 배터리가 부풀었거나 금이 갔거나 얼었을 가능성이 있다면 연결하지 말고 긴급출동이나 정비 업체에 문의합니다. 배터리액이 피부나 눈에 닿으면 깨끗한 물로 충분히 씻고 진료를 받으세요.\n\n하이브리드 차량으로 다른 차를 점프하지 말라는 안내가 있고, 하이브리드·전기차가 방전된 경우의 절차도 차종별로 다릅니다. 배터리가 트렁크에 있는 차도 엔진룸의 점프 단자를 쓰도록 한 사례가 있습니다. AGM 배터리 차량을 포함해 모든 차는 차량 설명서 절차를 먼저 확인하고, 자신 없다면 전문가의 도움을 받으세요."
      },
      {
        "title": "자주 묻는 질문",
        "body": "Q. 빨강이 먼저인가요, 검정이 먼저인가요? A. 연결할 때는 빨강(+)부터, 분리할 때는 검정(-)부터 합니다. Q. 검정 집게는 어디에 다나요? A. 차량 설명서가 지정한 음극 단자나 접지 위치입니다. 없으면 배터리에서 떨어진 도색 없는 튼튼한 금속을 씁니다. Q. 배터리가 트렁크에 있으면 어떻게 하나요? A. 엔진룸에 점프용 단자가 있는 차가 있으니 설명서에서 위치를 확인하세요.",
        "paragraphs": [
          "Q. 빨강이 먼저인가요, 검정이 먼저인가요?",
          "A. 연결할 때는 빨강(+)부터, 분리할 때는 검정(-)부터 합니다.",
          "Q. 검정 집게는 어디에 다나요?",
          "A. 차량 설명서가 지정한 음극 단자나 접지 위치입니다. 없으면 배터리에서 떨어진 도색 없는 튼튼한 금속을 씁니다.",
          "Q. 배터리가 트렁크에 있으면 어떻게 하나요?",
          "A. 엔진룸에 점프용 단자가 있는 차가 있으니 설명서에서 위치를 확인하세요."
        ]
      }
    ],
    "sources": [
      {
        "title": "기아 사용설명서 — 점프 케이블의 연결 순서",
        "url": "https://ownersmanual.kia.com/full_webhelp/SP3/2026/ko_KR/topics/t00935.html"
      },
      {
        "title": "현대자동차 사용설명서 — 점프 스타트",
        "url": "https://ownersmanual.hyundai.com/full_webhelp/DN8/2026/ko_KR/id30acfcf3cbd.html"
      },
      {
        "title": "KG모빌리티 사용설명서(PDF)",
        "url": "https://m.kg-mobility.com/kr/service/manual/__icsFiles/afieldfile/2024/08/20/05.pdf"
      }
    ],
    "relatedLinks": [
      {
        "title": "점프스타터 고르는 법과 안전하게 쓰는 법",
        "url": "/guides/jump-starter-guide"
      },
      {
        "title": "자동차 배터리 점프 후 해야 할 일: 얼마나 달리고, 또 방전되면 무엇을 볼까",
        "url": "/guides/after-jump-start-guide"
      },
      {
        "title": "차 시동 안 걸림, 배터리 문제인지 소리와 계기판으로 구분하는 법",
        "url": "/guides/car-wont-start-battery-check"
      },
      {
        "title": "자동차 배터리 방전, 시동이 안 걸릴 때 먼저 확인할 6가지",
        "url": "/guides/car-battery-discharge-first-response"
      },
      {
        "title": "국산차 배터리 규격 조견표",
        "url": "/battery-spec"
      }
    ]
  },
  {
    "slug": "car-battery-charger-guide",
    "category": "battery-info",
    "tag": "배터리 관리 · 충전기",
    "keyword": "자동차배터리충전기",
    "title": "자동차 배터리 충전기 고르는 법과 안전하게 쓰는 순서",
    "excerpt": "자동차 배터리 충전기를 고를 때 확인할 점, AGM 배터리용 모드, 연결 순서와 환기·불꽃 주의 같은 안전 수칙을 차례대로 알기 쉽게 정리했습니다.",
    "status": "published",
    "publishedAt": "2026-12-14",
    "updatedAt": "2026-12-14",
    "author": "배터리콜 편집팀",
    "reviewedBy": "배터리콜 안전 검수",
    "postCategories": [
      "blog"
    ],
    "sections": [
      {
        "title": "충전기를 고르기 전에 확인할 것",
        "body": "먼저 내 차 배터리가 일반(습식)인지, EFB인지, AGM인지 라벨로 확인합니다. 현대·기아 사용설명서는 AGM 배터리에는 AGM용으로 개발된 완전 자동 충전기를 쓰도록 안내합니다. 충전기 중에는 모드를 고를 수 있는 제품이 있는데, 일반 배터리용 모드와 AGM 모드가 나뉘어 있으니 배터리 종류에 맞는 모드를 선택해야 합니다. 오토스탑 차의 EFB·AGM 배터리는 충전기가 적합한지 충전기 사용설명서에서 확인하세요. 또 충전기 출력이 12V 배터리와 맞는지도 봅니다. 충전기 사용설명서의 안전 지침도 구입 전후에 꼭 읽어 보세요."
      },
      {
        "title": "충전 전 준비와 연결 순서",
        "body": "시동을 끄고 라이트, 오디오 같은 전장품을 모두 끕니다. 충전기는 전원 플러그를 꽂기 전에 배터리에 먼저 연결합니다. 빨간 클램프(+)를 먼저, 검정 클램프(-)를 나중에 물립니다. 충전이 끝나면 충전기 전원을 끈 뒤 검정, 빨강 순서로 분리합니다. 두 클램프가 서로 닿지 않게 주의하세요. 차에 연결한 채 충전할 때는 차종에 따라 엔진룸의 점프 단자와 차체 금속부를 쓰라고 안내하기도 하고, 배터리에 직접 연결하지 말라는 차도 있습니다. 해당 차의 사용설명서 방식을 따르세요. 클램프를 물릴 때는 배터리 단자와 클램프가 헐겁지 않게 단단히 고정되었는지도 확인합니다."
      },
      {
        "title": "안전하게 충전하려면",
        "body": "충전 중에는 폭발성이 있는 가스가 나올 수 있습니다. 그래서 야외나 통풍이 잘되는 곳에서 충전하고, 문을 닫은 밀폐된 공간은 피하세요. 불꽃과 흡연은 금지이고, 눈 보호구를 착용하는 것이 좋습니다. 충전기를 배터리 바로 위에 올려두지 말고, 연결이나 분리는 충전기 전원이 꺼진 상태에서 하세요. 얼어붙은 배터리는 충전하지 않습니다. 충전 중 배터리가 심하게 끓는 듯하거나 뜨거워지면 충전을 멈추거나 충전 전류를 낮추고 점검을 받으세요."
      },
      {
        "title": "완충과 충전량은 어떻게 알까",
        "body": "충전 상태를 표시등으로 보여주는 충전기가 있지만 표시 방식은 제품마다 다릅니다. 그래서 완충 여부는 충전기 사용설명서의 표시 안내를 기준으로 판단하세요. 충전에 걸리는 양은 배터리 용량, 방전된 정도, 충전기 전류에 따라 달라서 일률적으로 말하기 어렵습니다. 제품 지침을 따르는 것이 가장 정확합니다. 충전을 마친 뒤에도 시동이 약하거나 전장품이 불안정하면 배터리 상태 점검을 받아 보세요."
      },
      {
        "title": "충전으로 해결되지 않을 때",
        "body": "충전을 해도 금방 다시 방전되거나 시동이 계속 불안하다면 배터리 수명이 다했을 수 있습니다. 직접 충전이 부담스럽거나 차종별 연결 방법이 확실하지 않을 때는 무리하지 말고 정비업체나 배터리콜에 상담하세요. 교체가 필요하면 AGM 차는 AGM으로, 같은 사양으로 맞추는 것이 기본입니다."
      },
      {
        "title": "자주 묻는 질문",
        "body": "Q. AGM 배터리용 충전기가 따로 있나요? A. AGM 대응 표기가 있는 충전기나 AGM 모드가 있는 제품을 쓰세요. 현대·기아 매뉴얼도 AGM에는 AGM용 완전 자동 충전기를 안내합니다. Q. 차에 연결한 채로 충전해도 되나요? A. 전장품을 모두 끄고 차량 사용설명서에 나온 방식으로 연결해야 합니다. 차종마다 연결 위치와 단자 분리 여부가 다릅니다. Q. 충전기는 어디에 두고 쓰나요? A. 환기가 잘되는 곳에서 배터리 바로 위가 아닌 옆이나 떨어진 곳에 두고, 불꽃은 멀리하세요.",
        "paragraphs": [
          "Q. AGM 배터리용 충전기가 따로 있나요?",
          "A. AGM 대응 표기가 있는 충전기나 AGM 모드가 있는 제품을 쓰세요. 현대·기아 매뉴얼도 AGM에는 AGM용 완전 자동 충전기를 안내합니다.",
          "Q. 차에 연결한 채로 충전해도 되나요?",
          "A. 전장품을 모두 끄고 차량 사용설명서에 나온 방식으로 연결해야 합니다. 차종마다 연결 위치와 단자 분리 여부가 다릅니다.",
          "Q. 충전기는 어디에 두고 쓰나요?",
          "A. 환기가 잘되는 곳에서 배터리 바로 위가 아닌 옆이나 떨어진 곳에 두고, 불꽃은 멀리하세요."
        ]
      }
    ],
    "sources": [
      {
        "title": "현대자동차 사용설명서(영문) — Battery recharging",
        "url": "https://ownersmanual.hyundai.com/full_webhelp/NX4a/2026/en_US/id52d97aab92f.html"
      }
    ],
    "relatedLinks": [
      {
        "title": "자동차 배터리 수명 다했을 때 나타나는 전조증상 4가지",
        "url": "/guides/battery-replacement-lifespan-signs"
      },
      {
        "title": "자동차 배터리 방전, 시동이 안 걸릴 때 먼저 확인할 6가지",
        "url": "/guides/car-battery-discharge-first-response"
      },
      {
        "title": "배터리터미널, 하얀 가루가 꼈는데 배터리를 갈아야 할까?",
        "url": "/guides/battery-terminal-corrosion-check"
      },
      {
        "title": "겨울철 자동차 배터리 방전 예방과 관리 팁 5가지",
        "url": "/guides/winter-battery-care-tips"
      },
      {
        "title": "국산차 배터리 규격 조견표",
        "url": "/battery-spec"
      }
    ]
  },
];

/** 공개일이 지난 가이드만. PURE 표시는 브라우저 번들에 글 본문이 실리지 않게 한다. */
export const guides: Guide[] = /* @__PURE__ */ [...allGuides, ...scheduledGuides].filter(isReleased);

/** 아직 공개 전이거나 없는 차종·가이드로 가는 링크를 걸러낸다. */
export const isLiveLink = (url: string) => {
  const m = url.match(/^\/(vehicles|guides)\/([^/?#]+)/);
  if (!m) return true;
  return (m[1] === 'vehicles' ? vehicles : guides).some((x) => x.slug === m[2]);
};
export const faqs = [
  {
    q: '문자 문의할 때 무엇이 필요한가요?',
    a: '차종과 연식만 필수로 입력해 주세요. 증상은 해당 항목을 체크하고, 배터리 사진과 차량 경고등 사진은 준비된 경우 문자 앱에서 첨부하면 됩니다. 작업자가 출장 전에 차량 정보와 사진을 확인합니다.',
  },
  {
    q: '출장 배터리 교체 비용은 어떻게 정해지나요?',
    a: '제품 규격, 차량별 작업 항목, 이동 거리와 주차 환경 등의 조건을 확인해야 합니다. 상담에서 제품·출장·장착·추가 작업을 포함한 총비용을 확인하세요.',
  },
  {
    q: '지하주차장에서도 교체할 수 있나요?',
    a: '진입 높이와 주차 공간, 현장 작업 조건을 먼저 확인해야 합니다. 지하 층수와 출입 제한 여부를 상담 시 알려주세요.',
  },
  {
    q: '방전되면 무조건 배터리를 바꿔야 하나요?',
    a: '방전 증상만으로 교체를 확정할 수 없습니다. 사용 이력과 배터리 상태, 충전 계통 점검 등을 바탕으로 필요한 조치를 안내받으세요.',
  },
  {
    q: '지금 바로 출장 예약이 가능한가요?',
    a: '상담과 접수는 24시간 받습니다. 방문 가능 여부와 시간은 차량 위치와 작업 상황에 따라 달라 접수 뒤 안내합니다. 운영 지역은 대구·구미·칠곡·경산이며 수도권은 파트너 준비 중입니다.',
  },
];
export const serviceSteps = [
  {
    title: '체크하고 문자 보내기',
    text: '차종·연식과 증상을 적고, 준비한 사진을 첨부해요.',
  },
  {
    title: '출장 전 작업자 확인',
    text: '차량 정보 확인 후 제품·총비용·방문 일정을 안내해요.',
  },
  {
    title: '방문 교체 · 상태 확인',
    text: '안내받은 내용으로 교체하고 시동 상태를 확인해요.',
  },
];

export interface RegionKeywordData {
  regionSlug: string;
  regionName: string;
  areaName: string;
  targetKeyword: string;
  keywords: string[];
  headline: string;
  subheadline: string;
  eta: string;
  parkingTips: string;
  environmentCheck: string[];
  faqs: { q: string; a: string }[];
}

// 라우트·내부링크·사이트맵에 쓰이는 지역 목록: 보류(hold) 권역 + 레지스트리 published=true 지역만
export const regions: Region[] = regionPages.filter(
  (r) => r.hold || isRegionPublished(r.slug),
);
export const holdRegions = regions.filter((r) => r.hold);
export const operatingRegions = regions.filter((r) => !r.hold);
export const isHoldRegion = (slug?: string) =>
  !!slug && holdRegions.some((r) => r.slug === slug);
export const operatingRegionLine = operatingRegions
  .map((r) => r.name)
  .join('·');

export function getRegionKeywordData(
  regionSlug: string,
  areaName?: string,
): RegionKeywordData {
  const r = holdRegions.find((x) => x.slug === regionSlug) || holdRegions[0];
  const area = areaName && r.areas.includes(areaName) ? areaName : r.areas[0];
  return {
    regionSlug: r.slug,
    regionName: r.name,
    areaName: area,
    targetKeyword: `${area} 출장 배터리 교체`,
    keywords: [
      `${area} 출장 배터리 교체`,
      `${area} 자동차 배터리 방전`,
      `${area} 지하주차장 배터리 교체`,
    ],
    headline: `${area} 출장 배터리 교체, 현재는 파트너 준비 중입니다`,
    subheadline: `${r.name} ${area}는 현재 운영 지역이 아닙니다. 운영 지역은 ${operatingRegionLine}이며, 수도권은 파트너 준비 중입니다.`,
    eta: '방문 가능 시간은 파트너 입점 후 안내합니다.',
    parkingTips: `${area} 지역 아파트 및 빌라 지하주차장은 층수와 차단기 등록 여부에 따라 작업 조건이 달라집니다.`,
    environmentCheck: [
      `${area} 아파트 및 오피스텔 지하주차장 진입 가능 여부`,
      '보닛 오픈 및 작업용 공구 확보를 위한 최소 측면 공간',
      '경사로 또는 기계식 주차 시 안전한 평지 이동 후 작업 권장',
    ],
    faqs: [
      {
        q: `${area}에서 지금 출장 배터리 교체를 받을 수 있나요?`,
        a: `현재 운영 지역은 ${operatingRegionLine}입니다. ${r.name} 지역은 파트너를 준비 중이라 방문 일정을 안내해 드리기 어렵습니다.`,
      },
      {
        q: `${area}에 서비스가 열리면 어떻게 알 수 있나요?`,
        a: `파트너 입점이 확정되면 이 페이지와 지역별 안내에 운영 시작을 먼저 알려드립니다.`,
      },
    ],
  };
}
