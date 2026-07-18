# My Company

![App Preview](https://imgix.cosmicjs.com/605f2990-82ca-11f1-b83b-2552c3f550ca-autopilot-photo-1472099645785-5658abf4ff4e-1784394113698.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A beautiful, modern, responsive company website built with Next.js 16 and powered by [Cosmic](https://www.cosmicjs.com). Showcase your professional services, meet your team, explore detailed case studies, and read what clients say — all managed effortlessly through your Cosmic bucket.

## Features

- 🏠 **Stunning Homepage** — Hero, featured services, team preview, case study highlights, and testimonials
- 🛠️ **Services** — Detailed listing and individual service pages with rich overviews
- 👥 **Team Members** — Photos, bios, job titles, and social links
- 📊 **Case Studies** — In-depth results-driven client stories with related services
- 💬 **Testimonials** — Client quotes with star ratings and photos
- 📱 **Fully Responsive** — Beautiful on mobile, tablet, and desktop
- ⚡ **Server-Rendered** — Fast, SEO-friendly Next.js App Router architecture
- 🎨 **Modern Design** — Tailwind CSS with a polished, professional aesthetic

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6a5bb11ff3ae734acd7cf4c9&clone_repository=6a5bb24ef3ae734acd7cf534)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for a professional services company with services offered, team members (including photos and bios), case studies, and client testimonials.
>
> User instructions: A company website with services, team members, case studies, and testimonials"

### Code Generation Prompt

> Build a Next.js application for a company website called "My Company". The content is managed in Cosmic CMS with the following object types: services, team-members, case-studies, testimonials. Create a beautiful, modern, responsive design with a homepage and pages for each content type.
>
> User instructions: A company website with services, team members, case studies, and testimonials

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- [Next.js 16](https://nextjs.org) (App Router)
- [React 19](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com)
- [Cosmic](https://www.cosmicjs.com) — Headless CMS
- [Cosmic SDK](https://www.cosmicjs.com/docs)

## Getting Started

### Prerequisites

- [Bun](https://bun.sh) (or Node.js 18+)
- A [Cosmic](https://www.cosmicjs.com) account with a bucket containing the object types described above

### Installation

1. Clone the repository:

```bash
git clone <your-repo-url>
cd my-company
```

2. Install dependencies:

```bash
bun install
```

3. Set up your environment variables (these are provided automatically when deployed via Cosmic):

```env
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

4. Run the development server:

```bash
bun run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Cosmic SDK Examples

Fetching all services:

```typescript
import { cosmic } from '@/lib/cosmic'

const response = await cosmic.objects
  .find({ type: 'services' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)

const services = response.objects
```

Fetching a single case study with related services:

```typescript
const response = await cosmic.objects
  .findOne({ type: 'case-studies', slug })
  .depth(1)

const caseStudy = response.object
// Related services are directly available:
const relatedServices = caseStudy.metadata.related_services
```

## Cosmic CMS Integration

This application leverages your existing Cosmic content model:

- **services** — `name`, `icon`, `short_description`, `overview`, `featured_image`
- **team-members** — `name`, `job_title`, `photo`, `bio`, `email`, `linkedin_url`
- **case-studies** — `title`, `client_name`, `summary`, `content`, `results`, `featured_image`, `related_services`
- **testimonials** — `quote`, `client_name`, `client_role`, `client_company`, `rating`, `photo`

All data is fetched server-side using the Cosmic SDK with the `depth` parameter to resolve connected objects (like related services on case studies). Learn more in the [Cosmic docs](https://www.cosmicjs.com/docs).

## Deployment Options

### Vercel (Recommended)

1. Push your code to a Git repository
2. Import the project into [Vercel](https://vercel.com)
3. Add your environment variables (`COSMIC_BUCKET_SLUG`, `COSMIC_READ_KEY`, `COSMIC_WRITE_KEY`)
4. Deploy!

### Netlify

1. Connect your repository to [Netlify](https://netlify.com)
2. Set the build command to `bun run build`
3. Add your environment variables
4. Deploy!

<!-- README_END -->