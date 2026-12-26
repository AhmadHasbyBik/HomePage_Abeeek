// Projects shown on /works, in this order. Text lives in one file per project,
// pictures in public/images/projects/<slug> with their sizes in images.json.
import { pick } from '../i18n'
import images from './images.json'
import labahasa from './labahasa'
import cctv from './cctv'
import docVerify from './doc-verify'
import fuelled from './fuelled'

const PROJECTS = {
  labahasa,
  'surveillance-cctv-ai-platform': cctv,
  'doc-verify-archiver': docVerify,
  fuelled
}

export const PROJECT_SLUGS = Object.keys(PROJECTS)

const picture = (slug, name, caption) => {
  const image = images[slug][name]
  if (!image) throw new Error(`No picture "${name}" for project "${slug}"`)
  return { ...image, caption }
}

const build = (slug, t) => {
  const project = PROJECTS[slug](t)
  const captions = Object.fromEntries(
    project.gallery.flatMap(([, pictures]) => pictures)
  )
  const get = name => picture(slug, name, captions[name])

  return {
    ...project,
    slug,
    cover: get(project.cover),
    preview: project.preview.map(get),
    phone: project.phone && get(project.phone),
    share: `/images/projects/${slug}/share.jpg`,
    features: project.features.map(f => ({ ...f, image: get(f.image) })),
    gallery: project.gallery.map(([title, pictures]) => ({
      title,
      pictures: pictures.map(([name]) => get(name))
    }))
  }
}

export const getProjects = lang => {
  const t = pick(lang)
  return PROJECT_SLUGS.map(slug => build(slug, t))
}

export const getProject = (slug, lang) =>
  Object.hasOwn(PROJECTS, slug) ? build(slug, pick(lang)) : null
