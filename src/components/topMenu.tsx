import { UserPlus, Users } from 'lucide-react';
import MMButton from './MMButton';
import useStore from "../hooks/useStore";
import { useCallback } from 'react';

export default function TopMenu() {
  const { toggleCreateClientModal, updateGlobalState } = useStore();

  const handleOpenRegisterModal = useCallback(() => {
    updateGlobalState("toggleCreateClientModal", !toggleCreateClientModal)
  }, [toggleCreateClientModal]);

  return (
    <header className="bg-white shadow-lg border border-b py-2 border-b-gray-200">
        <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div className="flex pace-x-3 scale-75 items-center">
              <div className="w-14 h-14 bg-gradient-to-r mr-4 from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
                <Users className="w-6 h-6 text-white" />
              </div>
              <div className=''>
                <h1 className="text-3xl font-bold text-gray-900">Client Management</h1>
                <p className="text-gray-600">Manage and view your client portfolio</p>
              </div>
            </div>
            <MMButton onClick={handleOpenRegisterModal}>
              <UserPlus className="h-5 w-5 mr-2" />
              New Client
            </MMButton>
          </div>
        </div>
      </header>
  );
}
