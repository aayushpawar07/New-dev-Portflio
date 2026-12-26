import { profile } from './profile'

export const projects = [
  {
    id: 'dev',
    slug: 'devblockers',
    name: 'DevBlockers',
    repo: 'DevBlockers',
    category: 'Full stack',
    summary: 'A workspace where developers post blockers, share solutions and discuss them with their team.',
    tags: ['Java', 'Spring Boot', 'React', 'Microservices', 'JWT', 'Tailwind CSS'],
    detail: 'I split authentication, profiles, blockers, solutions, comments and notifications into six services. The React client uses Zustand for shared state and Axios to talk to the backend.',
    caption: 'Service structure',
    example: ['auth                user-service', 'blocker-service     solution-service', 'comment-service     notification-service'],
  },
  {
    id: 'jobs',
    slug: 'job-portal',
    name: 'Job Recommendation Portal',
    repo: 'JobRecommendationPortal',
    category: 'Full stack',
    summary: 'A job board for students and recruiters, with separate workflows for posting, approving and applying to jobs.',
    tags: ['Java', 'Spring Boot', 'MySQL', 'JavaScript', 'Spring Security'],
    detail: 'I separated job listings from applications and user profiles. Recruiters submit roles for review, admins approve or reject each listing, and students apply through the portal.',
    caption: 'Job controller routes',
    example: ['GET    /jobss', 'POST   /jobss', 'PUT    /jobss/{id}/approve', 'PUT    /jobss/{id}/reject'],
  },
  {
    id: 'medex',
    slug: 'medexjob',
    name: 'MedExJob',
    site: 'https://medexjob.com/',
    category: 'Healthcare recruitment',
    summary: 'A job portal where doctors across India can compare hospital openings, check deadlines and find official recruitment notices.',
    tags: ['Spring Boot', 'React', 'TypeScript', 'MySQL', 'Java'],
    detail: 'Doctors can browse junior and senior residency positions and medical officer vacancies. Each listing brings together the institution, specialty, location and application deadline.',
    highlights: ['Search by medical role', 'Review vacancy notices', 'Save jobs and set alerts'],
  },
  {
    id: 'oneclick',
    slug: 'oneclickdoc',
    name: 'OneClickDoc',
    site: profile.currentProject,
    category: 'Current company project',
    summary: 'I’m working on OneClickDoc at ' + profile.company + '. It lets people convert, combine and edit PDFs in their browser.',
    tags: ['PDF tools', 'File conversion', 'Document editing'],
    detail: 'People can turn Word files, spreadsheets and images into PDFs or convert a PDF into an editable Word document. They can also combine documents, split out pages and reduce file sizes.',
    highlights: ['Convert documents and images', 'Merge, split and compress PDFs', 'Edit and sign PDFs'],
  },
] as const

export type Project = typeof projects[number]
export const projectHash = (project: Project) => '#project/' + project.slug
export const projectUrl = (project: Project) =>
  'site' in project ? project.site : profile.github + '/' + project.repo
