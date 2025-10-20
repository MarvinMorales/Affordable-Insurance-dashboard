import React from 'react';
import { Client } from '../../types/client';
import Badge from '../ui/Badge';
import Button from '../ui/Button';
import {
  formatDate,
  formatCurrency,
  maskCreditCard,
  maskSSN,
} from '../../lib/utils';
import {
  Mail,
  Phone,
  MapPin,
  CreditCard,
  Calendar,
  DollarSign,
  ClipboardList,
  FileText,
} from 'lucide-react';
import MMModal from '../MMModal/MMModal';

interface ClientDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  client: Client;
  onEdit: () => void;
}

const ClientDetailModal: React.FC<ClientDetailModalProps> = ({
  isOpen,
  onClose,
  client,
  onEdit,
}) => {
  if (!client) return null;

  return (
    <MMModal open={isOpen} handleClose={onClose}>
      <div className="py-4 space-y-6 h-[calc(100%-60px)] overflow-y-auto">
        <div className="flex justify-between items-start">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              {client.clientName}
            </h2>
            <p className="text-gray-600">
              {client.state} • {client.zipCode}
            </p>
          </div>
          <Badge status={client.status} className="text-sm px-3 py-1" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-gray-900 border-b pb-2">
              Contact Information
            </h3>

            <div className="space-y-2">
              {client.emails.map((email, index) => (
                <div key={index} className="flex items-center text-gray-700">
                  <Mail className="w-4 h-4 mr-2 text-blue-600" />
                  <span>{email}</span>
                </div>
              ))}

              {client.phones.map((phone, index) => (
                <div key={index} className="flex items-center text-gray-700">
                  <Phone className="w-4 h-4 mr-2 text-blue-600" />
                  <span>{phone}</span>
                </div>
              ))}

              <div className="flex items-start text-gray-700">
                <MapPin className="w-4 h-4 mr-2 mt-1 text-blue-600" />
                <span>{client.address}</span>
              </div>
            </div>

            <div>
              <h4 className="font-medium text-gray-900">Payment Methods</h4>
              {client.creditCards.map((card, index) => (
                <div
                  key={index}
                  className="flex items-center mt-2 p-2 bg-gray-50 rounded"
                >
                  <CreditCard className="w-4 h-4 mr-2 text-blue-600" />
                  <div>
                    <div className="text-gray-900">
                      {maskCreditCard(card.card)}
                    </div>
                    <div className="text-sm text-gray-600">{card.name}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-medium text-gray-900 border-b pb-2">
              Insurance Details
            </h3>

            {client.insurance ? (
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <div className="text-sm text-gray-600">Provider</div>
                    <div className="font-medium">{client.insurance.name}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600">Member ID</div>
                    <div className="font-medium">
                      {client.insurance.memberID}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-1 text-blue-600" />
                    <div>
                      <div className="text-sm text-gray-600">Birth Date</div>
                      <div className="font-medium">
                        {formatDate(client.insurance.birthDate)}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-1 text-blue-600" />
                    <div>
                      <div className="text-sm text-gray-600">Enrolled Date</div>
                      <div className="font-medium">
                        {formatDate(client.insurance.enrolledDate)}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center">
                  <DollarSign className="w-4 h-4 mr-1 text-blue-600" />
                  <div>
                    <div className="text-sm text-gray-600">Monthly Premium</div>
                    <div className="font-medium">
                      {formatCurrency(
                        client.insurance.price,
                        client.currency
                      )}
                    </div>
                  </div>
                </div>

                {client.insurance.aditionalMembers.length > 0 && (
                  <div>
                    <div className="text-sm font-medium text-gray-700 mt-2">
                      Additional Members
                    </div>
                    {client.insurance.aditionalMembers.map((member, index) => (
                      <div
                        key={index}
                        className="mt-1 p-2 bg-gray-50 rounded"
                      >
                        <div className="font-medium">{member.name}</div>
                        <div className="text-sm text-gray-600">
                          {member.relationship} • Born:{' '}
                          {formatDate(member.birthDate)}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="text-gray-500 italic">
                No insurance information
              </div>
            )}

            {client.additionalPlans.length > 0 && (
              <div>
                <h4 className="font-medium text-gray-900">Additional Plans</h4>
                {client.additionalPlans.map((plan, index) => (
                  <div
                    key={index}
                    className="mt-2 p-2 bg-gray-50 rounded flex justify-between"
                  >
                    <div>
                      <div className="font-medium">{plan.brand}</div>
                      <div className="text-sm text-gray-600">
                        Since: {formatDate(plan.startDate)}
                      </div>
                    </div>
                    <div className="flex flex-col items-end">
                      <Badge status={plan.status} />
                      <div className="text-sm font-medium mt-1">
                        {formatCurrency(plan.price, client.currency)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {client.pendingTasks.length > 0 && (
            <div>
              <h3 className="text-lg font-medium text-gray-900 border-b pb-2 flex items-center">
                <ClipboardList className="w-5 h-5 mr-2 text-blue-600" />
                Pending Tasks
              </h3>
              <div className="mt-2 space-y-2">
                {client.pendingTasks.map((task) => (
                  <div key={task.id} className="p-2 bg-amber-50 rounded">
                    <div className="font-medium">{task.description}</div>
                    <div className="text-sm text-gray-600">
                      Assigned to: {task.asignee}
                    </div>
                    <div className="text-sm text-amber-800">
                      Status: {task.status}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {client.extraNotes.length > 0 && (
            <div>
              <h3 className="text-lg font-medium text-gray-900 border-b pb-2 flex items-center">
                <FileText className="w-5 h-5 mr-2 text-blue-600" />
                Notes
              </h3>
              <div className="mt-2 space-y-2">
                {client.extraNotes.map((note) => (
                  <div key={note.id} className="p-2 bg-gray-50 rounded">
                    <div className="text-gray-900">{note.description}</div>
                    <div className="text-sm text-gray-600">By: {note.author}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="flex justify-between items-center pt-4 border-t">
          <div className="text-sm text-gray-600">
            <div>Agent: {client.agent}</div>
            <div>SSN: {maskSSN(client.ssn)}</div>
          </div>
          <div className="space-x-3">
            <Button variant="outline" onClick={onClose}>
              Close
            </Button>
            <Button onClick={onEdit}>Edit Client</Button>
          </div>
        </div>
      </div>
    </MMModal>
  );
};

export default ClientDetailModal;
