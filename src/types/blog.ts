export interface BlogEntry {
  title: string;
  url: string;
  company: string;
  originalDate: string | null;
  parsedDate?: string;
  displayDate?: string;
  hasValidDate: boolean;
}

