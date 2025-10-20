import { useState, useMemo } from 'react';
import { Client } from '../../types/client';
import useStore from '../../hooks/useStore';
import ClientManagement from '../../components/clientManagement';

const Dashboard = () => {
  // const { clients, addClient, updateClient } = useClientContext();
  const { insuredClients } = useStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  const [isEditing, setIsEditing] = useState(false);

  // Calculate statistics
  const statistics = useMemo(() => {
    const stats = {
      active: 0,
      paused: 0,
      canceled: 0,
      notEnrolled: 0,
      totalRevenue: 0
    };

    insuredClients.forEach((client: Record<string, any>) => {
      switch (client.status) {
        case 'active':
          stats.active++;
          // Calculate total revenue from active clients
          if (client.insurance) {
            stats.totalRevenue += client.insurance.price;
          }
          client.additionalPlans.forEach((plan: any) => {
            if (plan.status === 'active') {
              stats.totalRevenue += plan.price;
            }
          });
          break;
        case 'paused':
          stats.paused++;
          break;
        case 'canceled':
          stats.canceled++;
          break;
        case 'not enrolled':
          stats.notEnrolled++;
          break;
      }
    });

    return stats;
  }, [insuredClients]);

  // const chartData = [
  //   { name: 'Active', value: statistics.active },
  //   { name: 'Paused', value: statistics.paused },
  //   { name: 'Canceled', value: statistics.canceled },
  //   { name: 'Not Enrolled', value: statistics.notEnrolled }
  // ];

  
  // const handleOpenDetailModal = (client: Record<string, any>) => {
  //   const clientBody = client.body;
  //   setSelectedClient(clientBody);
  //   setIsDetailModalOpen(true);
  // };
  
  // const handleEditClient = () => {
  //   setIsDetailModalOpen(false);
  //   setIsEditing(true);
  //   setIsFormModalOpen(true);
  // };
  
  // const handleSubmitForm = (data: any) => {
  //   console.log(data)
  //   // if (isEditing && selectedClient) 
  //   //   updateGlobalState(selectedClient.id, data);
  //   // else updateGlobalState("insuredClients", data);
  //   // setIsFormModalOpen(false);
  // };
  
  // const filteredClients = !insuredClients.length ? [] : insuredClients.filter((client: Record<string, any>) => {
  //   const clientBody = client.body;
  //   const matchesSearch = clientBody.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
  //                        (clientBody.insurance?.name?.toLowerCase().includes(searchTerm.toLowerCase())) ||
  //                        clientBody.agent.name.toLowerCase().includes(searchTerm.toLowerCase());
  //   const matchesStatus = statusFilter === 'all' || clientBody.status === statusFilter;
  //   return matchesSearch && matchesStatus;
  // });

  // const notEnrolledClients = insuredClients.filter((client: Record<string, any>) => {
  //   const clientBody = client.body;
  //   clientBody.status === 'not enrolled'
  // });

  return (
    <div className="w-full min-h-screen bg-gray-50">
      <main className="max-w-full mx-auto py-0">
        <ClientManagement />
      </main>
    </div>
  );
};

export default Dashboard;