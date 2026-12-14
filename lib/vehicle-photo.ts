// 홈 카드용 실사 사진(public/media/vehicles)이 있는 차종. 나머지는 차종 허브 이미지(public/images/vehicles)를 쓴다.
const HOME_CAR_PHOTOS = new Set(['avante', 'bmw-5', 'g80', 'grandeur', 'k5', 'sorento', 'sportage']);

// 차종 전용 사진이 없어 현장 사진을 쓰는 차종(허브 대표 사진과 같은 파일)
const FIELD_PHOTOS: Record<string, string> = {
  'korando': '/images/field/case-korando-01.webp',
  'accent': '/images/field/field-work-01.webp',
  'actyon': '/images/field/field-work-02.webp',
  'aslan': '/images/field/field-work-03.webp',
  'aveo': '/images/field/field-work-04.webp',
  'captiva': '/images/field/field-tester-01.webp',
  'carens': '/images/field/field-label-01.webp',
  'chairman': '/images/field/field-label-02.webp',
  'cruze': '/images/field/field-work-01.webp',
  'damas': '/images/field/field-work-02.webp',
  'eq900': '/images/field/field-work-03.webp',
  'equinox': '/images/field/field-work-04.webp',
  'equus': '/images/field/field-tester-01.webp',
  'forte': '/images/field/field-label-01.webp',
  'g70': '/images/field/field-label-02.webp',
  'g90': '/images/field/field-work-01.webp',
  'gv70': '/images/field/field-work-02.webp',
  'gv80': '/images/field/field-work-03.webp',
  'i30': '/images/field/field-work-04.webp',
  'i40': '/images/field/field-tester-01.webp',
  'k8': '/images/field/field-label-01.webp',
  'kona': '/images/field/field-label-02.webp',
  'korando-turismo': '/images/field/field-work-01.webp',
  'labo': '/images/field/field-work-02.webp',
  'malibu': '/images/field/field-work-03.webp',
  'matiz': '/images/field/field-work-04.webp',
  'maxcruz': '/images/field/field-tester-01.webp',
  'opirus': '/images/field/field-label-02.webp',
  'orlando': '/images/field/field-work-01.webp',
  'pride': '/images/field/field-work-02.webp',
  'qm3': '/images/field/field-work-03.webp',
  'qm6': '/images/field/field-work-04.webp',
  'rexton-sports': '/images/field/field-tester-01.webp',
  'rexton': '/images/field/field-label-01.webp',
  'seltos': '/images/field/field-label-02.webp',
  'sm6': '/images/field/field-work-01.webp',
  'soul': '/images/field/field-work-02.webp',
  'staria': '/images/field/field-work-03.webp',
  'stinger': '/images/field/field-work-04.webp',
  'stonic': '/images/field/field-tester-01.webp',
  'torres': '/images/field/field-label-01.webp',
  'trailblazer': '/images/field/field-label-02.webp',
  'trax': '/images/field/field-work-01.webp',
  'veloster': '/images/field/field-work-02.webp',
  'venue': '/images/field/field-work-03.webp',
  'xm3': '/images/field/field-work-04.webp',
};

export const vehiclePhoto = (slug: string) =>
  HOME_CAR_PHOTOS.has(slug)
    ? `/media/vehicles/${slug}.webp`
    : (FIELD_PHOTOS[slug] ?? `/images/vehicles/${slug}.webp`);
