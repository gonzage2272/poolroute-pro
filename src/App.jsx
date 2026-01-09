import React, { useState, useRef, useEffect } from 'react';

const App = () => {
  // Load customers from localStorage on initial render
  const [customers, setCustomers] = useState(() => {
    const saved = localStorage.getItem('poolroute-customers');
    if (saved) {
      return JSON.parse(saved);
    }
    return [];
  });

  // Save to localStorage whenever customers change
  useEffect(() => {
    localStorage.setItem('poolroute-customers', JSON.stringify(customers));
  }, [customers]);

  const [showAddForm, setShowAddForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDay, setFilterDay] = useState('All');

  const emptyCustomer = {
    name: '',
    address: '',
    phone: '',
    email: '',
    poolType: 'In-ground',
    poolSurface: 'Plaster',
    poolSize: '',
    hasHeater: false,
    hasSaltSystem: false,
    serviceDay: 'Monday',
    gateCode: '',
    notes: '',
    monthlyRate: '',
  };

  const [newCustomer, setNewCustomer] = useState(emptyCustomer);
  const [editCustomer, setEditCustomer] = useState(null);

  const serviceDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const poolTypes = ['In-ground', 'Above-ground', 'Semi-inground'];
  const poolSurfaces = ['Plaster', 'Pebble Tec', 'Vinyl', 'Fiberglass', 'Tile'];

  const handleAddCustomer = () => {
    if (!newCustomer.name || !newCustomer.address) return;
    setCustomers([...customers, { ...newCustomer, id: Date.now(), monthlyRate: Number(newCustomer.monthlyRate) || 0 }]);
    setNewCustomer(emptyCustomer);
    setShowAddForm(false);
  };

  const handleEditStart = (customer) => {
    setEditingId(customer.id);
    setEditCustomer({ ...customer });
  };

  const handleEditSave = () => {
    setCustomers(customers.map(c => c.id === editingId ? { ...editCustomer, monthlyRate: Number(editCustomer.monthlyRate) || 0 } : c));
    setEditingId(null);
    setEditCustomer(null);
  };

  const handleEditCancel = () => {
    setEditingId(null);
    setEditCustomer(null);
  };

  const handleDelete = (id) => {
    if (confirm('Remove this customer from your route?')) {
      setCustomers(customers.filter(c => c.id !== id));
    }
  };

  const filteredCustomers = customers.filter(c => {
    const matchesSearch = c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         c.address.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDay = filterDay === 'All' || c.serviceDay === filterDay;
    return matchesSearch && matchesDay;
  });

  const totalMonthlyRevenue = customers.reduce((sum, c) => sum + (c.monthlyRate || 0), 0);
  const poolsToday = customers.filter(c => c.serviceDay === new Date().toLocaleDateString('en-US', { weekday: 'long' })).length;

  const CustomerForm = ({ data, setData, onSave, onCancel, saveText }) => {
    const formRefs = useRef({});
    
    const fieldOrder = [
      'name', 'address', 'phone', 'email', 'serviceDay', 'monthlyRate',
      'poolType', 'poolSurface', 'poolSize', 'gateCode', 'notes'
    ];

    const focusNextField = (currentField) => {
      const currentIndex = fieldOrder.indexOf(currentField);
      if (currentIndex < fieldOrder.length - 1) {
        const nextField = fieldOrder[currentIndex + 1];
        if (formRefs.current[nextField]) {
          formRefs.current[nextField].focus();
        }
      }
    };

    const handleKeyDown = (e, fieldName) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        focusNextField(fieldName);
      }
    };

    return (
      <div className="bg-white rounded-xl shadow-lg p-6 mb-6 border-l-4 border-cyan-500">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Customer Name *</label>
            <input
              ref={el => formRefs.current['name'] = el}
              type="text"
              value={data.name}
              onChange={(e) => setData({ ...data, name: e.target.value })}
              onKeyDown={(e) => handleKeyDown(e, 'name')}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
              placeholder="Smith Family"
              autoFocus
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Service Address *</label>
            <input
              ref={el => formRefs.current['address'] = el}
              type="text"
              value={data.address}
              onChange={(e) => setData({ ...data, address: e.target.value })}
              onKeyDown={(e) => handleKeyDown(e, 'address')}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
              placeholder="123 Main St"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Phone</label>
            <input
              ref={el => formRefs.current['phone'] = el}
              type="tel"
              value={data.phone}
              onChange={(e) => setData({ ...data, phone: e.target.value })}
              onKeyDown={(e) => handleKeyDown(e, 'phone')}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
              placeholder="(555) 123-4567"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Email</label>
            <input
              ref={el => formRefs.current['email'] = el}
              type="email"
              value={data.email}
              onChange={(e) => setData({ ...data, email: e.target.value })}
              onKeyDown={(e) => handleKeyDown(e, 'email')}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
              placeholder="customer@email.com"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Service Day</label>
            <select
              ref={el => formRefs.current['serviceDay'] = el}
              value={data.serviceDay}
              onChange={(e) => setData({ ...data, serviceDay: e.target.value })}
              onKeyDown={(e) => handleKeyDown(e, 'serviceDay')}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
            >
              {serviceDays.map(day => <option key={day} value={day}>{day}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Monthly Rate ($)</label>
            <input
              ref={el => formRefs.current['monthlyRate'] = el}
              type="number"
              value={data.monthlyRate}
              onChange={(e) => setData({ ...data, monthlyRate: e.target.value })}
              onKeyDown={(e) => handleKeyDown(e, 'monthlyRate')}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
              placeholder="150"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Pool Type</label>
            <select
              ref={el => formRefs.current['poolType'] = el}
              value={data.poolType}
              onChange={(e) => setData({ ...data, poolType: e.target.value })}
              onKeyDown={(e) => handleKeyDown(e, 'poolType')}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
            >
              {poolTypes.map(type => <option key={type} value={type}>{type}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Surface Type</label>
            <select
              ref={el => formRefs.current['poolSurface'] = el}
              value={data.poolSurface}
              onChange={(e) => setData({ ...data, poolSurface: e.target.value })}
              onKeyDown={(e) => handleKeyDown(e, 'poolSurface')}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
            >
              {poolSurfaces.map(surface => <option key={surface} value={surface}>{surface}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Pool Size (gallons)</label>
            <input
              ref={el => formRefs.current['poolSize'] = el}
              type="text"
              value={data.poolSize}
              onChange={(e) => setData({ ...data, poolSize: e.target.value })}
              onKeyDown={(e) => handleKeyDown(e, 'poolSize')}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
              placeholder="15,000"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Gate Code / Access</label>
            <input
              ref={el => formRefs.current['gateCode'] = el}
              type="text"
              value={data.gateCode}
              onChange={(e) => setData({ ...data, gateCode: e.target.value })}
              onKeyDown={(e) => handleKeyDown(e, 'gateCode')}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
              placeholder="1234# or 'Side gate'"
            />
          </div>
          <div className="flex items-center gap-6 pt-6">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={data.hasHeater}
                onChange={(e) => setData({ ...data, hasHeater: e.target.checked })}
                className="w-5 h-5 text-cyan-500 rounded focus:ring-cyan-500"
              />
              <span className="text-sm text-gray-700">🔥 Has Heater</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={data.hasSaltSystem}
                onChange={(e) => setData({ ...data, hasSaltSystem: e.target.checked })}
                className="w-5 h-5 text-cyan-500 rounded focus:ring-cyan-500"
              />
              <span className="text-sm text-gray-700">🧂 Salt System</span>
            </label>
          </div>
          <div className="md:col-span-2 lg:col-span-3">
            <label className="block text-sm font-medium text-gray-600 mb-1">Service Notes</label>
            <textarea
              ref={el => formRefs.current['notes'] = el}
              value={data.notes}
              onChange={(e) => setData({ ...data, notes: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
              rows={2}
              placeholder="Dog in yard, equipment location, special instructions..."
            />
          </div>
        </div>
        <div className="flex gap-3 mt-6">
          <button
            onClick={onSave}
            className="px-6 py-2 bg-cyan-500 text-white rounded-lg hover:bg-cyan-600 transition-colors font-medium"
          >
            {saveText}
          </button>
          <button
            onClick={onCancel}
            className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
          >
            Cancel
          </button>
        </div>
        <p className="text-xs text-gray-400 mt-3">💡 Tip: Press Enter to move to the next field</p>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-blue-50 to-sky-100">
      {/* Header */}
      <header className="bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="text-4xl">🏊</div>
              <div>
                <h1 className="text-2xl font-bold tracking-tight">PoolRoute Pro</h1>
                <p className="text-cyan-100 text-sm">Customer Management for Pool Pros</p>
              </div>
            </div>
            <button
              onClick={() => setShowAddForm(true)}
              className="flex items-center gap-2 px-5 py-2.5 bg-white text-cyan-600 rounded-lg font-semibold hover:bg-cyan-50 transition-colors shadow-md"
            >
              <span className="text-xl">+</span> Add Pool
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-xl p-5 shadow-md border-t-4 border-cyan-500">
            <div className="text-gray-500 text-sm font-medium">Total Pools</div>
            <div className="text-3xl font-bold text-gray-800">{customers.length}</div>
          </div>
          <div className="bg-white rounded-xl p-5 shadow-md border-t-4 border-green-500">
            <div className="text-gray-500 text-sm font-medium">Monthly Revenue</div>
            <div className="text-3xl font-bold text-green-600">${totalMonthlyRevenue.toLocaleString()}</div>
          </div>
          <div className="bg-white rounded-xl p-5 shadow-md border-t-4 border-orange-500">
            <div className="text-gray-500 text-sm font-medium">Pools Today</div>
            <div className="text-3xl font-bold text-orange-600">{poolsToday}</div>
          </div>
        </div>

        {/* Add Form */}
        {showAddForm && (
          <CustomerForm
            data={newCustomer}
            setData={setNewCustomer}
            onSave={handleAddCustomer}
            onCancel={() => { setShowAddForm(false); setNewCustomer(emptyCustomer); }}
            saveText="Add to Route"
          />
        )}

        {/* Filters */}
        <div className="bg-white rounded-xl p-4 shadow-md mb-6 flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <input
              type="text"
              placeholder="Search by name or address..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
            />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600 font-medium">Route Day:</span>
            <select
              value={filterDay}
              onChange={(e) => setFilterDay(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
            >
              <option value="All">All Days</option>
              {serviceDays.map(day => <option key={day} value={day}>{day}</option>)}
            </select>
          </div>
        </div>

        {/* Customer List */}
        <div className="space-y-4">
          {filteredCustomers.length === 0 ? (
            <div className="bg-white rounded-xl p-12 text-center shadow-md">
              <div className="text-6xl mb-4">🏊</div>
              <p className="text-gray-500 text-lg">
                {customers.length === 0 
                  ? "No pools yet. Add your first customer to get started!"
                  : "No pools match your search."}
              </p>
            </div>
          ) : (
            filteredCustomers.map(customer => (
              <div key={customer.id}>
                {editingId === customer.id ? (
                  <CustomerForm
                    data={editCustomer}
                    setData={setEditCustomer}
                    onSave={handleEditSave}
                    onCancel={handleEditCancel}
                    saveText="Save Changes"
                  />
                ) : (
                  <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="flex flex-col lg:flex-row">
                      {/* Main Info */}
                      <div className="flex-1 p-5">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h3 className="text-lg font-semibold text-gray-800">{customer.name}</h3>
                            <p className="text-gray-600">{customer.address}</p>
                          </div>
                          <span className="px-3 py-1 bg-cyan-100 text-cyan-700 rounded-full text-sm font-medium">
                            {customer.serviceDay}
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-gray-600">
                          <span>📞 {customer.phone || '—'}</span>
                          <span>✉️ {customer.email || '—'}</span>
                          <span>🔑 {customer.gateCode || '—'}</span>
                        </div>
                      </div>

                      {/* Pool Info */}
                      <div className="lg:w-72 bg-gradient-to-br from-cyan-50 to-blue-50 p-5 border-t lg:border-t-0 lg:border-l border-gray-100">
                        <div className="grid grid-cols-2 gap-3 text-sm">
                          <div>
                            <span className="text-gray-500">Type</span>
                            <p className="font-medium text-gray-800">{customer.poolType}</p>
                          </div>
                          <div>
                            <span className="text-gray-500">Surface</span>
                            <p className="font-medium text-gray-800">{customer.poolSurface}</p>
                          </div>
                          <div>
                            <span className="text-gray-500">Size</span>
                            <p className="font-medium text-gray-800">{customer.poolSize ? `${customer.poolSize} gal` : '—'}</p>
                          </div>
                          <div>
                            <span className="text-gray-500">Rate</span>
                            <p className="font-semibold text-green-600">${customer.monthlyRate}/mo</p>
                          </div>
                        </div>
                        <div className="flex gap-3 mt-3">
                          {customer.hasHeater && (
                            <span className="px-2 py-1 bg-orange-100 text-orange-700 rounded text-xs font-medium">🔥 Heater</span>
                          )}
                          {customer.hasSaltSystem && (
                            <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">🧂 Salt</span>
                          )}
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex lg:flex-col justify-end gap-2 p-4 bg-gray-50 border-t lg:border-t-0 lg:border-l border-gray-100">
                        <button
                          onClick={() => handleEditStart(customer)}
                          className="px-4 py-2 text-cyan-600 hover:bg-cyan-100 rounded-lg transition-colors text-sm font-medium"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(customer.id)}
                          className="px-4 py-2 text-red-600 hover:bg-red-100 rounded-lg transition-colors text-sm font-medium"
                        >
                          Remove
                        </button>
                      </div>
                    </div>

                    {/* Notes */}
                    {customer.notes && (
                      <div className="px-5 py-3 bg-amber-50 border-t border-amber-100">
                        <p className="text-sm text-amber-800">
                          <span className="font-medium">📝 Notes:</span> {customer.notes}
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-12 py-6 text-center text-gray-500 text-sm">
        <p>PoolRoute Pro — Built for Pool Service Professionals 💧</p>
      </footer>
    </div>
  );
};

export default App;
