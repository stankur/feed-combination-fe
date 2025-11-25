import type { BlogEntry } from '../types/blog';

interface BlogItemProps {
  blog: BlogEntry;
}

export function BlogItem({ blog }: BlogItemProps) {
  return (
    <div className="py-5">
      <a 
        href={blog.url} 
        target="_blank" 
        rel="noopener noreferrer"
        className="text-base hover:underline hover:text-gray-600 transition-colors block mb-2"
      >
        {blog.title}
      </a>
      <div className="flex justify-between text-sm text-gray-500">
        <span>{blog.company}</span>
        <span>{blog.displayDate || 'No date'}</span>
      </div>
    </div>
  );
}

