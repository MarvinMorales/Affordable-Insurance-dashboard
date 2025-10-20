import { useCallback, useEffect, useState } from 'react';
import { Client } from '../types/client';
import ClientCard from './clientCard';
import ClientModal from './clientModal';
import useStore from '../hooks/useStore';
import { Search, Filter, Users, AlertCircle, User } from 'lucide-react';


const ClientManagement = () => {
  const { toggleCreateClientModal, insuredClients, updateGlobalState } = useStore();

  const [clients, setClients] = useState<Client[]>([]);
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [initialTab, setInitialTab] = useState<string>('info');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  useEffect(() => {
    if (toggleCreateClientModal) setModalOpen(true);
  }, [toggleCreateClientModal]);

  useEffect(() => {
    const result = insuredClients.map((elem: Record<string, any>) => elem.body);
    setClients(result);
  }, [setClients, insuredClients])

  const handleClientClick = (client: Client) => {
    setSelectedClient(client);
    setInitialTab('info');
    setModalOpen(true);
  };

  const handleTaskClick = (client: Client) => {
    setSelectedClient(client);
    setInitialTab('tasks');
    setModalOpen(true);
  };

  const handleClientSave = (updatedClient: Client) => {
    setClients(prev => 
      prev.map(client => 
        client.id === updatedClient.id ? updatedClient : client
      )
    );
  };

  const handleOnClose = useCallback(() => {
        setModalOpen(false);
        setSelectedClient(null);
        setInitialTab('basic');
        updateGlobalState("temporaryInsuredClient", {} as Client)
  }, []);

  const filteredClients = useCallback(() => {
    return clients.filter((client: Record<string, any>) => {
      const matchesSearch = client.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          client.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          client.agent.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === 'all' || client.status === statusFilter;
      return matchesSearch && matchesStatus;
    })
  }, [clients]);


  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 mt-10">
      <div className="max-w-[95%] mx-auto">
        {/* Header */}
        <div className="mb-8">
          

          {/* Search and Filters */}
          <div className="flex flex-col sm:flex-row gap-4 bg-white p-4 rounded-xl shadow-sm border border-gray-100 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search clients by name, ID, or agent..."
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <div className="flex items-center space-x-2">
              <Filter className="w-5 h-5 text-gray-400" />
              <select
                className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="paused">Paused</option>
                <option value="canceled">Canceled</option>
                <option value="not enrolled">Not Enrolled</option>
              </select>
            </div>
          </div>

          {/* Stats */}
          {/* <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
              <div className="text-2xl font-bold text-blue-600">{clients.length}</div>
              <div className="text-sm text-gray-600">Total Clients</div>
            </div>
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
              <div className="text-2xl font-bold text-green-600">
                {clients.filter(c => c.status === 'active').length}
              </div>
              <div className="text-sm text-gray-600">Active</div>
            </div>
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
              <div className="text-2xl font-bold text-yellow-600">
                {clients.filter(c => c.status === 'paused').length}
              </div>
              <div className="text-sm text-gray-600">Paused</div>
            </div>
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
              <div className="text-2xl font-bold text-red-600">
                {clients.reduce((acc, client) => acc + client.pendingTasks.length, 0)}
              </div>
              <div className="text-sm text-gray-600">Pending Tasks</div>
            </div>
          </div> */}
        </div>

        {/* Main Content Area */}
        <div className="flex gap-6">
          {/* Client Cards Grid */}
          <div className="flex-1">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredClients().map((client) => (
                <ClientCard
                  key={client.id}
                  client={client}
                  onClick={() => handleClientClick(client)}
                />
              ))}
            </div>

            {filteredClients().length === 0 && (
              <div className="text-center py-12">
                <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-12 h-12 text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">No clients found</h3>
                <p className="text-gray-500">Try adjusting your search or filter criteria</p>
              </div>
            )}
          </div>

          {/* Pending Tasks Sidebar */}
          <div className="w-[400px] flex-shrink-0">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 sticky top-6">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg flex items-center justify-center">
                  <AlertCircle className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-gray-900">Pending Tasks</h2>
                  <p className="text-sm text-gray-500">
                    {clients.reduce((acc, client) => acc + client.pendingTasks.length, 0)} total tasks
                  </p>
                </div>
              </div>

              <div className="space-y-3 max-h-96 overflow-y-auto">
                {clients.map(client => 
                  client.pendingTasks.map(task => (
                    <div
                      key={`${client.id}-${task.id}`}
                      className="bg-gray-50 rounded-lg p-4 cursor-pointer hover:bg-gray-100 transition-colors border border-gray-200 hover:border-orange-300"
                      onClick={() => handleTaskClick(client)}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="font-medium text-gray-900 text-sm line-clamp-2">{task.title}</h3>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          task.priority === 'High' ? 'bg-red-100 text-red-800' :
                          task.priority === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-green-100 text-green-800'
                        }`}>
                          {task.priority}
                        </span>
                      </div>
                      
                      <p className="text-xs text-gray-600 mb-3 line-clamp-2">{task.description}</p>
                      
                      <div className="flex items-center justify-between text-xs text-gray-500">
                        <div className="flex items-center space-x-1">
                          <User className="w-3 h-3" />
                          <span className="truncate">{client.clientName}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <span>Due:</span>
                          <span className="font-medium">
                            {new Date(task.dueDate).toLocaleDateString('en-US', { 
                              month: 'short', 
                              day: 'numeric' 
                            })}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))
                )}
                
                {clients.reduce((acc, client) => acc + client.pendingTasks.length, 0) === 0 && (
                  <div className="text-center py-8">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                      <AlertCircle className="w-8 h-8 text-green-600" />
                    </div>
                    <h3 className="text-sm font-medium text-gray-900 mb-1">All caught up!</h3>
                    <p className="text-xs text-gray-500">No pending tasks at the moment</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Client Modal */}
        <ClientModal
          open={modalOpen}
          client={toggleCreateClientModal ? null : selectedClient}
          onSave={handleClientSave}
          initialTab={initialTab}
          onClose={handleOnClose}
        />
      </div>
    </div>
  );
};

export default ClientManagement;