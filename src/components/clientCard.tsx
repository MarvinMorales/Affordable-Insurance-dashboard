import React from 'react';
import { Client } from '../types/client';
import { User, MapPin, CreditCard, AlertCircle, Mail, Phone } from 'lucide-react';

interface ClientCardProps {
  client: Client;
  onClick: () => void;
}

const statusColors = {
  active: 'bg-green-100 text-green-800 border-green-200',
  paused: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  canceled: 'bg-red-100 text-red-800 border-red-200',
  'not enrolled': 'bg-gray-100 text-gray-800 border-gray-200'
};

const ClientCard: React.FC<ClientCardProps> = ({ client, onClick }) => {
  return (
    <div 
      className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 p-6 cursor-pointer border border-gray-100 hover:border-blue-200 transform hover:-translate-y-1"
      onClick={onClick}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
            <User className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">{client.clientName}</h3>
            <p className="text-sm text-gray-500">ID: {client.id}</p>
          </div>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-medium border ${statusColors[client.status]}`}>
          {client.status.charAt(0).toUpperCase() + client.status.slice(1)}
        </span>
      </div>

      <div className="space-y-3">
        <div className="flex items-center space-x-2 text-sm text-gray-600">
          <MapPin className="w-4 h-4" />
          <span>{client.state} • {client.zipCode}</span>
        </div>

        <div className="flex items-center space-x-2 text-sm text-gray-600">
          <Mail className="w-4 h-4" />
          <span>{client.emails.length} email{client.emails.length !== 1 ? 's' : ''}</span>
          <Phone className="w-4 h-4 ml-4" />
          <span>{client.phones.length} phone{client.phones.length !== 1 ? 's' : ''}</span>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-gray-100">
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <User className="w-4 h-4" />
            <span>Agent: {client.agent.name}</span>
          </div>
          
          <div className="flex items-center space-x-4 text-xs text-gray-500">
            {client.creditCards.length > 0 && (
              <div className="flex items-center space-x-1">
                <CreditCard className="w-3 h-3" />
                <span>{client.creditCards.length}</span>
              </div>
            )}
            {client.pendingTasks.length > 0 && (
              <div className="flex items-center space-x-1">
                <AlertCircle className="w-3 h-3 text-orange-500" />
                <span>{client.pendingTasks.length}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClientCard;