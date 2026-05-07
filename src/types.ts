/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Priority = 'low' | 'medium' | 'high';

export type Category = 'Work' | 'Personal' | 'Shopping' | 'Health' | 'Other';

export interface Task {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  priority: Priority;
  category: Category;
  dueDate?: string;
  dueTime?: string;
  createdAt: number;
}

export type TaskFilter = 'all' | 'active' | 'completed';
export type CategoryFilter = 'All' | Category;
export type TaskSort = 'newest' | 'oldest' | 'priority' | 'due-date';
