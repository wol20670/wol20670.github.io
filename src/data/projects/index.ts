import { gravit } from './gravit'
import { keepsy } from './keepsy'
import { novelAgent } from './novel-agent'
import { newAcademy } from './new-academy'
import { fdsAgent } from './fds-agent'

// 새 프로젝트: 파일 하나 만들고 이 배열에 추가. 노출 순서는 order, 대표 여부는 featured.
export const projects = [gravit, keepsy, novelAgent, newAcademy, fdsAgent].sort((a, b) => a.order - b.order)

export const bySlug = (slug: string) => projects.find((p) => p.slug === slug)
