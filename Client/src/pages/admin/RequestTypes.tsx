import { useState, useEffect } from 'react';
import { api } from '../../lib/api';

export function RequestTypes() {
  const [types, setTypes] = useState<any[]>([]);
  const [groups, setGroups] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form
  const [nameEn, setNameEn] = useState('');
  const [nameAr, setNameAr] = useState('');
  const [code, setCode] = useState('');
  const [groupId, setGroupId] = useState('');
  const [slaHours, setSlaHours] = useState('24');
  const [balanceMode, setBalanceMode] = useState('none');
  const [balance, setBalance] = useState('');
  const [unitType, setUnitType] = useState('day');
  const [resetsEvery, setResetsEvery] = useState('year');
  const [effectType, setEffectType] = useState('none');
  const [isActive, setIsActive] = useState(true);
  const [isReturnable, setIsReturnable] = useState(false);
  const [requiredFields, setRequiredFields] = useState<string[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const [tRes, gRes] = await Promise.all([
        api.get('/admin-request-types'),
        api.get('/request-type-groups')
      ]);
      setTypes(tRes);
      setGroups(gRes);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleToggleField = (field: string) => {
    setRequiredFields(prev => 
      prev.includes(field) ? prev.filter(f => f !== field) : [...prev, field]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const payload = {
        name_en: nameEn,
        name_ar: nameAr,
        code,
        group_id: groupId || null,
        sla_hours: parseInt(slaHours),
        balance_mode: balanceMode,
        balance: balanceMode === 'fixed' ? parseFloat(balance) : null,
        unit_type: balanceMode === 'fixed' ? unitType : null,
        resets_every: balanceMode === 'fixed' ? resetsEvery : null,
        effect_type: effectType,
        is_active: isActive,
        is_returnable: isReturnable,
        required_fields: requiredFields
      };

      if (editingId) {
        await api.put(`/admin-request-types/${editingId}`, payload);
      } else {
        await api.post('/admin-request-types', payload);
      }

      // Reset
      setEditingId(null);
      setNameEn('');
      setNameAr('');
      setCode('');
      setGroupId('');
      setSlaHours('24');
      setBalanceMode('none');
      setBalance('');
      setUnitType('day');
      setResetsEvery('year');
      setEffectType('none');
      setIsActive(true);
      setIsReturnable(false);
      setRequiredFields([]);
      
      fetchData();
    } catch (err: any) {
      alert(err.response?.data?.message || 'Error saving request type');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEdit = (t: any) => {
    setEditingId(t.id);
    setNameEn(t.name_en);
    setNameAr(t.name_ar || '');
    setCode(t.code || '');
    setGroupId(t.group_id || '');
    setSlaHours(t.sla_hours?.toString() || '24');
    setBalanceMode(t.balance_mode);
    setBalance(t.balance?.toString() || '');
    setUnitType(t.unit_type || 'day');
    setResetsEvery(t.resets_every || 'year');
    setEffectType(t.effect_type);
    setIsActive(t.is_active);
    setIsReturnable(t.is_returnable);
    setRequiredFields(t.required_fields || []);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete request type?')) return;
    try {
      await api.delete(`/admin-request-types/${id}`);
      fetchData();
    } catch (err: any) {
      alert('Error deleting request type');
    }
  };

  const dynamicFieldOptions = ['start_date', 'end_date', 'number_of_days', 'reason', 'attachment'];

  return (
    <div className="flex flex-col gap-6">
      <div className="mb-2">
        <h1 className="text-3xl font-bold text-white tracking-tight mb-2">Request Types Configuration</h1>
        <p className="text-sm text-zinc-400">Dynamically build request forms and rules for employees.</p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-1 bg-zinc-900/50 rounded-xl border border-zinc-800/80 p-6 h-fit max-h-[80vh] overflow-y-auto">
          <h3 className="text-lg font-bold text-white mb-4">{editingId ? 'Edit Type' : 'New Type'}</h3>
          <form onSubmit={handleSubmit} className="space-y-6">
            
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-indigo-400 border-b border-zinc-800 pb-2">Basic Info</h4>
              <div>
                <label className="text-xs font-bold text-zinc-400 uppercase block mb-2">Name EN</label>
                <input required value={nameEn} onChange={e => setNameEn(e.target.value)} className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2 text-sm text-white focus:ring-2 focus:ring-indigo-500/50" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-zinc-400 uppercase block mb-2">Code</label>
                  <input value={code} onChange={e => setCode(e.target.value)} className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2 text-sm text-white focus:ring-2 focus:ring-indigo-500/50" />
                </div>
                <div>
                  <label className="text-xs font-bold text-zinc-400 uppercase block mb-2">Group</label>
                  <select value={groupId} onChange={e => setGroupId(e.target.value)} className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2 text-sm text-white focus:ring-2 focus:ring-indigo-500/50">
                    <option value="">None</option>
                    {groups.map(g => <option key={g.id} value={g.id}>{g.name_en}</option>)}
                  </select>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-sm font-bold text-indigo-400 border-b border-zinc-800 pb-2">Processing & Rules</h4>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-zinc-400 uppercase block mb-2">Balance Mode</label>
                  <select value={balanceMode} onChange={e => setBalanceMode(e.target.value)} className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2 text-sm text-white focus:ring-2 focus:ring-indigo-500/50">
                    <option value="none">None</option>
                    <option value="fixed">Fixed</option>
                    <option value="policy">Policy (Rule Engine)</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold text-zinc-400 uppercase block mb-2">Effect Type</label>
                  <select value={effectType} onChange={e => setEffectType(e.target.value)} className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2 text-sm text-white focus:ring-2 focus:ring-indigo-500/50">
                    <option value="none">None</option>
                    <option value="vacation">Vacation</option>
                    <option value="permission">Permission</option>
                    <option value="work_from_home">Work From Home</option>
                    <option value="leave_salary_deduction">Leave Salary Deduction</option>
                    <option value="over_time">Over Time</option>
                  </select>
                </div>
              </div>

              {balanceMode === 'fixed' && (
                <div className="grid grid-cols-3 gap-4 mt-4 p-4 bg-zinc-950/50 rounded-lg border border-zinc-800">
                  <div>
                    <label className="text-xs font-bold text-zinc-400 uppercase block mb-2">Balance Amount</label>
                    <input type="number" step="0.5" required value={balance} onChange={e => setBalance(e.target.value)} className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-2 text-sm text-white focus:ring-2 focus:ring-indigo-500/50" />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-zinc-400 uppercase block mb-2">Unit Type</label>
                    <select value={unitType} onChange={e => setUnitType(e.target.value)} className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-2 text-sm text-white focus:ring-2 focus:ring-indigo-500/50">
                      <option value="day">Day</option>
                      <option value="hour">Hour</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-bold text-zinc-400 uppercase block mb-2">Resets Every</label>
                    <select value={resetsEvery} onChange={e => setResetsEvery(e.target.value)} className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-2 text-sm text-white focus:ring-2 focus:ring-indigo-500/50">
                      <option value="month">Month</option>
                      <option value="year">Year</option>
                      <option value="never">Never (Lifetime)</option>
                    </select>
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-4">
              <h4 className="text-sm font-bold text-indigo-400 border-b border-zinc-800 pb-2">Dynamic Form Fields</h4>
              <p className="text-xs text-zinc-500">Select which fields the employee must fill out when creating this request.</p>
              <div className="grid grid-cols-2 gap-3">
                {dynamicFieldOptions.map(f => (
                  <label key={f} className="flex items-center gap-2 cursor-pointer">
                    <input 
                      type="checkbox" 
                      checked={requiredFields.includes(f)}
                      onChange={() => handleToggleField(f)}
                      className="w-4 h-4 accent-indigo-500"
                    />
                    <span className="text-sm text-zinc-300 capitalize">{f.replace(/_/g, ' ')}</span>
                  </label>
                ))}
              </div>
            </div>

            <button disabled={isSubmitting} type="submit" className="w-full bg-indigo-500 text-white font-bold px-4 py-3 rounded-lg hover:bg-indigo-400 disabled:opacity-50">
              {editingId ? 'Update Configuration' : 'Create Configuration'}
            </button>
            {editingId && (
              <button type="button" onClick={() => setEditingId(null)} className="w-full bg-zinc-800 text-white font-bold px-4 py-3 rounded-lg hover:bg-zinc-700 mt-2">
                Cancel
              </button>
            )}
          </form>
        </div>

        <div className="xl:col-span-2 bg-zinc-900/50 rounded-xl border border-zinc-800/80 p-6 min-h-[400px]">
          <h3 className="text-lg font-bold text-white mb-4">Request Types</h3>
          {isLoading ? (
            <div className="text-zinc-500">Loading...</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {types.map(t => (
                <div key={t.id} className="bg-zinc-950 border border-zinc-800 rounded-lg p-5">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h4 className="font-bold text-white text-lg">{t.name_en}</h4>
                      <div className="text-xs text-zinc-500">{t.group?.name_en || 'No Group'} • Code: {t.code || 'N/A'}</div>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => handleEdit(t)} className="text-indigo-400 hover:text-indigo-300 text-sm font-semibold">Edit</button>
                      <button onClick={() => handleDelete(t.id)} className="text-red-400 hover:text-red-300 text-sm font-semibold">Delete</button>
                    </div>
                  </div>
                  <div className="mt-4 grid grid-cols-2 gap-y-2 text-sm">
                    <div className="text-zinc-400">Balance Mode: <span className="text-white capitalize">{t.balance_mode}</span></div>
                    <div className="text-zinc-400">Effect Type: <span className="text-white capitalize">{t.effect_type.replace(/_/g, ' ')}</span></div>
                  </div>
                  {t.required_fields && t.required_fields.length > 0 && (
                    <div className="mt-3 pt-3 border-t border-zinc-800/50">
                      <div className="text-xs font-bold text-zinc-500 mb-1">REQUIRED FIELDS:</div>
                      <div className="flex flex-wrap gap-2">
                        {t.required_fields.map((f: string) => (
                          <span key={f} className="px-2 py-1 bg-zinc-800 rounded text-[10px] text-zinc-300 capitalize">{f.replace(/_/g, ' ')}</span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
