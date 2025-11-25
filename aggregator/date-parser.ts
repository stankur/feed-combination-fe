import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';

dayjs.extend(customParseFormat);

export interface ParsedDate {
  hasValidDate: boolean;
  parsedDate?: Date;
  displayDate?: string;
}

export function parseDate(dateStr: string | null): ParsedDate {
  if (!dateStr || dateStr.trim() === '') {
    return { hasValidDate: false };
  }

  // Try to parse with dayjs
  let parsed = dayjs(dateStr);

  // If invalid, return no date
  if (!parsed.isValid()) {
    return { hasValidDate: false };
  }

  // Handle edge case: If only year is provided (e.g., "2025")
  // dayjs will default to January 1st, which is what we want
  
  return {
    hasValidDate: true,
    parsedDate: parsed.toDate(),
    displayDate: parsed.format('MMM DD, YYYY')
  };
}

