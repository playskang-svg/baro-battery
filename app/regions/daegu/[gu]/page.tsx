import { notFound } from 'next/navigation';
import { daeguGu, getDaeguGu } from '@/lib/daegu-gu';
import { RichRegion } from '@/components/site/rich-region';
import { pageMeta } from '@/lib/metadata';

// 대구 구·군 페이지 8개 (사장님 지시 2026-12-02, 군위군 제외). 데이터: lib/daegu-gu.ts
interface PageProps {
  params: Promise<{ gu: string }>;
}

export async function generateMetadata({ params }: PageProps) {
  const { gu } = await params;
  const g = getDaeguGu(gu);
  if (!g) return {};
  // 레이아웃 title.template이 ' | 배터리콜'을 붙인다
  return pageMeta(g.title, g.description, `/regions/daegu/${g.slug}`);
}

export default async function Page({ params }: PageProps) {
  const { gu } = await params;
  const g = getDaeguGu(gu);
  if (!g) notFound();
  const others = daeguGu.filter((x) => x.slug !== g.slug);
  return (
    <RichRegion
      data={g}
      displayName={`대구 ${g.name}`}
      crumbs={[
        { label: '지역별', href: '/regions' },
        { label: '대구', href: '/regions/daegu' },
        { label: g.name },
      ]}
      sidebarPosition={`region_daegu_${g.slug}`}
      track={`daegu_${g.slug}`}
      contactRegion="daegu"
      sideLinks={[
        {
          title: '대구 다른 구·군',
          links: others.map((o) => ({ label: `대구 ${o.name}`, href: `/regions/daegu/${o.slug}` })),
        },
        { title: '대구 전체', links: [{ label: '대구 출장 배터리 교체 안내', href: '/regions/daegu' }] },
      ]}
    />
  );
}
