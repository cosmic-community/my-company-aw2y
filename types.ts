// Base Cosmic object interface
export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, any>;
  type: string;
  created_at: string;
  modified_at: string;
}

// Image structure from Cosmic file metafields
export interface CosmicImage {
  url: string;
  imgix_url: string;
}

// Service object
export interface Service extends CosmicObject {
  type: 'services';
  metadata: {
    name?: string;
    icon?: string;
    short_description?: string;
    overview?: string;
    featured_image?: CosmicImage;
  };
}

// Team member object
export interface TeamMember extends CosmicObject {
  type: 'team-members';
  metadata: {
    name?: string;
    job_title?: string;
    photo?: CosmicImage;
    bio?: string;
    email?: string;
    linkedin_url?: string;
  };
}

// Case study object
export interface CaseStudy extends CosmicObject {
  type: 'case-studies';
  metadata: {
    title?: string;
    client_name?: string;
    summary?: string;
    content?: string;
    results?: string;
    featured_image?: CosmicImage;
    related_services?: Service[];
  };
}

// Testimonial object
export interface Testimonial extends CosmicObject {
  type: 'testimonials';
  metadata: {
    quote?: string;
    client_name?: string;
    client_role?: string;
    client_company?: string;
    rating?: number;
    photo?: CosmicImage;
  };
}

// Cosmic API response
export interface CosmicResponse<T> {
  objects: T[];
  total: number;
  limit: number;
  skip: number;
}

// Type guards
export function isService(obj: CosmicObject): obj is Service {
  return obj.type === 'services';
}

export function isTeamMember(obj: CosmicObject): obj is TeamMember {
  return obj.type === 'team-members';
}

export function isCaseStudy(obj: CosmicObject): obj is CaseStudy {
  return obj.type === 'case-studies';
}

export function isTestimonial(obj: CosmicObject): obj is Testimonial {
  return obj.type === 'testimonials';
}