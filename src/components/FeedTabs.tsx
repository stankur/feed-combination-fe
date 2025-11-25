import { useState, useEffect, useMemo } from 'react';
import { BlogItem } from './BlogItem';
import type { BlogEntry } from '../types/blog';

export function FeedTabs() {
  const [activeTab, setActiveTab] = useState<'with-date' | 'no-date'>('with-date');
  const [blogs, setBlogs] = useState<BlogEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCompanies, setActiveCompanies] = useState<Set<string>>(new Set());

  // Get unique companies
  const allCompanies = useMemo(() => {
    const companies = new Set(blogs.map(b => b.company));
    return Array.from(companies).sort();
  }, [blogs]);

  useEffect(() => {
    fetch('/data.json')
      .then(res => res.json())
      .then(data => {
        setBlogs(data);
        // Initialize with all companies active
        const companies = new Set(data.map((b: BlogEntry) => b.company));
        setActiveCompanies(companies);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error loading blogs:', err);
        setLoading(false);
      });
  }, []);

  const handleCompanyToggle = (company: string) => {
    const isAllActive = activeCompanies.size === allCompanies.length;
    const isActive = activeCompanies.has(company);

    if (isAllActive) {
      // If all active, clicking one makes only that one active
      setActiveCompanies(new Set([company]));
    } else if (isActive) {
      // Trying to deactivate - check if it's the last one
      if (activeCompanies.size === 1) {
        // Revert to all active
        setActiveCompanies(new Set(allCompanies));
      } else {
        // Remove this company
        const newActive = new Set(activeCompanies);
        newActive.delete(company);
        setActiveCompanies(newActive);
      }
    } else {
      // Add this company to active
      const newActive = new Set(activeCompanies);
      newActive.add(company);
      setActiveCompanies(newActive);
    }
  };

  // Filter by active companies
  const filteredBlogs = blogs.filter(b => activeCompanies.has(b.company));
  
  const withDate = filteredBlogs.filter(b => b.hasValidDate);
  const withoutDate = filteredBlogs.filter(b => !b.hasValidDate);

  const displayBlogs = activeTab === 'with-date' ? withDate : withoutDate;

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto p-8">
        <div className="text-gray-500">Loading...</div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto p-8">
      {/* Company Filter */}
      <div className="flex flex-wrap gap-4 mb-8">
        {allCompanies.map(company => {
          const isActive = activeCompanies.has(company);
          return (
            <button
              key={company}
              onClick={() => handleCompanyToggle(company)}
              className={`text-sm transition-colors ${
                isActive
                  ? 'text-gray-900'
                  : 'text-gray-300 hover:text-gray-500'
              }`}
            >
              {company}
            </button>
          );
        })}
      </div>

      {/* Tabs */}
      <div className="flex gap-8 mb-12">
        <button
          onClick={() => setActiveTab('with-date')}
          className={`text-sm transition-colors ${
            activeTab === 'with-date' 
              ? 'text-gray-900' 
              : 'text-gray-400 hover:text-gray-600'
          }`}
        >
          With Date
        </button>
        <button
          onClick={() => setActiveTab('no-date')}
          className={`text-sm transition-colors ${
            activeTab === 'no-date' 
              ? 'text-gray-900' 
              : 'text-gray-400 hover:text-gray-600'
          }`}
        >
          No Date
        </button>
      </div>

      {/* Feed */}
      <div className="divide-y divide-gray-100">
        {displayBlogs.length === 0 ? (
          <div className="text-gray-400 text-sm py-4">
            No blogs {activeTab === 'with-date' ? 'with dates' : 'without dates'} found
          </div>
        ) : (
          displayBlogs.map((blog, idx) => (
            <BlogItem key={`${blog.url}-${idx}`} blog={blog} />
          ))
        )}
      </div>
    </div>
  );
}

