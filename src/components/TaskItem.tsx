import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, Circle, Trash2, Edit3, Calendar, Tag, AlertCircle } from 'lucide-react';
import { Task, Priority } from '../types';
import { cn } from '../lib/utils';

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (task: Task) => void;
}

const priorityColors: Record<Priority, string> = {
  low: 'text-blue-500 bg-blue-50 border-blue-100',
  medium: 'text-amber-500 bg-amber-50 border-amber-100',
  high: 'text-rose-500 bg-rose-50 border-rose-100',
};

export default function TaskItem({ task, onToggle, onDelete, onEdit }: TaskItemProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -2 }}
      className={cn(
        "group relative flex flex-col p-4 bg-white border border-slate-200 rounded-xl transition-all duration-200",
        "hover:shadow-md hover:border-slate-300",
        task.completed && "opacity-75 bg-slate-50 border-slate-100"
      )}
    >
      <div className="flex items-start gap-3">
        <button
          onClick={() => onToggle(task.id)}
          className={cn(
            "mt-1 transition-colors duration-200",
            task.completed ? "text-emerald-500" : "text-slate-300 hover:text-slate-400"
          )}
        >
          {task.completed ? <CheckCircle2 size={24} /> : <Circle size={24} />}
        </button>

        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2 mb-1">
            <h3 className={cn(
              "text-lg font-medium truncate",
              task.completed ? "line-through text-slate-500" : "text-slate-900"
            )}>
              {task.title}
            </h3>
            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
              <button
                onClick={() => onEdit(task)}
                className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-md transition-colors"
                title="Edit task"
              >
                <Edit3 size={16} />
              </button>
              <button
                onClick={() => onDelete(task.id)}
                className="p-1.5 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-md transition-colors"
                title="Delete task"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>

          {task.description && (
            <p className={cn(
              "text-sm mb-3 line-clamp-2",
              task.completed ? "text-slate-400" : "text-slate-600"
            )}>
              {task.description}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-3">
            <div className={cn(
              "flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border",
              priorityColors[task.priority]
            )}>
              <AlertCircle size={10} />
              {task.priority}
            </div>

            <div className="flex items-center gap-1 text-xs text-slate-400">
              <Tag size={12} />
              {task.category}
            </div>

            {task.dueDate && (
              <div className="flex items-center gap-1 text-xs text-slate-400">
                <Calendar size={12} />
                {new Date(task.dueDate).toLocaleDateString()}
                {task.dueTime && ` at ${task.dueTime}`}
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
