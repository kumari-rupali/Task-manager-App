import { LayoutGrid, Filter, ArrowUpDown, Search, Tag } from 'lucide-react';
import { TaskFilter, TaskSort, CategoryFilter } from '../types';
import { cn } from '../lib/utils';

interface TaskFiltersProps {
  filter: TaskFilter;
  setFilter: (filter: TaskFilter) => void;
  categoryFilter: CategoryFilter;
  setCategoryFilter: (category: CategoryFilter) => void;
  sort: TaskSort;
  setSort: (sort: TaskSort) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export default function TaskFilters({
  filter,
  setFilter,
  categoryFilter,
  setCategoryFilter,
  sort,
  setSort,
  searchQuery,
  setSearchQuery,
}: TaskFiltersProps) {
  return (
    <div className="flex flex-col gap-4 mb-8">
      <div className="relative w-full">
        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
          <Search size={18} />
        </div>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search your tasks..."
          className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50/50 outline-none transition-all placeholder:text-slate-400 text-slate-900"
        />
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-xl w-full sm:w-auto overflow-x-auto">
          {(['all', 'active', 'completed'] as TaskFilter[]).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                "px-4 py-1.5 text-sm font-semibold capitalize rounded-lg transition-all duration-200 whitespace-nowrap",
                filter === f
                  ? "bg-white text-indigo-600 shadow-sm"
                  : "text-slate-500 hover:text-slate-700"
              )}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4 w-full sm:w-auto">
          <div className="flex items-center gap-2 text-slate-500">
            <Tag size={16} />
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value as CategoryFilter)}
              className="bg-transparent text-sm font-semibold focus:outline-none cursor-pointer hover:text-indigo-600 transition-colors"
            >
              {[
                'All',
                'Work',
                'Personal',
                'Shopping',
                'Health',
                'Other',
              ].map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2 text-slate-500 border-l border-slate-200 pl-4">
            <ArrowUpDown size={16} />
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as TaskSort)}
              className="bg-transparent text-sm font-semibold focus:outline-none cursor-pointer hover:text-indigo-600 transition-colors"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="priority">High Priority</option>
              <option value="due-date">Near Due Date</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}
