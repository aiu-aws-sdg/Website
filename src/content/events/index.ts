export interface CommunityEvent {
  title: string;
  slug: string;
  description: string;
  /** ISO 8601 date with explicit timezone for timed events. */
  date: string;
  image?: string;
  category: string;
  location: string;
  meetupUrl?: string;
}

// Add approved events here. No sample event is presented as a real announcement.
export const events: CommunityEvent[] = [];
