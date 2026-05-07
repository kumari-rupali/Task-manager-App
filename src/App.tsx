/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, LayoutList, CheckCircle, Clock, Search, Sparkles } from 'lucide-react';
import TaskItem from './components/TaskItem';
import TaskForm from './components/TaskForm';
import TaskFilters from './components/TaskFilters';
import useTasks from './useTasks';
import { Task } from './types';
import { cn } from './lib/utils';

export default function App() {
  const {
    tasks,
    activeCount,
    completedCount,
    filter,
    setFilter,
    categoryFilter,
    setCategoryFilter,
    sort,
    setSort,
    searchQuery,
    setSearchQuery,
    addTask,
    updateTask,
    deleteTask,
    toggleTask,
  } = useTasks();

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | undefined>(undefined);

  const handleEdit = (task: Task) => {
    setEditingTask(task);
    setIsFormOpen(true);
  };

  const handleFormSubmit = (taskData: any) => {
    if (editingTask) {
      updateTask(taskData as Task);
    } else {
      addTask(taskData);
    }
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setEditingTask(undefined);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans selection:bg-indigo-100 selection:text-indigo-700 relative overflow-hidden">
      {/* Enhanced Multi-layered Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Subtle Grid Pattern */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
        
        {/* Organic Blobs */}
        <motion.div
          animate={{
            x: [0, 80, -40, 20, 0],
            y: [0, 60, 120, 40, 0],
            scale: [1, 1.25, 0.9, 1.15, 1],
            borderRadius: ["40% 60% 70% 30% / 40% 50% 60% 50%", "60% 40% 30% 70% / 50% 30% 70% 50%", "40% 60% 70% 30% / 40% 50% 60% 50%"]
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute -top-[10%] -left-[10%] w-[65%] h-[65%] bg-gradient-to-br from-indigo-500/20 to-purple-500/10 blur-[130px]"
        />
        <motion.div
          animate={{
            x: [0, -100, -50, -80, 0],
            y: [0, 80, 140, 60, 0],
            scale: [1, 0.85, 1.1, 0.95, 1],
            borderRadius: ["30% 70% 40% 60% / 50% 60% 30% 40%", "50% 50% 50% 50%", "30% 70% 40% 60% / 50% 60% 30% 40%"]
          }}
          transition={{
            duration: 35,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
          className="absolute top-[15%] -right-[15%] w-[55%] h-[55%] bg-gradient-to-br from-rose-500/15 to-orange-500/5 blur-[110px]"
        />
        <motion.div
          animate={{
            x: [0, 120, -60, 40, 0],
            y: [0, -80, -40, -100, 0],
            scale: [1, 1.15, 0.8, 1.05, 1],
            borderRadius: ["70% 30% 50% 50% / 30% 30% 70% 70%", "30% 70% 70% 30% / 50% 50% 50% 50%", "70% 30% 50% 50% / 30% 30% 70% 70%"]
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
          className="absolute -bottom-[15%] left-[5%] w-[60%] h-[60%] bg-gradient-to-tr from-emerald-500/20 to-cyan-500/10 blur-[120px]"
        />
      </div>

      <div className="max-w-4xl mx-auto px-4 py-12 md:py-20 relative z-10">
        {/* Header */}
        <header className="mb-12">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-3 mb-2"
          >
            <div className="p-2 bg-indigo-600 rounded-xl shadow-lg shadow-indigo-200">
              <CheckCircle className="text-white" size={24} />
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">TaskFlow</h1>
          </motion.div>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-slate-500 font-medium"
          >
            Manage your daily captures with elegance and speed.
          </motion.p>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
          {[
            { label: 'Upcoming', count: activeCount, icon: Clock, color: 'text-indigo-600', bg: 'bg-indigo-50' },
            { label: 'Completed', count: completedCount, icon: CheckCircle, color: 'text-emerald-600', bg: 'bg-emerald-50' },
            { label: 'Total', count: activeCount + completedCount, icon: LayoutList, color: 'text-slate-600', bg: 'bg-slate-50' },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 + i * 0.05 }}
              className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between"
            >
              <div>
                <p className="text-sm font-semibold text-slate-500 mb-1">{stat.label}</p>
                <p className="text-2xl font-bold text-slate-900">{stat.count}</p>
              </div>
              <div className={cn("p-3 rounded-xl", stat.bg)}>
                <stat.icon size={22} className={stat.color} />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Search & Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <TaskFilters
            filter={filter}
            setFilter={setFilter}
            categoryFilter={categoryFilter}
            setCategoryFilter={setCategoryFilter}
            sort={sort}
            setSort={setSort}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
          />
        </motion.div>

        {/* Task List */}
        <div className="space-y-4 relative">
          <AnimatePresence mode="popLayout">
            {tasks.length > 0 ? (
              tasks.map((task) => (
                <TaskItem
                  key={task.id}
                  task={task}
                  onToggle={toggleTask}
                  onDelete={deleteTask}
                  onEdit={handleEdit}
                />
              ))
            ) : (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="flex flex-col items-center justify-center py-20 px-4 text-center bg-white border border-dashed border-slate-200 rounded-3xl"
              >
                <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4">
                  <Search className="text-slate-300" size={32} />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-1">No tasks found</h3>
                <p className="text-slate-500 max-w-xs">
                  {searchQuery 
                    ? `No matches for "${searchQuery}". Try a different term.`
                    : "Your list is clear! Ready to add your first objective?"}
                </p>
                {!searchQuery && (
                  <button
                    onClick={() => setIsFormOpen(true)}
                    className="mt-6 flex items-center gap-2 px-6 py-2.5 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 transition-all active:scale-[0.98] shadow-lg shadow-indigo-100"
                  >
                    <Plus size={18} />
                    Create Task
                  </button>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Floating Action Button */}
        <motion.button
          initial={{ scale: 0, rotate: -45 }}
          animate={{ scale: 1, rotate: 0 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsFormOpen(true)}
          className="fixed bottom-8 right-8 w-14 h-14 md:w-16 md:h-16 bg-indigo-600 text-white rounded-2xl shadow-2xl shadow-indigo-300 flex items-center justify-center hover:bg-indigo-700 transition-all z-40 group"
          title="Create task"
        >
          <Plus size={28} className="group-hover:rotate-90 transition-transform duration-300" />
        </motion.button>

        {/* Task Form Modal */}
        <TaskForm
          isOpen={isFormOpen}
          onClose={handleCloseForm}
          onSubmit={handleFormSubmit}
          initialData={editingTask}
        />
      </div>

      <footer className="py-12 text-center text-slate-400 text-sm">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Sparkles size={14} className="text-amber-400" />
          <p>TaskFlow &bull; Crafted for focus</p>
        </div>
      </footer>
    </div>
  );
}

