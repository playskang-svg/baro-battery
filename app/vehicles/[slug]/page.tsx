import Link from '@/components/site/site-link';
import { notFound } from 'next/navigation';
import { vehicles, guides, isLiveLink, operatingRegions } from '@/lib/content';
import { vehicleHubs } from '@/lib/vehicle-hubs';
import { Crumb, PageIntro, BottomCTA, GuideCard, Trust, Steps } from '@/components/site/shared';
import { StageCta } from '@/components/site/stage-cta';
import { FieldPhotos } from '@/components/site/field-photos';
import { ArrowUpRight, CarFront } from 'lucide-react';
import { contactHref } from '@/lib/site-config';
import { pageMeta } from '@/lib/metadata';

const DEFAULT_SPEC_NOTE =
  '현장 기준이며 실제 차량 라벨을 우선 확인하세요. 델코·아트라스는 같은 크기 이름으로 대응됩니다(예: GB80L=BX80L=DF80L).';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const v = vehicles.find((v) => v.slug === slug);
  const hub = v ? vehicleHubs[v.slug] : undefined;
  if (v && hub) return pageMeta(hub.seo.title, hub.seo.description, `/vehicles/${slug}`, hub.image);
  return v
    ? pageMeta(`${v.name} 출장 배터리 교체`, `${v.name} 배터리 교체 전 차량 사양과 비용 확인 항목.`, `/vehicles/${slug}`)
    : {};
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const v = vehicles.find((v) => v.slug === slug);
  if (!v) notFound();
  const hub = vehicleHubs[v.slug];
  if (hub) {
    const related = vehicles.filter(
      (o) => o.slug !== v.slug && o.vehicleClass === v.vehicleClass && vehicleHubs[o.slug],
    );
    const midCta = <StageCta stage="mid" kind="hub" place={v.name} />;
    return (
      <main id="main">
        <div className="wrap">
          <Crumb items={[{ label: '차종별', href: '/vehicles' }, { label: v.name }]} />
          <article className="vehicle-hub">
            <header className="vehicle-hub-head">
              <PageIntro title={hub.h1} description={hub.lead} />
              <figure className="vehicle-hub-figure">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={hub.image}
                  alt={hub.imageAlt}
                  width={hub.imageWidth ?? 1200}
                  height={hub.imageHeight ?? 800}
                  loading="eager"
                />
                <figcaption>{hub.imageCaption}</figcaption>
              </figure>
            </header>
            <section className="vehicle-hub-section">
              <ul className="vehicle-hub-facts">
                {hub.keyFacts.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </section>
            <section className="vehicle-hub-section">
              <h2 className="subsection-title">세대별 배터리 규격</h2>
              <div className="inline-note">{hub.specNote ?? DEFAULT_SPEC_NOTE}</div>
              <div className="spec-table-scroll">
                <table className="spec-table">
                  <thead>
                    <tr>
                      <th scope="col">세대·조건</th>
                      <th scope="col">규격 코드</th>
                    </tr>
                  </thead>
                  <tbody>
                    {hub.generations.map((g) => (
                      <tr key={g.label}>
                        <td>{g.label}</td>
                        <td>{g.battery}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
            <StageCta stage="top" kind="hub" place={v.name} />
            {hub.fieldCheck ? (
              <section className="vehicle-hub-section">
                <h2 className="subsection-title">{hub.fieldCheck.title}</h2>
                <p>{hub.fieldCheck.body}</p>
                <div className="vehicle-hub-photos">
                  <FieldPhotos photos={hub.fieldCheck.images} />
                </div>
                {hub.fieldCheck.link && isLiveLink(hub.fieldCheck.link.url) ? (
                  <div className="inline-note">
                    <Link href={hub.fieldCheck.link.url}>{hub.fieldCheck.link.title} ↗</Link>
                  </div>
                ) : null}
              </section>
            ) : null}
            {hub.codeReading ? (
              <section className="vehicle-hub-section">
                <h2 className="subsection-title">{hub.codeReading.title}</h2>
                <div className="vehicle-hub-codes">
                  {hub.codeReading.items.map((c) => (
                    <div className="vehicle-hub-item" key={c.title}>
                      <h3>{c.title}</h3>
                      <p>{c.body}</p>
                    </div>
                  ))}
                </div>
                {hub.codeReading.link && isLiveLink(hub.codeReading.link.url) ? (
                  <div className="inline-note">
                    <Link href={hub.codeReading.link.url}>{hub.codeReading.link.title} ↗</Link>
                  </div>
                ) : null}
              </section>
            ) : null}
            {hub.codeReading ? midCta : null}
            <section className="vehicle-hub-section">
              <h2 className="subsection-title">교체 전에 확인할 것</h2>
              {hub.checks.map((c) => (
                <div className="vehicle-hub-item" key={c.title}>
                  <h3>{c.title}</h3>
                  <p>{c.body}</p>
                </div>
              ))}
            </section>
            <section className="vehicle-hub-section">
              <h2 className="subsection-title">이럴 때는 이렇게</h2>
              {hub.situations.map((c) => (
                <div className="vehicle-hub-item" key={c.title}>
                  <h3>{c.title}</h3>
                  <p>{c.body}</p>
                </div>
              ))}
            </section>
            {hub.codeReading ? null : midCta}
            <section className="vehicle-hub-section">
              <h2 className="subsection-title">출장 교체는 이렇게 진행돼요</h2>
              <Steps />
            </section>
            <section className="vehicle-hub-section">
              <h2 className="subsection-title">자주 묻는 질문</h2>
              {hub.faq.map((f) => (
                <div className="vehicle-hub-item" key={f.q}>
                  <h3>{f.q}</h3>
                  <p>{f.a}</p>
                </div>
              ))}
            </section>
            <section className="vehicle-hub-section">
              <div className="inline-note">
                <Link href={`/battery-spec#${v.slug}`}>전체 차종 배터리 규격 조견표 보기 ↗</Link>
                {related.length ? (
                  <>
                    {' '}
                    · 같은 차급:{' '}
                    {related.map((o, i) => (
                      <span key={o.slug}>
                        {i ? ', ' : ''}
                        <Link href={`/vehicles/${o.slug}`}>{o.name}</Link>
                      </span>
                    ))}
                  </>
                ) : null}
                <br />
                <Link href="/guides/car-battery-choice-checklist">{v.name} 배터리 고를 때 확인할 5가지</Link> · 출장
                지역:{' '}
                {operatingRegions.map((r, i) => (
                  <span key={r.slug}>
                    {i ? ', ' : ''}
                    <Link href={`/regions/${r.slug}`}>{r.name} 출장 교체 안내</Link>
                  </span>
                ))}
              </div>
            </section>
          </article>
        </div>
        <StageCta stage="end" kind="hub" />
      </main>
    );
  }
  return (
    <main id="main">
      <div className="wrap">
        <Crumb items={[{ label: '차종별', href: '/vehicles' }, { label: v.name }]} />
        <div className="detail-hero">
          <div>
            <PageIntro
              title={`${v.name} 출장 배터리 교체`}
              description={`${v.name}의 연식과 증상만 알려주세요. 필요한 배터리는 작업자가 출장 전에 확인합니다.`}
            />
            <Link className="btn dark" href={contactHref('inquiry', v.slug)}>
              체크하고 문자 보내기 <ArrowUpRight size={18} />
            </Link>
          </div>
          <div className="spec-panel">
            <CarFront />
            <h2>차종·연식부터 알려주세요.</h2>
            <ul>
              <li>차종과 연식 입력 (필수)</li>
              <li>해당하는 증상 체크</li>
              <li>배터리·경고등 사진 첨부 (선택)</li>
            </ul>
            <p>배터리 규격과 제품·총비용은 작업자가 확인 후 안내합니다.</p>
          </div>
        </div>
        <Trust />
        <section className="section">
          <h2 className="subsection-title">{v.name}, 교체 전에 읽어보세요.</h2>
          <div className="guide-grid two">
            {guides
              .filter((g) => g.vehicle === v.slug || g.slug === 'replacement-cost')
              .map((g) => (
                <GuideCard key={g.slug} guide={g} />
              ))}
          </div>
        </section>
        <div className="inline-note">
          <Link href="/vehicles">다른 차종도 살펴보기 ↗</Link>
        </div>
      </div>
      <BottomCTA vehicle={v.slug} position="vehicle_detail" />
    </main>
  );
}
