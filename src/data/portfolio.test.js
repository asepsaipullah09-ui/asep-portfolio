import { describe, expect, it } from 'vitest'
import { PROJECTS } from './portfolio.js'

describe('portfolio project data', () => {
  it('uses the current repository names and verified live URLs', () => {
    expect(PROJECTS.map((project) => project.repo)).toEqual([
      'warungpos',
      'warung-digital',
      'dashboard-iot',
    ])

    expect(PROJECTS.map((project) => project.live)).toEqual([
      'https://pos-warung-bizpoint.vercel.app/',
      'https://warung-digital-lilac.vercel.app/',
      'https://asep-portfolio-tmo9.vercel.app/',
    ])
  })
})
