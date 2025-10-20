import React from 'react';
import Modal from '../ui/Modal';
import { ExtraNotes } from '../../types/client';
import { FileText, User, Calendar } from 'lucide-react';
import { formatDate } from '../../lib/utils';

interface NoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  note: ExtraNotes;
}

const NoteModal: React.FC<NoteModalProps> = ({ isOpen, onClose, note }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Note Details" size="md">
      <div className="space-y-6">
        <div className="flex items-start space-x-3">
          <FileText className="w-6 h-6 text-blue-600 mt-1" />
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <User className="w-4 h-4 text-gray-500" />
                <span className="text-sm text-gray-600">{note.author}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Calendar className="w-4 h-4 text-gray-500" />
                <span className="text-sm text-gray-600">{formatDate(note.date)}</span>
              </div>
            </div>
            <p className="mt-2 text-gray-900 whitespace-pre-wrap">{note.description}</p>
          </div>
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

export default NoteModal;