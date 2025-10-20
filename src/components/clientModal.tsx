import React, { ChangeEventHandler, useCallback, useState } from 'react';
import { Client, CreditCard, PendingTask, ExtraNotes, ExtraPlan, Insurance } from '../types/client';
import { 
  X, 
  Eye, 
  EyeOff, 
  User, 
  AlertCircle,
  FileText
} from 'lucide-react';
import useStore from '../hooks/useStore';
import Modal from "@mui/material/Modal"
import InformationTab from './ModalTabs/InformationTab';
import TasksTab from './ModalTabs/TasksTab';
import NotesTab from './ModalTabs/NotesTab';

interface ClientModalProps {
  open: boolean;
  client: Client | null;
  initialTab?: string;
  onClose: () => void;
  onSave: (client: Client) => void;
}

const ClientModal = ({ open, client, initialTab = 'basic', onClose, onSave }: ClientModalProps) => {
  const { insuredClients, temporaryInsuredClient, updateGlobalState } = useStore()
  const [activeTab, setActiveTab] = useState(initialTab);
  const [editingClient, setEditingClient] = useState<Client | null>(null);
  const [showSensitive, setShowSensitive] = useState(false);
  
  // Form states
  const [showAddTask, setShowAddTask] = useState(false);
  const [showAddNote, setShowAddNote] = useState(false);
  const [showAddPlan, setShowAddPlan] = useState(false);
  const [showAddCard, setShowAddCard] = useState(false);

  const [childState, setChildState] = useState<Client>({} as Client);
  
  // Edit states
  // const [editingTask, setEditingTask] = useState<string | null>(null);
  // const [editingNote, setEditingNote] = useState<string | null>(null);
  // const [editingCard, setEditingCard] = useState<string | null>(null);
  // const [editingEmailIndex, setEditingEmailIndex] = useState<number | null>(null);
  // const [editingPhoneIndex, setEditingPhoneIndex] = useState<number | null>(null);
  // const [addingEmail, setAddingEmail] = useState(false);
  // const [addingPhone, setAddingPhone] = useState(false);
  // const [newEmail, setNewEmail] = useState('');
  // const [newPhone, setNewPhone] = useState('');

  
  // Form data
  const [newTask, setNewTask] = useState<Partial<PendingTask>>({
    title: '',
    description: '',
    priority: 'Medium',
    dueDate: '',
    assignedTo: ''
  });
  
  const [newNote, setNewNote] = useState<Partial<ExtraNotes>>({
    title: '',
    content: ''
  });
  
  const [newPlan, setNewPlan] = useState<Insurance>({
    name: "",
    birthDate: "",
    enrolledDate: "",
    price: 0,
    memberID: "",
    description: "",
    status: 'active',
    aditionalMembers: []
  });
  
  const [newCard, setNewCard] = useState<Partial<CreditCard>>({
    brand: '',
    expiryYear: "",
    isDefault: false
  });

 

  const priorityColors = {
    Low: 'bg-green-100 text-green-800 border-green-200',
    Medium: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    High: 'bg-red-100 text-red-800 border-red-200'
  };

  const brandColors = {
    Visa: 'from-blue-600 to-blue-700',
    Mastercard: 'from-red-600 to-orange-600',
    'American Express': 'from-green-600 to-teal-600',
    Discover: 'from-orange-600 to-yellow-600'
  };

  const finishAndUpdateClient = useCallback(() => {
          // Enviar data a backend
      const objectIndex: number = insuredClients.findIndex((elem: Client) => elem.id === childState.id);
      const filteredArr = [
          ...insuredClients.slice(0, objectIndex),
          temporaryInsuredClient,
          ...insuredClients.slice(0, objectIndex + 1),
      ];

      updateGlobalState("insuredClients", filteredArr);
      updateGlobalState("temporaryInsuredClient", {} as Client);
      console.log(filteredArr)
  }, [temporaryInsuredClient, insuredClients]);

  return (
    <Modal open={open} className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-6xl h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
              <User className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">{client?.clientName}</h2>
              <p className="text-gray-500">Client ID: {client?.id}</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setShowSensitive(!showSensitive)}
              className="flex items-center space-x-2 px-3 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
            >
              {showSensitive ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              <span className="text-sm">{showSensitive ? 'Hide' : 'Show'} Sensitive</span>
            </button>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X className="w-5 h-5 text-gray-500" />
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-200 px-6">
          <button
            onClick={() => setActiveTab('info')}
            className={`px-6 py-3 font-medium text-sm border-b-2 transition-colors ${
              activeTab === 'info'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            <div className="flex items-center space-x-2">
              <User className="w-4 h-4" />
              <span>Client Information</span>
            </div>
          </button>
          
          <button
            onClick={() => setActiveTab('tasks')}
            className={`px-6 py-3 font-medium text-sm border-b-2 transition-colors ${
              activeTab === 'tasks'
                ? 'border-red-500 text-red-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            <div className="flex items-center space-x-2">
              <AlertCircle className="w-4 h-4" />
              <span>Tasks</span>
              <span className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded-full">
                {""}
              </span>
            </div>
          </button>
          
          <button
            onClick={() => setActiveTab('notes')}
            className={`px-6 py-3 font-medium text-sm border-b-2 transition-colors ${
              activeTab === 'notes'
                ? 'border-green-500 text-green-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            <div className="flex items-center space-x-2">
              <FileText className="w-4 h-4" />
              <span>Notes</span>
              <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                {""}
              </span>
            </div>
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
              {activeTab === 'info' && (
                <InformationTab 
                  showSensitive={showSensitive} 
                  showAddCard={showAddCard} 
                  showAddPlan={showAddPlan} 
                  clientInfo={client} 
                />
              )}

              {activeTab === 'tasks' && (
                <TasksTab 
                  showAddTask={showAddTask} 
                />
              )}

              {activeTab === 'notes' && (
                <NotesTab 
                  showAddNote={showAddNote} 
                />
              )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end space-x-3 p-6 bg-gray-50 border-t border-gray-200">
          <button
            onClick={onClose}
            className="px-6 py-2 text-gray-700 bg-white border border-gray-300 hover:bg-gray-50 rounded-lg transition-colors font-medium"
          >
            Cancel
          </button>
          <button
            onClick={finishAndUpdateClient}
            className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors font-medium"
          >
            Save Changes
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default ClientModal;