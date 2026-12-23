import type { ImageMetadata } from 'astro';
import settings from '../content/settings.json';
import videosFile from '../content/videos.json';
import scheduleFile from '../content/schedule.json';
import projectsFile from '../content/projects.json';
import galleryFile from '../content/gallery.json';
import type { Lang } from '../i18n';

export { settings };

const photoModules = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/photos/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}',
  { eager: true },
);

/** Resolve a photo by file name (as stored by the admin panel) to Astro image metadata. */
export function photo(name?: string): ImageMetadata | undefined {
  if (!name) return undefined;
  const file = name.split('/').pop();
  const key = Object.keys(photoModules).find((k) => k.split('/').pop() === file);
  return key ? photoModules[key].default : undefined;
}

const bios = import.meta.glob<any>('../content/bio/*.md', { eager: true });
export function bio(lang: Lang) {
  return bios[`../content/bio/${lang}.md`] ?? bios['../content/bio/en.md'];
}

export type Video = {
  youtube: string;
  title_en: string; title_he?: string;
  details_en?: string; details_he?: string;
  category?: 'conducting' | 'piano' | 'voice';
  featured?: boolean;
};
export type Event = {
  date: string; time?: string;
  title_en: string; title_he?: string;
  venue_en?: string; venue_he?: string;
  city_en?: string; city_he?: string;
  programme_en?: string; programme_he?: string;
  role?: 'conductor' | 'piano' | 'voice' | 'director';
  link?: string;
};
export type Project = {
  name_en: string; name_he?: string;
  role_en?: string; role_he?: string;
  description_en?: string; description_he?: string;
  image?: string; link?: string;
};
export type GalleryPhoto = { image: string; caption_en?: string; caption_he?: string };

export const videos: Video[] = (videosFile.videos as Video[]).filter((v) => v?.youtube);
export const projects: Project[] = (projectsFile.projects as Project[]).filter((p) => p?.name_en);
export const gallery: GalleryPhoto[] = (galleryFile.photos as GalleryPhoto[]).filter((p) => photo(p.image));

export function youtubeId(input: string): string {
  const m = input.match(/(?:youtu\.be\/|v=|embed\/|shorts\/|live\/)([\w-]{11})/);
  return m ? m[1] : input.trim();
}

export const featuredVideo = videos.find((v) => v.featured) ?? videos[0];

const today = new Date().toISOString().slice(0, 10);
const events = (scheduleFile.events as Event[]).filter((e) => e?.date && e?.title_en);
export const upcoming = events.filter((e) => e.date >= today).sort((a, b) => a.date.localeCompare(b.date));
export const past = events.filter((e) => e.date < today).sort((a, b) => b.date.localeCompare(a.date));

export function formatDate(date: string, lang: Lang) {
  const d = new Date(date + 'T12:00:00');
  return new Intl.DateTimeFormat(lang === 'he' ? 'he-IL' : 'en-GB', {
    day: 'numeric', month: 'long', year: 'numeric',
  }).format(d);
}
