import React from 'react';
import { ExternalLink, Clock } from 'lucide-react';
import { INewsItem } from '../types';

interface NewsFeedProps {
  news: INewsItem[];
}

const NewsFeed: React.FC<NewsFeedProps> = ({ news }) => {
  return (
    <div className="space-y-4">
      {news.map((item) => (
        <div key={item.id} className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start mb-2">
            <span className={`px-2 py-0.5 rounded text-[10px] uppercase font-bold tracking-wide 
              ${item.sentiment === 'Positive' ? 'bg-emerald-100 text-emerald-700' : 
                item.sentiment === 'Negative' ? 'bg-red-100 text-red-700' : 'bg-slate-100 text-slate-700'}`}>
              {item.sentiment}
            </span>
            <span className="flex items-center text-xs text-slate-400 gap-1">
              <Clock className="w-3 h-3" /> {item.time}
            </span>
          </div>
          <h4 className="font-semibold text-slate-800 mb-1 leading-tight">{item.headline}</h4>
          <p className="text-sm text-slate-600 mb-3 line-clamp-2">{item.summary}</p>
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500">{item.source}</span>
            <button className="text-blue-600 hover:text-blue-700 text-xs font-medium flex items-center gap-1">
              Read <ExternalLink className="w-3 h-3" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default NewsFeed;