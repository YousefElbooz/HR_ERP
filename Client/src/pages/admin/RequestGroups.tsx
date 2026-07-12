import { useState, useEffect } from 'react';
import { api } from '../../lib/api';

export function RequestGroups() {
  const [groups, setGroups] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  // Form
  const [nameEn, setNameEn] = useState('');
  const [nameAr, setNameAr] = useState('');
  const [isActive, setIsActive] = useState(true);
  const [inactiveReason, setInactiveReason] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);

  useEffect(() => {
    fetchGroups();
  }, []);

  const fetchGroups = async () => {
    setIsLoading(true);
    try {
      const data = await api.get('/request-type-groups');
      setGroups(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const payload = {
        name_en: nameEn,
        name_ar: nameAr,
        is_active: isActive,
        inactive_reason: !isActive ? inactiveReason : null
      };

      if (editingId) {
        await api.put(`/request-type-groups/${editingId}`, payload);
      } else {
        await api.post('/request-type-groups', payload);
      }

      setNameEn('');
      setNameAr('');
      setIsActive(true);
      setInactiveReason('');
      setEditingId(null);
      fetchGroups();
    } catch (err: any) {
      alert(err.response?.data?.message || 'Error saving group');
    }
  };

  const handleEdit = (g: any) => {
    setEditingId(g.id);
    setNameEn(g.name_en);
    setNameAr(g.name_ar || '');
    setIsActive(g.is_active);
    setInactiveReason(g.inactive_reason || '');
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete group?')) return;
    try {
      await api.delete(`/request-type-groups/${id}`);
      fetchGroups();
    } catch (err: any) {
      alert(err.response?.data?.message || 'Error deleting group');
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="mb-2">
        <h1 className="text-3xl font-bold text-white tracking-tight mb-2">Request Type Groups</h1>
        <p className="text-sm text-zinc-400">Manage parent groups for HR request types.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 bg-zinc-900/50 rounded-xl border border-zinc-800/80 p-6 h-fit">
          <h3 className="text-lg font-bold text-white mb-4">{editingId ? 'Edit Group' : 'New Group'}</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider block mb-2">Name EN</label>
              <input 
                required
                value={nameEn}
                onChange={e => setNameEn(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider block mb-2">Name AR</label>
              <input 
                required
                value={nameAr}
                onChange={e => setNameAr(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
              />
            </div>
            <div className="flex items-center gap-3">
              <input 
                type="checkbox"
                checked={isActive}
                onChange={e => setIsActive(e.target.checked)}
                className="w-5 h-5 accent-indigo-500"
              />
              <label className="text-sm font-bold text-white">Active Status</label>
            </div>
            {!isActive && (
              <div>
                <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider block mb-2">Inactive Reason</label>
                <input 
                  required
                  value={inactiveReason}
                  onChange={e => setInactiveReason(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                />
              </div>
            )}
            <div className="pt-2 flex gap-2">
              <button type="submit" className="flex-1 bg-indigo-500 text-white font-bold px-4 py-3 rounded-lg hover:bg-indigo-400">
                {editingId ? 'Update' : 'Create'}
              </button>
              {editingId && (
                <button type="button" onClick={() => {
                  setEditingId(null);
                  setNameEn('');
                  setNameAr('');
                  setIsActive(true);
                }} className="flex-1 bg-zinc-800 text-white font-bold px-4 py-3 rounded-lg hover:bg-zinc-700">
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        <div className="lg:col-span-2 bg-zinc-900/50 rounded-xl border border-zinc-800/80 p-6 min-h-[400px]">
          <h3 className="text-lg font-bold text-white mb-4">Groups List</h3>
          {isLoading ? (
            <div className="text-zinc-500">Loading...</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-zinc-800">
                    <th className="py-3 px-4 text-xs font-bold text-zinc-400 uppercase tracking-wider">Name (EN/AR)</th>
                    <th className="py-3 px-4 text-xs font-bold text-zinc-400 uppercase tracking-wider">Status</th>
                    <th className="py-3 px-4 text-xs font-bold text-zinc-400 uppercase tracking-wider">Linked Types</th>
                    <th className="py-3 px-4 text-xs font-bold text-zinc-400 uppercase tracking-wider text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {groups.map(g => (
                    <tr key={g.id} className="border-b border-zinc-800/50 hover:bg-zinc-800/20">
                      <td className="py-3 px-4">
                        <div className="font-semibold text-white">{g.name_en}</div>
                        <div className="text-xs text-zinc-500">{g.name_ar}</div>
                      </td>
                      <td className="py-3 px-4">
                        <span className={`px-2 py-1 rounded-full text-[10px] font-bold ${g.is_active ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'}`}>
                          {g.is_active ? 'ACTIVE' : 'INACTIVE'}
                        </span>
                        {!g.is_active && g.inactive_reason && (
                          <div className="text-[10px] text-zinc-500 mt-1">Reason: {g.inactive_reason}</div>
                        )}
                      </td>
                      <td className="py-3 px-4 text-sm text-zinc-400">{g.request_types_count || 0}</td>
                      <td className="py-3 px-4 text-right space-x-2">
                        <button onClick={() => handleEdit(g)} className="text-indigo-400 hover:text-indigo-300 text-sm font-semibold">Edit</button>
                        <button onClick={() => handleDelete(g.id)} className="text-red-400 hover:text-red-300 text-sm font-semibold">Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
