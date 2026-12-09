/** @import { SkillItem } from '../types/skill.js' */

/** @type {SkillItem[]} */
const skills = [
  // Cloud & Infrastructure
  { name: 'Azure',            category: 'cloud', level: 'expert',       featured: true,  icon: '🔷' },
  { name: 'Kubernetes (AKS)', category: 'cloud', level: 'expert',       featured: true,  icon: '⎈'  },
  { name: 'Terraform',        category: 'cloud', level: 'expert',       featured: true,  icon: '🏗️' },
  { name: 'Docker',           category: 'cloud', level: 'expert',       featured: true,  icon: '🐋' },
  { name: 'Helm',             category: 'cloud', level: 'expert',       featured: true,  icon: '⚓' },
  { name: 'AWS',              category: 'cloud', level: 'intermediate', featured: false, icon: '🟠' },
  { name: 'Cloudflare',       category: 'cloud', level: 'advanced',     featured: true,  icon: '🌐' },

  // CI/CD & GitOps
  { name: 'GitHub Actions',       category: 'cicd', level: 'expert',   featured: true,  icon: '🐙' },
  { name: 'Azure Pipelines',      category: 'cicd', level: 'expert',   featured: true,  icon: '🔵' },
  { name: 'FluxCD',               category: 'cicd', level: 'advanced', featured: true,  icon: '🚀' },
  { name: 'YAML',                 category: 'cicd', level: 'expert',   featured: true,  icon: '📄' },
  { name: 'Prometheus / Grafana', category: 'cicd', level: 'expert',   featured: false, icon: '📊' },
  { name: 'ELK Stack',            category: 'cicd', level: 'advanced', featured: false, icon: '🔍' },

  // Languages & Scripting
  { name: 'Python',      category: 'languages', level: 'advanced',     featured: true,  icon: '🐍' },
  { name: 'Bash',        category: 'languages', level: 'expert',       featured: true,  icon: '🖥️' },
  { name: 'PowerShell',  category: 'languages', level: 'advanced',     featured: false, icon: '💠' },
  { name: 'Go',          category: 'languages', level: 'intermediate', featured: false, enthusiast: true, icon: '🐹' },
  { name: 'JavaScript',  category: 'languages', level: 'intermediate', featured: false, enthusiast: true, icon: '🟨' },
  { name: 'React',       category: 'framework', level: 'intermediate', featured: false, enthusiast: true, icon: '⚛️' },
  { name: 'Playwright',  category: 'framework', level: 'intermediate', featured: false, enthusiast: true, icon: '🎭' },
  { name: 'Next.js',     category: 'framework', level: 'intermediate', featured: false, enthusiast: true, icon: '▲'  },

  // AI & Agents
  { name: 'Claude Code',   category: 'ai', level: 'intermediate', featured: false, enthusiast: true, icon: '🤖' },
  { name: 'Anthropic API', category: 'ai', level: 'intermediate', featured: false, enthusiast: true, icon: '🧠' },
]

/**
 * Display order and labels for core skill categories (shared by TechList and the CV).
 * @type {Array<{ id: string, label: string, icon: string, color: string }>}
 */
export const skillCategories = [
  { id: 'cloud',     label: 'Cloud & Infrastructure', icon: '☁️',  color: '#6c63ff' },
  { id: 'cicd',      label: 'CI/CD & GitOps',         icon: '🔄',  color: '#ff6584' },
  { id: 'languages', label: 'Languages & Scripting',  icon: '💻',  color: '#43e8d8' },
  { id: 'ai',        label: 'AI & Agents',            icon: '🤖',  color: '#ffb86b' },
]

export default skills
