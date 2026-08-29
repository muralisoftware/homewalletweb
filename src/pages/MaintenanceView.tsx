import React, { useState } from 'react';
import {
  Wrench,
  Plus,
  Trash2,
  Calendar,
  Phone,
  CheckCircle2,
  Clock,
  Wind,
  Droplet,
  Car,
  Home,
  Paintbrush
} from 'lucide-react';
import { useFinance } from '../FinanceContext';
import type { MaintenanceTask } from '../types';

export const MaintenanceView: React.FC = () => {
  const { maintenanceTasks, addMaintenanceTask, toggleMaintenanceComplete, deleteMaintenanceTask } = useFinance();
  const [showAddModal, setShowAddModal] = useState(false);

  // Form State
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<MaintenanceTask['category']>('Air Conditioner');
  const [frequency, setFrequency] = useState<MaintenanceTask['frequency']>('Every 6 Months');
  const [nextDueDate, setNextDueDate] = useState('');
  const [estimatedCost, setEstimatedCost] = useState('');
  const [technicianContact, setTechnicianContact] = useState('');

  const pendingTasks = maintenanceTasks.filter(m => !m.is_completed);
  const completedTasks = maintenanceTasks.filter(m => m.is_completed);

  const getCategoryIcon = (cat: MaintenanceTask['category']) => {
    switch (cat) {
      case 'Air Conditioner': return <Wind size={18} className="text-sky-500" />;
      case 'Water Purifier': return <Droplet size={18} className="text-teal-500" />;
      case 'Vehicle Service': return <Car size={18} className="text-indigo-500" />;
      case 'Home Painting': return <Paintbrush size={18} className="text-amber-500" />;
      default: return <Home size={18} className="text-emerald-500" />;
    }
  };

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !nextDueDate) return;

    addMaintenanceTask({
      title,
      category,
      frequency,
      last_service_date: new Date().toISOString().split('T')[0],
      next_due_date: nextDueDate,
      estimated_cost: Number(estimatedCost) || 0,
      technician_contact: technicianContact,
      is_completed: false,
    });

    setTitle('');
    setNextDueDate('');
    setEstimatedCost('');
    setTechnicianContact('');
    setShowAddModal(false);
  };

  return (
    <div className="space-y-6">
      
      {/* Header & Add Button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1 rounded-md bg-teal-100 dark:bg-teal-950 text-teal-700 dark:text-teal-300">
              <Wrench size={18} />
            </span>
            <h1 className="text-2xl font-display font-extrabold text-slate-900 dark:text-white">
              Home Maintenance & Service Schedules
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Track AC servicing, RO filter replacements, vehicle tune-ups, and plumbing/electrical repairs.
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 shadow-md shadow-teal-600/20 active:scale-95 transition-all"
        >
          <Plus size={16} />
          <span>Schedule Service</span>
        </button>
      </div>

      {/* Pending Tasks Section */}
      <div className="space-y-3">
        <h2 className="text-sm font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
          <Clock size={15} className="text-teal-500" />
          <span>Upcoming Service Tasks ({pendingTasks.length})</span>
        </h2>

        {pendingTasks.length === 0 ? (
          <div className="p-8 text-center bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm text-slate-400 text-sm flex flex-col items-center gap-2">
            <CheckCircle2 size={36} className="text-emerald-500" />
            <span className="font-semibold text-slate-700 dark:text-slate-200">All Appliances & Home Services In Top Shape!</span>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {pendingTasks.map(task => (
              <div
                key={task.id}
                className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800">
                      {getCategoryIcon(task.category)}
                    </div>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-300">
                      {task.frequency}
                    </span>
                  </div>

                  <div className="mt-3">
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">
                      {task.title}
                    </h3>
                    <div className="text-xs text-slate-400 mt-0.5">
                      Category: {task.category}
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 space-y-1.5 text-xs">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Next Due Date:</span>
                      <span className="font-semibold text-teal-600 dark:text-teal-400 flex items-center gap-1">
                        <Calendar size={12} />
                        {task.next_due_date}
                      </span>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-slate-400">Estimated Cost:</span>
                      <span className="font-bold text-slate-900 dark:text-white">
                        ₹{task.estimated_cost.toLocaleString('en-IN')}
                      </span>
                    </div>

                    {task.technician_contact && (
                      <div className="flex items-center gap-1.5 text-slate-500 pt-1 text-[11px]">
                        <Phone size={11} className="text-slate-400" />
                        <span>{task.technician_contact}</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-5 flex items-center gap-2">
                  <button
                    onClick={() => toggleMaintenanceComplete(task.id)}
                    className="flex-1 py-2 rounded-xl text-xs font-bold text-white bg-teal-600 hover:bg-teal-700 flex items-center justify-center gap-1.5 shadow-sm transition-colors"
                  >
                    <CheckCircle2 size={14} />
                    <span>Mark Completed</span>
                  </button>

                  <button
                    onClick={() => deleteMaintenanceTask(task.id)}
                    className="p-2 rounded-xl text-slate-400 hover:text-rose-500 border border-slate-200 dark:border-slate-700 hover:bg-rose-50 dark:hover:bg-rose-950/40"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Completed History */}
      {completedTasks.length > 0 && (
        <div className="space-y-3 pt-4">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
            <CheckCircle2 size={15} className="text-emerald-500" />
            <span>Completed Service History ({completedTasks.length})</span>
          </h2>

          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm overflow-hidden">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 dark:bg-slate-800/80 text-slate-500 uppercase tracking-wider text-[10px] font-bold border-b border-slate-200 dark:border-slate-800">
                <tr>
                  <th className="py-3 px-4">Task Description</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4">Frequency</th>
                  <th className="py-3 px-4 text-right">Cost</th>
                  <th className="py-3 px-4 text-center">Status</th>
                  <th className="py-3 px-4 text-center">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
                {completedTasks.map(task => (
                  <tr key={task.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40">
                    <td className="py-3 px-4 font-semibold text-slate-900 dark:text-white">
                      {task.title}
                    </td>
                    <td className="py-3 px-4 text-slate-500">
                      {task.category}
                    </td>
                    <td className="py-3 px-4 text-slate-500">
                      {task.frequency}
                    </td>
                    <td className="py-3 px-4 text-right font-bold text-slate-900 dark:text-white">
                      ₹{task.estimated_cost.toLocaleString('en-IN')}
                    </td>
                    <td className="py-3 px-4 text-center">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                        Service Done ✓
                      </span>
                    </td>
                    <td className="py-3 px-4 text-center">
                      <button
                        onClick={() => toggleMaintenanceComplete(task.id)}
                        className="text-[11px] text-teal-600 hover:underline font-semibold"
                      >
                        Re-schedule
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Add Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden">
            <div className="p-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <h3 className="font-bold text-base text-slate-900 dark:text-white">
                Schedule Home Maintenance Task
              </h3>
              <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-slate-600">✕</button>
            </div>

            <form onSubmit={handleAddSubmit} className="p-5 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Task Title
                </label>
                <input
                  type="text"
                  placeholder="e.g., Living Room AC Deep Clean"
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  className="w-full text-xs p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Appliance Category
                  </label>
                  <select
                    value={category}
                    onChange={e => setCategory(e.target.value as any)}
                    className="w-full text-xs p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                  >
                    <option value="Air Conditioner">Air Conditioner</option>
                    <option value="Water Purifier">Water Purifier</option>
                    <option value="Vehicle Service">Vehicle Service</option>
                    <option value="Plumbing / Electrical">Plumbing / Electrical</option>
                    <option value="Appliance">Appliance</option>
                    <option value="Home Painting">Home Painting</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Frequency
                  </label>
                  <select
                    value={frequency}
                    onChange={e => setFrequency(e.target.value as any)}
                    className="w-full text-xs p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                  >
                    <option value="Every 3 Months">Every 3 Months</option>
                    <option value="Every 6 Months">Every 6 Months</option>
                    <option value="Yearly">Yearly</option>
                    <option value="One-Time">One-Time</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Next Due Date
                  </label>
                  <input
                    type="date"
                    value={nextDueDate}
                    onChange={e => setNextDueDate(e.target.value)}
                    className="w-full text-xs p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Estimated Cost (₹)
                  </label>
                  <input
                    type="number"
                    placeholder="1200"
                    value={estimatedCost}
                    onChange={e => setEstimatedCost(e.target.value)}
                    className="w-full text-xs p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Technician / Service Center Contact
                </label>
                <input
                  type="text"
                  placeholder="e.g., Urban Company (+91 98401 00000)"
                  value={technicianContact}
                  onChange={e => setTechnicianContact(e.target.value)}
                  className="w-full text-xs p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-500 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl text-xs font-bold text-white bg-teal-600 hover:bg-teal-700 shadow-md shadow-teal-600/20"
                >
                  Schedule Task
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
