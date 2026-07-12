import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { api } from '../lib/api';
import { useAuth } from '../contexts/AuthContext';

export function RequestsPortal() {
  const { user } = useAuth();
  const [requests, setRequests] = useState<any[]>([]);
  const [requestTypes, setRequestTypes] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Form State
  const [selectedType, setSelectedType] = useState('');
  const [description, setDescription] = useState('');
  const [reason, setReason] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [numberOfDays, setNumberOfDays] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const [reqs, types] = await Promise.all([
        api.get('/requests'),
        api.get('/request-types')
      ]);
      setRequests(reqs);
      setRequestTypes(types);
      if (types.length > 0) setSelectedType(types[0].id);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedType) return;
    setIsSubmitting(true);
    try {
      await api.post('/requests', {
        request_type_id: selectedType,
        description,
        reason,
        start_date: startDate || undefined,
        end_date: endDate || undefined,
        number_of_days: numberOfDays ? parseFloat(numberOfDays) : undefined,
      });
      // Reset form
      setDescription('');
      setReason('');
      setStartDate('');
      setEndDate('');
      setNumberOfDays('');
      
      fetchData(); // refresh list
    } catch (err) {
      console.error(err);
      alert('Failed to submit request');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleApprove = async (id: string) => {
    try {
      await api.post(`/requests/${id}/approve`, {});
      fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="mb-2">
        <h1 className="text-3xl font-bold text-white tracking-tight mb-2">Request Portal</h1>
        <p className="text-sm text-zinc-400 max-w-2xl">
          Track employee submissions, manage approvals, and view timeline history.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 bg-zinc-900/50 rounded-xl border border-zinc-800/80 p-6 h-fit">
          <h3 className="text-lg font-bold text-white mb-4">New Request</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider block mb-2">Request Type</label>
              <select 
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
              >
                {requestTypes.map(t => (
                  <option key={t.id} value={t.id}>{t.name_en}</option>
                ))}
              </select>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider block mb-2">Start Date</label>
                <input 
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider block mb-2">End Date</label>
                <input 
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider block mb-2">Duration (Days)</label>
              <input 
                type="number"
                step="0.5"
                min="0"
                value={numberOfDays}
                onChange={(e) => setNumberOfDays(e.target.value)}
                placeholder="e.g. 1.5"
                className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider block mb-2">Reason</label>
              <textarea 
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 h-20 resize-none"
                placeholder="Business Justification..."
              />
            </div>

            <div>
              <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider block mb-2">Additional Description</label>
              <textarea 
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 h-20 resize-none"
                placeholder="Other details..."
              />
            </div>

            <button disabled={isSubmitting} className="w-full bg-indigo-500 text-white font-bold px-4 py-3 rounded-lg hover:bg-indigo-400 transition-colors disabled:opacity-50">
              {isSubmitting ? 'Submitting...' : 'Submit Request'}
            </button>
          </form>
        </div>

        <div className="lg:col-span-2 bg-zinc-900/50 rounded-xl border border-zinc-800/80 p-6 min-h-[400px]">
          <h3 className="text-lg font-bold text-white mb-4">Your Requests</h3>
          
          {isLoading ? (
            <div className="text-zinc-500">Loading requests...</div>
          ) : requests.length === 0 ? (
            <div className="text-zinc-500">No requests found.</div>
          ) : (
            <div className="space-y-4">
              {requests.map(req => (
                <div key={req.id} className="bg-zinc-950 border border-zinc-800 rounded-lg p-5 flex flex-col gap-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-semibold text-white text-lg">{req.request_type?.name_en}</h4>
                      {req.reason && <p className="text-sm text-zinc-300 font-medium mt-1">Reason: {req.reason}</p>}
                      {req.description && <p className="text-sm text-zinc-500 italic">Desc: {req.description}</p>}
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                      req.status === 'approved' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400'
                    }`}>
                      {req.status}
                    </span>
                  </div>
                  
                  {(req.start_date || req.end_date || req.number_of_days) && (
                    <div className="flex gap-4 border-t border-zinc-800 pt-3 mt-1">
                      {req.start_date && (
                        <div className="flex flex-col">
                          <span className="text-[10px] text-zinc-500 uppercase tracking-wider font-bold">Start</span>
                          <span className="text-sm text-zinc-300">{req.start_date}</span>
                        </div>
                      )}
                      {req.end_date && (
                        <div className="flex flex-col">
                          <span className="text-[10px] text-zinc-500 uppercase tracking-wider font-bold">End</span>
                          <span className="text-sm text-zinc-300">{req.end_date}</span>
                        </div>
                      )}
                      {req.number_of_days && (
                        <div className="flex flex-col">
                          <span className="text-[10px] text-zinc-500 uppercase tracking-wider font-bold">Duration</span>
                          <span className="text-sm text-zinc-300">{req.number_of_days} days</span>
                        </div>
                      )}
                    </div>
                  )}

                  {user?.role === 'company_admin' && req.status === 'pending' && (
                    <div className="flex justify-end border-t border-zinc-800 pt-3 mt-1">
                      <button 
                        onClick={() => handleApprove(req.id)}
                        className="bg-white text-zinc-950 px-4 py-1.5 rounded-md font-bold text-sm hover:bg-zinc-200 transition-colors"
                      >
                        Approve Request
                      </button>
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
