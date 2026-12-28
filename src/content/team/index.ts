export interface TeamMember {
  name: string;
  position: string;
  biography?: string;
  image?: string;
  linkedinUrl?: string;
  githubUrl?: string;
}

// Add approved names, roles and photographs with each member's permission.
export const team: TeamMember[] = [];
