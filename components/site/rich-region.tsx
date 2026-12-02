import Link from '@/components/site/site-link';
import { guides, vehicles } from '@/lib/content';
import type { DaeguGu } from '@/lib/daegu-gu';
import { FieldPhotos } from '@/components/site/field-photos';
import { CtaPair } from '@/components/site/cta';
import { StageCta } from '@/components/site/stage-cta';
import { Crumb, PageIntro, GuideCard, Steps } from '@/components/site/shared';
import { MapPin, ShieldAlert, HelpCircle, CheckCircle2 } from 'lucide-react';

// 운영 지역 페이지 하단 가이드 카드: 공개 글 중 지정한 3편만 (사장님 지시 2026-12-02)
export const regionGuideSlugs = [
  'dashcam-parking-mode-battery-drain',
  'battery-spec-code-reading',
  'car-battery-discharge-first-response',
];
export function RegionGuideCards() {
  const list = regionGuideSlugs.flatMap((s) =>
    guides.filter((g) => g.slug === s && g.status === 'published'),
  );
  if (!list.length) return null;
  return (
    <div className="guide-grid two mt-8">
      {list.map((g) => (
        <GuideCard key={g.slug} guide={g} />
      ))}
    </div>
  );
}

// 구·군 페이지와 구미 보강 페이지가 함께 쓰는 레이아웃 (데이터: lib/daegu-gu.ts)
export function RichRegion({
  data,
  displayName,
  crumbs,
  sidebarPosition,
  track,
  contactRegion,
  sideLinks,
}: {
  data: DaeguGu;
  /** H1·문구에 쓰는 이름 (예: 대구 수성구, 구미) */
  displayName: string;
  crumbs: { label: string; href?: string }[];
  sidebarPosition: string;
  /** 초·중·말 CTA data-track 접미 */
  track: string;
  contactRegion: string;
  sideLinks: { title: string; links: { label: string; href: string }[] }[];
}) {
  const hubs = data.hubs.flatMap((slug) => vehicles.filter((v) => v.slug === slug));
  return (
    <main id="main">
      <div className="wrap">
        <Crumb items={crumbs} />
        <PageIntro title={`${displayName} 출장 배터리 교체`} description={data.summary} />
        <StageCta stage="top" kind="region" place={displayName} track={track} />

        <section className="region-pseo" aria-label={`${displayName} 안내`} data-reveal>
          <div className="region-pseo-main">
            <h2>{data.name} 주요 동·읍면</h2>
            <div className="gu-chips">
              {data.areas.map((a) => (
                <span key={a}>{a}</span>
              ))}
            </div>

            <h3 className="font-bold text-ink mt-6 mb-2">출장 위치 예시</h3>
            <ul className="space-y-1.5 text-sm text-ink">
              {data.places.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <MapPin size={14} className="text-green-700 shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="region-feature-box mt-4">
              <div className="flex items-center gap-2 mb-1 text-ink">
                <ShieldAlert size={16} className="text-green-700" />
                <strong>주차·작업 환경</strong>
              </div>
              <p>{data.parking}</p>
            </div>

            <div className="environment-checklist mt-4">
              <h4 className="font-bold text-sm text-ink mb-2">문의 때 알려 주시면 좋은 것</h4>
              <ul className="space-y-1.5 text-sm text-ink">
                {data.checks.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 size={14} className="text-green-700 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <StageCta stage="mid" kind="region" place={displayName} track={track} />

            <FieldPhotos photos={data.photos} />

            <div className="region-faq-section mt-8">
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <HelpCircle size={18} className="text-green-700" />
                {displayName} 자주 묻는 질문
              </h3>
              <div className="space-y-4">
                {data.faqs.map((faq) => (
                  <div key={faq.q} className="p-4 bg-white rounded-xl">
                    <strong className="block text-sm text-ink mb-1.5">Q. {faq.q}</strong>
                    <p className="text-sm text-ink leading-relaxed m-0">{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <aside className="region-pseo-sidebar">
            <div className="region-cta-card">
              <h3>
                {displayName}에서<br />
                시동이 안 걸리시나요?
              </h3>
              <p>차량 위치와 주차 환경을 알려주시면 방문 가능 여부를 안내합니다.</p>
              <CtaPair position={sidebarPosition} />
              <Link
                className="btn lime full text-center flex items-center justify-center gap-2 font-bold mt-2"
                href={`/contact?region=${contactRegion}`}
              >
                문의 내용 작성하기
              </Link>
            </div>
            <div className="region-keywords p-4 rounded-2xl text-sm text-sub leading-relaxed">
              <strong className="block text-ink mb-1">관련 검색 키워드</strong>
              <div className="flex flex-wrap gap-1.5 mt-2">
                {data.keywords.map((kw) => (
                  <span key={kw} className="px-2 py-1 bg-white rounded text-ink text-sm">
                    {kw}
                  </span>
                ))}
              </div>
            </div>
            {hubs.length ? (
              <div className="region-keywords p-4 rounded-2xl text-sm text-sub leading-relaxed">
                <strong className="block text-ink mb-1">차종별 배터리 안내</strong>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {hubs.map((v) => (
                    <Link key={v.slug} href={`/vehicles/${v.slug}`} className="px-2 py-1 bg-white rounded text-ink text-sm">
                      {v.name} 배터리 규격 보기
                    </Link>
                  ))}
                  <Link href="/battery-spec" className="px-2 py-1 bg-white rounded text-ink text-sm">
                    전체 차종 규격 조견표
                  </Link>
                </div>
              </div>
            ) : null}
            {sideLinks.map((box) => (
              <div key={box.title} className="region-keywords p-4 rounded-2xl text-sm text-sub leading-relaxed">
                <strong className="block text-ink mb-1">{box.title}</strong>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {box.links.map((l) => (
                    <Link key={l.href} href={l.href} className="px-2 py-1 bg-white rounded text-ink text-sm">
                      {l.label}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </aside>
        </section>

        <section className="section mt-12">
          <h2 className="subsection-title">교체 과정은 간단하게, 작업은 정확하게</h2>
          <Steps />
        </section>

        <RegionGuideCards />
      </div>

      <StageCta stage="end" kind="region" place={displayName} track={track} contactRegion={contactRegion} />
    </main>
  );
}
