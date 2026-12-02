import Link from '@/components/site/site-link';
import { CtaPair } from '@/components/site/cta';

// 초·중·말 CTA (사장님 지시 2026-12-02). 문구는 _협업/assets/batterycall-daegu/stage-cta.md 그대로, 수정 금지.
// data-track = `{kind}_cta_{stage}` + (지역 페이지면 `_{지역 slug}` 접미). 버튼은 CtaPair 재사용(지역 번호 자동).
type Stage = 'top' | 'mid' | 'end';
type Kind = 'hub' | 'region' | 'guide';

export function StageCta({
  stage,
  kind,
  place = '',
  track = '',
  contactRegion = '',
}: {
  stage: Stage;
  kind: Kind;
  /** 화면에 쓰는 이름 (예: 코란도, 대구 수성구, 구미) */
  place?: string;
  /** data-track 접미 (예: daegu, daegu_suseong-gu) */
  track?: string;
  /** 말(end) 단계 '문의 내용 작성' 링크의 region 값 (지역 페이지만) */
  contactRegion?: string;
}) {
  const position = `${kind}_cta_${stage}${track ? `_${track}` : ''}`;

  if (stage === 'end') {
    const regionLine =
      kind === 'region' ? `${place} 출장 배터리 교체` : '대구 · 구미 · 칠곡 · 경산 출장';
    return (
      <section className="stage-cta-end" aria-label="배터리콜 상담">
        <div className="stage-cta-end-inner">
          <p className="stage-cta-eyebrow">대구 경북 베스트 출장배터리 &apos;배터리콜&apos;</p>
          <p className="stage-cta-statement">
            신속한 배터리 교체로 &apos;당신의 차, 당신의 시간&apos;을 아껴 드립니다.
          </p>
          <p className="stage-cta-region">{regionLine}</p>
          <div className="stage-cta-actions">
            <CtaPair position={position} />
            {kind === 'region' && contactRegion ? (
              <Link className="stage-cta-form-link" href={`/contact?region=${contactRegion}`}>
                문의 내용 작성하기
              </Link>
            ) : null}
          </div>
        </div>
      </section>
    );
  }

  if (stage === 'mid') {
    return (
      <aside className="stage-cta" aria-label="상담 준비">
        <p className="stage-cta-title">헷갈리면 이 세 가지만 보내 주세요</p>
        <ul className="stage-cta-list">
          <li>차종과 연식</li>
          <li>지금 달린 배터리 라벨 사진</li>
          <li>차가 있는 곳(지상, 지하 몇 층)</li>
        </ul>
        <CtaPair position={position} />
      </aside>
    );
  }

  const title =
    kind === 'hub'
      ? `${place} 배터리, 라벨 사진 한 장이면 맞는 규격부터 알려 드립니다.`
      : `${place}에서 시동이 안 걸리나요?`;
  const sub =
    kind === 'hub'
      ? '차종·연식과 라벨 사진을 문자로 보내 주세요.'
      : '차가 있는 곳과 차종만 알려 주세요. 측정해 보고 필요할 때만 교체합니다.';
  return (
    <aside className="stage-cta" aria-label="빠른 상담">
      <p className="stage-cta-title">{title}</p>
      <p className="stage-cta-sub">{sub}</p>
      <CtaPair position={position} />
    </aside>
  );
}
