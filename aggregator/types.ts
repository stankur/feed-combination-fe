export interface RawBlogEntry {
  title: string;
  url: string;
  date: string | null;
}

export interface BlogEntry {
  title: string;
  url: string;
  company: string;
  originalDate: string | null;
  parsedDate?: Date;
  displayDate?: string;
  hasValidDate: boolean;
}

