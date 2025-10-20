import React from 'react';
import Modal from '../ui/Modal';
import Badge from '../ui/Badge';
import { PendingTask } from '../../types/client';
import { ClipboardList, User, Calendar } from 'lucide-react';

interface TaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  task: PendingTask;
}

const TaskModal: React.FC<TaskModalProps> = ({ isOpen, onClose, task }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Task Details" size="md">
      <div className="space-y-6">
        <div className="flex items-start justify-between">
          <div className="flex items-start space-x-3">
            <ClipboardList className="w-6 h-6 text-blue-600 mt-1" />
            <div>
              <h3 className="text-lg font-medium text-gray-900">{task.description}</h3>
              <div className="mt-1 flex items-center space-x-2">
                <User className="w-4 h-4 text-gray-500" />
                <span className="text-sm text-gray-600">Assigned to: {task.asignee}</span>
              </div>
            </div>
          </div>
          <Badge status={task.status} />
        </div>

        <div className="border-t border-gray-200 pt-4">
          <button
            onClick={onClose}
            className="w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:text-sm"
          >
            Close
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default TaskModal;