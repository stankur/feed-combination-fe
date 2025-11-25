import { readdirSync, readFileSync, writeFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { parseDate } from './date-parser.js';
import type { RawBlogEntry, BlogEntry } from './types.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const SCRAPER_DIR = join(__dirname, '../../oss-feed-scraper-generator');
const OUTPUT_FILE = join(__dirname, '../public/data.json');

function getCompanyName(dirName: string): string {
  // Remove "_scraper" suffix and capitalize
  const name = dirName.replace('_scraper', '');
  return name.charAt(0).toUpperCase() + name.slice(1);
}

function aggregateBlogs(): BlogEntry[] {
  const allBlogs: BlogEntry[] = [];
  
  try {
    // Read all directories in the scraper directory
    const entries = readdirSync(SCRAPER_DIR, { withFileTypes: true });
    
    for (const entry of entries) {
      if (entry.isDirectory() && entry.name.endsWith('_scraper')) {
        const scraperPath = join(SCRAPER_DIR, entry.name);
        const company = getCompanyName(entry.name);
        
        // Look for JSON files in this directory
        try {
          const files = readdirSync(scraperPath);
          const jsonFiles = files.filter(f => f.endsWith('.json') && !f.includes('run'));
          
          for (const jsonFile of jsonFiles) {
            const jsonPath = join(scraperPath, jsonFile);
            const content = readFileSync(jsonPath, 'utf-8');
            const rawEntries: RawBlogEntry[] = JSON.parse(content);
            
            for (const raw of rawEntries) {
              const dateInfo = parseDate(raw.date);
              
              allBlogs.push({
                title: raw.title,
                url: raw.url,
                company,
                originalDate: raw.date,
                parsedDate: dateInfo.parsedDate,
                displayDate: dateInfo.displayDate,
                hasValidDate: dateInfo.hasValidDate
              });
            }
          }
        } catch (err) {
          console.warn(`Skipping ${entry.name}:`, err instanceof Error ? err.message : err);
        }
      }
    }
    
    // Sort by date (newest first), put entries without dates at the end
    allBlogs.sort((a, b) => {
      if (!a.hasValidDate && !b.hasValidDate) return 0;
      if (!a.hasValidDate) return 1;
      if (!b.hasValidDate) return -1;
      
      const dateA = a.parsedDate!.getTime();
      const dateB = b.parsedDate!.getTime();
      return dateB - dateA; // Newest first
    });
    
  } catch (err) {
    console.error('Error aggregating blogs:', err);
  }
  
  return allBlogs;
}

// Run the aggregation
const blogs = aggregateBlogs();
writeFileSync(OUTPUT_FILE, JSON.stringify(blogs, null, 2));
console.log(`✅ Aggregated ${blogs.length} blog entries`);
console.log(`   - With dates: ${blogs.filter(b => b.hasValidDate).length}`);
console.log(`   - Without dates: ${blogs.filter(b => !b.hasValidDate).length}`);

