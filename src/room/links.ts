import { profile } from '../data/profile'

const published = profile.links.find((l) => l.url.includes('/my-blog'))!.url

/** 기본은 운영 주소. 로컬에서만 .env.development.local 의 VITE_BLOG_URL 로 바꾼다 */
export const blogUrl: string = import.meta.env.VITE_BLOG_URL || published
export const isBlog = (url: string) => url === published
