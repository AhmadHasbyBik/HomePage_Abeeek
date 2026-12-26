import PageHeader from '../../../components/page-header'
import ProjectList from '../../../components/projects/project-list'
import Section from '../../../components/section'
import { alternates } from '../../../lib/i18n'
import { getLang, getT } from '../../../lib/lang'
import { getProjects } from '../../../lib/projects'

export async function generateMetadata() {
  const t = await getT()
  return {
    title: t('Projects', 'Proyek'),
    alternates: alternates('/works', await getLang())
  }
}

export default async function Works() {
  const lang = await getLang()
  const t = await getT()
  // only what the cards need, to keep the page light
  const projects = getProjects(lang).map(p => ({
    slug: p.slug,
    title: p.title,
    company: p.company,
    period: p.period,
    category: p.category,
    tagline: p.tagline,
    highlights: p.highlights,
    tint: p.tint,
    url: p.url,
    preview: p.preview,
    phone: p.phone
  }))

  return (
    <>
      <Section mb="0">
        <PageHeader
          eyebrow={t('The scrolls', 'Gulungan naskah')}
          title={t('Projects', 'Proyek')}
        >
          {t(
            'Real products I build with my teams, from AI voice agents to a marketplace for oil and gas equipment.',
            'Produk nyata yang saya bangun bersama tim, dari agen suara AI sampai marketplace peralatan minyak dan gas.'
          )}
        </PageHeader>
      </Section>
      <ProjectList projects={projects} />
    </>
  )
}
