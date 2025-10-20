import { 
  User, 
  Mail, 
  Phone, 
  Trash2,
  Edit3,
  CreditCard as CreditCardIcon, 
  Shield, 
  User2,
  Plus,
  Check,
  XIcon
} from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';
import useStore from "../../hooks/useStore"
import { useCallback, useEffect, useState, ChangeEvent } from 'react';
import { Client, CreditCard, Insurance } from '../../types/client';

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

export default function InformationTab({ 
    clientInfo, 
    showAddPlan, 
    showSensitive
}: any) {
    const { updateGlobalState, temporaryInsuredClient, insuredClients } = useStore();

    const [addNewEmail, setAddNewEmail] = useState<boolean>(false);
    const [addNewPhone, setAddNewPhone] = useState<boolean>(false);
    const [addNewCreditCard, setAddNewCreditCard] = useState<boolean>(false);
    const [addNewInsurancePlan, setAddNewInsurancePlan] = useState<boolean>(false);

    const [editingEmailIndex, setEditingEmailIndex] = useState<number>(-1);
    const [editingPhoneIndex, setEditingPhoneIndex] = useState<number>(-1);
    const [editingCreditCardIndex, setEditingCreditCardIndex] = useState<number>(-1);
    const [editingInsurancePlanIndex, setEditingInsurancePlanIndex] = useState<number>(-1);
    
    const [tempEmail, setTempEmail] = useState<string>("");
    const [temPhone, setTempPhone] = useState<string>("");
    const [tempCreditCard, setTempCreditCard] = useState<CreditCard>({
        id: uuidv4(),
        last4: "",
        expiryMonth: "",
        expiryYear: "",
        ccv: "",
        brand: "",
        isDefault: false
    });

    const [tempInsurancePlan, setTempInsurancePlan] = useState<Insurance>({
        id: uuidv4(),
        birthDate: "",
        enrolledDate: "",
        price: 0.00,
        memberID: "",
        description: "",
        status: "select",
        aditionalMembers: [],
        name: ""
    });

    useEffect(() => {
        updateGlobalState("temporaryInsuredClient", clientInfo);
    }, [clientInfo, updateGlobalState]);

    /**
     * @description Maneja los onChange de cada input basico de primer nivel
     * @param {React.ChangeEvent<HTMLInputElement>} e - El evento del input.
     * @returns {void}
     */
    const handleBasicTextChange = useCallback((e: ChangeEvent<HTMLInputElement>) => {
        const updatedData: Client = {
            ...temporaryInsuredClient,
            [e.target.name]: e.target.value
        }; updateGlobalState("temporaryInsuredClient", updatedData);
    }, [temporaryInsuredClient, updateGlobalState]);

    /**
     * @description Agrega un nuevo email a la lista
     * @param {React.ChangeEvent<HTMLInputElement>} e - El evento del input.
     * @returns {void}
     */
    const handleNewEmailTextChange = useCallback(() => { 
        const newEmailTextAdded: Client = {
            ...temporaryInsuredClient,
            emails: [...temporaryInsuredClient.emails, tempEmail]
        }; updateGlobalState("temporaryInsuredClient", newEmailTextAdded);
        toggleNewEmail();
    }, [updateGlobalState, temporaryInsuredClient, tempEmail]);

    /**
     * @description Actualiza el email de un cliente en la posición indicada.
     * @param {React.ChangeEvent<HTMLInputElement>} e - El evento del input.
     * @param {number} i - El índice del email a modificar.
     * @returns {void}
     */
    const handleTextEdittedEmail = useCallback((e: ChangeEvent<HTMLInputElement>, i: number) => {
        const currentEmailList = [...temporaryInsuredClient.emails];
        currentEmailList[i] = e.target.value;
        const updatedEmailList: Client = {
            ...temporaryInsuredClient,
            emails: currentEmailList
        }; updateGlobalState("temporaryInsuredClient", updatedEmailList);
    }, [updateGlobalState, temporaryInsuredClient]);

    /**
     * @description Guarda el nuevo email agregado
     * @returns {void}
     */
    const toggleNewEmail = useCallback(() => {
        setAddNewEmail((prev: boolean) => !prev);
    }, [setAddNewEmail]);

    const handleEditSelectedEmail = useCallback((i: number) => {
        setEditingEmailIndex(i);
    }, [setEditingEmailIndex]);

    const handleRemoveEmail = useCallback((i: number) => {
        const emailRemoved: Client = {
            ...temporaryInsuredClient,
            emails: [...temporaryInsuredClient.emails].filter((_, index) => index !== i)
        }; updateGlobalState("temporaryInsuredClient", emailRemoved);
    }, [temporaryInsuredClient, updateGlobalState]);

    const handleSaveChangesEmail = useCallback((i: number) => {
        const currentClientPosition = insuredClients.findIndex((elem: Client) => elem.id === temporaryInsuredClient.id) 
        
        // @ts-expect-error
        if (temporaryInsuredClient.emails[i] === insuredClients[currentClientPosition]?.body.emails[i]) {
            setEditingEmailIndex(-1);
            return;
        }

        setEditingEmailIndex(-1);
    }, [temporaryInsuredClient, setEditingEmailIndex, insuredClients]);

    /**
     * @description Restaura el valor inicial del email en caso de que se presione "cancelar"
     * @returns {void}
     */
    const handleCancelChangesEmail = useCallback((i: number) => {
        const currentClientPosition = insuredClients.findIndex((elem: Client) => elem.id === temporaryInsuredClient.id);
        if (currentClientPosition === -1) return;

        // @ts-expect-error
        if (temporaryInsuredClient.emails[i] === insuredClients[currentClientPosition].body.emails[i]) {
            setEditingEmailIndex(-1);
            return;
        }

        const restoredEmails = [...temporaryInsuredClient.emails];

        // @ts-expect-error
        restoredEmails[i] = insuredClients[currentClientPosition].body.emails[i];

        const newClientObject: Client = {
            ...temporaryInsuredClient,
            emails: restoredEmails,
        };

        updateGlobalState("temporaryInsuredClient", newClientObject);
        setEditingEmailIndex(-1);
    }, [insuredClients, temporaryInsuredClient]);

    /**
     * @description Guarda el nuevo email agregado
     * @returns {void}
     */
    const toggleNewPhone = useCallback(() => {
        setAddNewPhone((prev: boolean) => !prev);
    }, [setAddNewPhone]);

    /**
     * @description Agrega un nuevo Phone a la lista
     * @param {React.ChangeEvent<HTMLInputElement>} e - El evento del input.
     * @returns {void}
     */
    const handleNewPhoneTextChange = useCallback(() => { 
        const newPhoneTextAdded: Client = {
            ...temporaryInsuredClient,
            phones: [...temporaryInsuredClient.phones, temPhone]
        }; updateGlobalState("temporaryInsuredClient", newPhoneTextAdded);
        toggleNewPhone();
    }, [updateGlobalState, temporaryInsuredClient, temPhone]);

    /**
     * @description Actualiza el telefono de un cliente en la posición indicada.
     * @param {React.ChangeEvent<HTMLInputElement>} e - El evento del input.
     * @param {number} i - El índice del email a modificar.
     * @returns {void}
     */
    const handleTextEdittedPhone = useCallback((e: ChangeEvent<HTMLInputElement>, i: number) => {
        const currentPhoneList = [...temporaryInsuredClient.phones];
        currentPhoneList[i] = e.target.value;
        const updatedPhoneList: Client = {
            ...temporaryInsuredClient,
            phones: currentPhoneList
        }; updateGlobalState("temporaryInsuredClient", updatedPhoneList);
    }, [updateGlobalState, temporaryInsuredClient]);

    const handleSaveChangesPhone = useCallback((i: number) => {
        const currentClientPosition = insuredClients.findIndex((elem: Client) => elem.id === temporaryInsuredClient.id) 
        
        // @ts-expect-error
        if (temporaryInsuredClient.phones[i] === insuredClients[currentClientPosition]?.body.phones[i]) {
            setEditingEmailIndex(-1);
            return;
        }

        setEditingEmailIndex(-1);
    }, [temporaryInsuredClient, setEditingEmailIndex, insuredClients]);

    /**
     * @description Restaura el valor inicial del telefono en caso de que se presione "cancelar"
     * @returns {void}
     */
    const handleCancelChangesPhone = useCallback((i: number) => {
        const currentClientPosition = insuredClients.findIndex((elem: Client) => elem.id === temporaryInsuredClient.id);
        if (currentClientPosition === -1) return;

        // @ts-expect-error
        if (temporaryInsuredClient.phones[i] === insuredClients[currentClientPosition].body.phones[i]) {
            setEditingPhoneIndex(-1);
            return;
        }

        const restoredPhones = [...temporaryInsuredClient.phones];

        // @ts-expect-error
        restoredPhones[i] = insuredClients[currentClientPosition].body.phones[i];

        const newClientObject: Client = {
            ...temporaryInsuredClient,
            emails: restoredPhones,
        };

        updateGlobalState("temporaryInsuredClient", newClientObject);
        setEditingPhoneIndex(-1);
    }, [insuredClients, temporaryInsuredClient]);

    const handleEditSelectedPhone = useCallback((i: number) => {
        setEditingPhoneIndex(i);
    }, [setEditingPhoneIndex]);
    
    const handleRemovePhone = useCallback((i: number) => {
        const phoneRemoved: Client = {
            ...temporaryInsuredClient,
            phones: [...temporaryInsuredClient.emails].filter((_, index) => index !== i)
        }; updateGlobalState("temporaryInsuredClient", phoneRemoved);
    }, [temporaryInsuredClient, updateGlobalState]);

    /**   
    * @description Agrega un nuevo credit card a la lista
     * @param {React.ChangeEvent<HTMLInputElement | HTMLSelectElement>} e - El evento del input.
     * @returns {void}
    */
    const handleNewCreditCardText = useCallback((e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => { 
        setTempCreditCard({
            ...tempCreditCard,
            [e.target.name]: e.target.value 
        });
    }, [tempCreditCard]);

    /**
     * @description Agrega un nuevo Credit Card a la lista
     * @returns {void}
     */
    const handleNewCreditCardChange = useCallback(() => { 
        const newCreditCardAdded: Client = {
            ...temporaryInsuredClient,
            creditCards: [...temporaryInsuredClient.creditCards, tempCreditCard]
        }; updateGlobalState("temporaryInsuredClient", newCreditCardAdded);
        toggleNewCreditCard();
    }, [updateGlobalState, temporaryInsuredClient, tempCreditCard]);

    /**
     * @description Guarda el nuevo Credit Card agregado
     * @returns {void}
     */
    const toggleNewCreditCard = useCallback(() => {
        setTempCreditCard({} as CreditCard);
        setAddNewCreditCard((prev: boolean) => !prev);
    }, [setTempCreditCard, setAddNewCreditCard]);

    const handleRemoveCreditCard = useCallback((i: number) => {
        const creditCardRemoved: Client = {
            ...temporaryInsuredClient,
            creditCards: [...temporaryInsuredClient.creditCards].filter((_, index) => index !== i)
        }; updateGlobalState("temporaryInsuredClient", creditCardRemoved);
    }, [temporaryInsuredClient, updateGlobalState]);

    const handleEditSelectedCreditCard = useCallback((i: number) => {
        setEditingCreditCardIndex(i);
    }, [setEditingCreditCardIndex]);

    const handleSaveChangesCreditCard = useCallback((i: number) => {
        const currentClientPosition = insuredClients.findIndex((elem: Client) => elem.id === temporaryInsuredClient.id) 
        
        // @ts-expect-error
        if (temporaryInsuredClient.creditCards[i] === insuredClients[currentClientPosition]?.body.creditCards[i]) {
            setEditingCreditCardIndex(-1);
            return;
        }

        setEditingCreditCardIndex(-1);
    }, [temporaryInsuredClient, setEditingCreditCardIndex, insuredClients]);

    /**
     * @description Restaura el valor inicial de la credit card en caso de que se presione "cancelar"
     * @returns {void}
     */
    const handleCancelChangesCreditCard = useCallback((i: number) => {
        const currentClientPosition = insuredClients.findIndex((elem: Client) => elem.id === temporaryInsuredClient.id);
        if (currentClientPosition === -1) return;

        // @ts-expect-error
        if (temporaryInsuredClient.creditCards[i] === insuredClients[currentClientPosition].body.creditCards[i]) {
            setEditingCreditCardIndex(-1);
            return;
        }

        const restoredCreditCards = [...temporaryInsuredClient.creditCards];

        // @ts-expect-error
        restoredCreditCards[i] = insuredClients[currentClientPosition].body.phones[i];

        const newClientObject: Client = {
            ...temporaryInsuredClient,
            creditCards: restoredCreditCards,
        };

        updateGlobalState("temporaryInsuredClient", newClientObject);
        setEditingCreditCardIndex(-1);
    }, [insuredClients, temporaryInsuredClient, setEditingCreditCardIndex]);

    /**
     * @description Agregar un nuevo Insurance Plan
     * @returns {void}
     */
    const toggleNewInsurancePlan = useCallback(() => {
        setTempInsurancePlan({} as Insurance);
        setAddNewInsurancePlan((prev: boolean) => !prev);
    }, [setTempInsurancePlan, setAddNewInsurancePlan]);

    /**
     * @description - Elimina el plan seleccionado
     * @param {number} i - EL indice del plan que se va a eliminar
     */
    const handleRemoveInsurancePlan = useCallback((i: number) => {
        const creditCardRemoved: Client = {
            ...temporaryInsuredClient,
            insurance: [...temporaryInsuredClient.insurance].filter((_, index) => index !== i)
        }; updateGlobalState("temporaryInsuredClient", creditCardRemoved);
    }, [temporaryInsuredClient, updateGlobalState]);

    /**   
    * @description Agrega un nuevo Plan a la lista
     * @param {React.ChangeEvent<HTMLInputElement | HTMLSelectElement>} e - El evento del input.
     * @returns {void}
    */
    const handleNewInsurancePlanText = useCallback((e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => { 
        setTempInsurancePlan({
            ...tempInsurancePlan,
            [e.target.name]: e.target.value 
        });
    }, [setTempInsurancePlan, tempInsurancePlan]);

    /**
     * @description Agrega un nuevo Insurance Plan a la lista
     * @param {React.ChangeEvent<HTMLInputElement>} e - El evento del input.
     * @returns {void}
     */
    const handleNewInsurancePlanTextChange = useCallback(() => { 
        const newEmailTextAdded: Client = {
            ...temporaryInsuredClient,
            insurance: [...temporaryInsuredClient.insurance, tempInsurancePlan]
        }; updateGlobalState("temporaryInsuredClient", newEmailTextAdded);
        toggleNewInsurancePlan();
    }, [updateGlobalState, temporaryInsuredClient, tempInsurancePlan]);

    const handleEditSelectedInsurancePlan = useCallback((i: number) => {
        setEditingInsurancePlanIndex(i);
    }, [setEditingInsurancePlanIndex]);

    /**
     * @description - Guarda el nuevo plan de seguro agregado
     * @param {number} i - El indice del
     */
    const handleSaveChangesInsurancePlan = useCallback((i: number) => {
        const currentClientPosition = insuredClients.findIndex((elem: Client) => elem.id === temporaryInsuredClient.id) 
        // @ts-expect-error
        if (temporaryInsuredClient.emails[i] === insuredClients[currentClientPosition]?.body.emails[i]) {
            setEditingEmailIndex(-1);
            return;
        }

        setEditingEmailIndex(-1);
    }, [temporaryInsuredClient, setEditingEmailIndex, insuredClients]);

    /**
     * @description Restaura el valor inicial del email en caso de que se presione "cancelar"
     * @returns {void}
     */
    const handleCancelChangesInsurancePlan = useCallback((i: number) => {
        const currentClientPosition = insuredClients.findIndex((elem: Client) => elem.id === temporaryInsuredClient.id);
        if (currentClientPosition === -1) return;

        // @ts-expect-error
        if (temporaryInsuredClient.emails[i] === insuredClients[currentClientPosition].body.emails[i]) {
            setEditingEmailIndex(-1);
            return;
        }

        const restoredEmails = [...temporaryInsuredClient.emails];
        // @ts-expect-error
        restoredEmails[i] = insuredClients[currentClientPosition].body.emails[i];
        const newClientObject: Client = {
            ...temporaryInsuredClient,
            emails: restoredEmails,
        };

        updateGlobalState("temporaryInsuredClient", newClientObject);
        setEditingEmailIndex(-1);
    }, [insuredClients, temporaryInsuredClient]);


    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Left Column */}
              <div className="space-y-6">
                {/* Basic Information */}
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl border border-blue-100">
                  <div className="flex items-center space-x-2 mb-4">
                    <User className="w-5 h-5 text-blue-600" />
                    <h3 className="text-lg font-semibold text-gray-900">Basic Information</h3>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">Name</label>
                      <input
                        type="text"
                        name="clientName"
                        value={temporaryInsuredClient?.clientName}
                        onChange={handleBasicTextChange}
                        className="w-full px-2 py-[6px] text-sm border border-gray-300 rounded-md focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">State</label>
                      <input
                        type="text"
                        name="state"
                        value={temporaryInsuredClient?.state}
                        onChange={handleBasicTextChange}
                        className="w-full px-2 py-[6px] text-sm border border-gray-300 rounded-md focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">SSN</label>
                      <input
                        type="text"
                        name="ssn"
                        value={temporaryInsuredClient?.ssn || ""}
                        onChange={handleBasicTextChange}
                        disabled={!showSensitive}
                        className="w-full px-2 py-[6px] text-sm border border-gray-300 rounded-md focus:ring-1 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-50"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">Zip Code</label>
                      <input
                        type="text"
                        name="zipCode"
                        value={temporaryInsuredClient?.zipCode || ""}
                        onChange={handleBasicTextChange}
                        className="w-full px-2 py-[6px] text-sm border border-gray-300 rounded-md focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">Address</label>
                      <input
                        type="text"
                        name="address"
                        value={temporaryInsuredClient?.address || ""}
                        onChange={handleBasicTextChange}
                        className="w-full px-2 py-[6px] text-sm border border-gray-300 rounded-md focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">Birth Date</label>
                      <input
                        type="date"
                        name="birthDate"
                        value={temporaryInsuredClient?.birthDate ? new Date(temporaryInsuredClient.birthDate).toISOString().split("T")[0] : ""}
                        onChange={handleBasicTextChange}
                        className="w-full px-2 py-1 text-sm border border-gray-300 rounded-md focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                  </div>
                  
                </div>

                {/* Contact Information */}
                <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-xl border border-green-100">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2">
                      <Mail className="w-5 h-5 text-green-600" />
                      <h3 className="text-lg font-semibold text-gray-900">Email Addresses</h3>
                    </div>
                    <button
                      onClick={toggleNewEmail}
                      className="px-3 py-1 bg-green-600 text-white text-sm rounded-md hover:bg-green-700 transition-colors flex items-center space-x-1"
                    >
                      <Plus className="w-4 h-6" />
                      <span>Add Email</span>
                    </button>
                  </div>
                  
                  <div className="grid gap-3">
                    {!!Object.keys(temporaryInsuredClient).length && temporaryInsuredClient.emails.map((email: string, index: number) => (
                      <div key={index}>
                        {editingEmailIndex === index ? (
                          <div className="p-4 bg-white rounded-lg border border-green-200">
                            <div className="space-y-3">
                              <div>
                                <label className="block text-xs font-medium text-gray-700 mb-1">Email Address</label>
                                <input
                                  type="email"
                                  value={email || ""}
                                  onChange={(e) => handleTextEdittedEmail(e, index)}
                                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                  placeholder="Enter email address"
                                />
                              </div>
                              <div className="flex justify-end space-x-2">
                                <button
                                  onClick={() => handleCancelChangesEmail(index)}
                                  className="px-3 py-1 text-sm text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                                >
                                  Cancel
                                </button>
                                <button
                                  onClick={() => handleSaveChangesEmail(index)}
                                  className="px-3 py-1 text-sm text-white bg-green-600 rounded-lg hover:bg-green-700 transition-colors"
                                >
                                  Save
                                </button>
                              </div>
                            </div>
                          </div>
                        ) : (
                          <div className="p-4 bg-white rounded-lg border border-green-200 hover:border-green-300 transition-colors">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-3">
                                <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-emerald-600 rounded-lg flex items-center justify-center">
                                  <Mail className="w-5 h-5 text-white" />
                                </div>
                                <div>
                                  <div className="text-sm font-medium text-gray-900">{email}</div>
                                  <div className="text-xs text-gray-500">Email Address</div>
                                </div>
                              </div>
                              <div className="flex items-center space-x-1">
                                <button
                                  onClick={() => handleEditSelectedEmail(index)}
                                  className="p-2 text-gray-400 hover:bg-gray-50 rounded-full transition-colors"
                                >
                                  <Edit3 className="w-4 h-4" />
                                </button>
                                <button
                                  onClick={() => handleRemoveEmail(index)}
                                  className="p-2 text-red-400 hover:bg-red-50 rounded-full transition-colors"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                    
                    {addNewEmail && (
                      <div className="p-4 bg-white rounded-lg border border-green-200">
                        <div className="space-y-3">
                          <div>
                            <label className="block text-xs font-medium text-gray-700 mb-1">Email Address</label>
                            <input
                              type="email"
                              value={tempEmail || ""}
                              onChange={(e) => setTempEmail(e.target.value)}
                              placeholder="Enter email address"
                              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                            />
                          </div>
                          <div className="flex justify-end space-x-2">
                            <button
                              onClick={toggleNewEmail}
                              className="px-3 py-1 text-sm text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                            >
                              Cancel
                            </button>
                            <button
                              onClick={handleNewEmailTextChange}
                              className="px-3 py-1 text-sm text-white bg-green-600 rounded-md hover:bg-green-700 transition-colors"
                            >
                              Save Email
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Phone Numbers */}
                <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-xl border border-blue-100">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2">
                      <Phone className="w-5 h-5 text-blue-600" />
                      <h3 className="text-lg font-semibold text-gray-900">Phone Numbers</h3>
                    </div>
                    <button
                      onClick={toggleNewPhone}
                      className="px-3 py-1 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700 transition-colors flex items-center space-x-1"
                    >
                      <Plus className="w-4 h-6" />
                      <span>Add Phone</span>
                    </button>
                  </div>
                  
                  <div className="grid gap-3">
                    {!!Object.keys(temporaryInsuredClient).length && 
                    temporaryInsuredClient.phones.map((phone: string, index: number) => (
                      <div key={index}>
                        {editingPhoneIndex === index ? (
                          <div className="p-4 bg-white rounded-lg border border-blue-200">
                            <div className="space-y-3">
                              <div>
                                <label className="block text-xs font-medium text-gray-700 mb-1">Phone Number</label>
                                <input
                                  type="tel"
                                  value={phone || ""}
                                  onChange={(e) => handleTextEdittedPhone(e, index)}
                                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                  placeholder="Enter phone number"
                                />
                              </div>
                              <div className="flex justify-end space-x-2">
                                <button
                                  onClick={() => handleCancelChangesPhone(index)}
                                  className="px-3 py-1 text-sm text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                                >
                                  Cancel
                                </button>
                                <button
                                  onClick={() => handleSaveChangesPhone(index)}
                                  className="px-3 py-1 text-sm text-white bg-blue-600 rounded-md hover:bg-blue-700 transition-colors"
                                >
                                  Save Phone
                                </button>
                              </div>
                            </div>
                          </div>
                        ) : (
                          <div className="p-4 bg-white rounded-lg border border-blue-200 hover:border-blue-300 transition-colors">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-3">
                                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-cyan-600 rounded-lg flex items-center justify-center">
                                  <Phone className="w-5 h-5 text-white" />
                                </div>
                                <div>
                                  <div className="text-sm font-medium text-gray-900">{phone}</div>
                                  <div className="text-xs text-gray-500">Phone Number</div>
                                </div>
                              </div>
                              <div className="flex items-center space-x-1">
                                <button
                                  onClick={() => handleEditSelectedPhone(index)}
                                  className="p-2 text-gray-400 hover:bg-gray-50 rounded-full transition-colors"
                                >
                                  <Edit3 className="w-4 h-4" />
                                </button>
                                <button
                                  onClick={() => handleRemovePhone(index)}
                                  className="p-2 text-red-400 hover:bg-red-50 rounded-full transition-colors"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    ))} 
                    
                    {addNewPhone && (
                      <div className="p-4 bg-white rounded-lg border border-blue-200">
                        <div className="space-y-3">
                          <div>
                            <label className="block text-xs font-medium text-gray-700 mb-1">Phone Number</label>
                            <input
                              type="tel"
                              value={temPhone || ""}
                              onChange={(e) => setTempPhone(e.target.value)}
                              placeholder="Enter phone number"
                              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                          </div>
                          <div className="flex justify-end space-x-2">
                            <button
                              onClick={toggleNewPhone}
                              className="px-3 py-1 text-sm text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                            >
                              Cancel
                            </button>
                            <button
                              onClick={handleNewPhoneTextChange}
                              className="px-3 py-1 text-sm text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors"
                            >
                              Add Phone
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Right Column */}
              <div className="space-y-6">
                {/* Insurance Plans */}
                <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-xl border border-purple-100">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2">
                      <Shield className="w-5 h-5 text-purple-600" />
                      <h3 className="text-lg font-semibold text-gray-900">Insurance plan</h3>
                    </div>
                    <button
                      onClick={toggleNewInsurancePlan}
                      className="flex items-center space-x-1 px-3 py-1.5 bg-purple-600 hover:bg-purple-700 text-white text-sm font-medium rounded-md transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Add Plan</span>
                    </button>
                  </div>
                  
                  <div className="space-y-3">
                    {!!Object.keys(temporaryInsuredClient).length && 
                    temporaryInsuredClient.insurance.map((plan: Insurance, index: number) => (
                        <div key={index}>
                            {editingInsurancePlanIndex ? (
                                <div className="bg-white p-4 rounded-lg border border-purple-200 hover:border-purple-300 transition-colors">
                                    <div className="flex items-start justify-between">
                                    <div className="flex-1">
                                        <div className="flex items-center space-x-2 mb-2">
                                        <h4 className="text-sm font-semibold text-gray-900">{plan.name}</h4>
                                        <div>
                                            {plan.status && (
                                            <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                                                plan.status === 'active' 
                                                ? 'bg-green-100 text-green-800' 
                                                : 'bg-gray-100 text-gray-800'
                                            }`}>
                                                {plan.status || ""}
                                            </span>
                                            )}
                                        </div>
                                        </div>
                                        <p className="text-xs text-gray-600 mb-2">Member ID: {plan.memberID || ""}</p>
                                        <p className="text-xs text-gray-600 mb-2">{plan.description || ""}</p>
                                        <div className="text-sm font-medium text-purple-600">
                                            $ {new Intl.NumberFormat("en-US", {
                                                minimumFractionDigits: 2,
                                                maximumFractionDigits: 2,
                                                }).format(plan.price)} 
                                            <span className='ml-2'>{temporaryInsuredClient.paymentPeriodicity}</span>
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => handleEditSelectedInsurancePlan(index)}
                                        className="p-2 text-gray-400 hover:bg-gray-50 rounded-full transition-colors"
                                    >
                                        <Edit3 className="w-4 h-4" />
                                    </button>
                                    <button
                                        onClick={() => handleRemoveInsurancePlan(index)}
                                        className="p-2 hover:bg-red-50 rounded-full transition-colors"
                                    >
                                        <Trash2 className="w-4 h-4 text-red-500" />
                                    </button>
                                    </div>
                                </div>
                            ) : (
                                <div className="bg-white p-4 rounded-lg border-2 border-purple-300">
                                    <div className="mb-3">
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Insurance name</label>
                                    <input
                                        type="text"
                                        name="name"
                                        placeholder="Plan name"
                                        value={tempInsurancePlan.name || ""}
                                        onChange={handleNewInsurancePlanText}
                                        className="w-full px-2 py-1 text-sm border border-gray-300 rounded-md focus:ring-1 focus:ring-purple-500"
                                    />
                                    </div>

                                    <div className="flex items-center gap-4">
                                    <div className="flex-1">
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Price</label>
                                        <input
                                        type="number"
                                        name="price"
                                        placeholder="Price"
                                        value={tempInsurancePlan.price || ""}
                                        onChange={handleNewInsurancePlanText}
                                        className="w-full px-2 py-1 text-sm border border-gray-300 rounded-md focus:ring-1 focus:ring-purple-500"
                                        />
                                    </div>
                                    <div className="flex-1">
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Enrolled Date</label>
                                        <input
                                        type="date"
                                        name='enrolledDate'
                                        value={tempInsurancePlan.enrolledDate || ""}
                                        onChange={handleNewInsurancePlanText}
                                        className="w-full px-2 py-1 text-sm border border-gray-300 rounded-md focus:ring-1 focus:ring-purple-500"
                                        />
                                    </div>
                                    <div className="flex-1">
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Member ID</label>
                                        <input
                                        type="text"
                                        name="memberID"
                                        placeholder="AB-234-889"
                                        value={tempInsurancePlan.memberID || ""}
                                        onChange={handleNewInsurancePlanText}
                                        className="w-full px-2 py-1 text-sm border border-gray-300 rounded-md focus:ring-1 focus:ring-purple-500"
                                        />
                                    </div>
                                    </div>
            
                                    <div className='mt-2'>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                                    <textarea
                                        rows={4}
                                        name="description"
                                        placeholder="Write a short description here..."
                                        value={tempInsurancePlan.description || ""}
                                        onChange={handleNewInsurancePlanText}
                                        className="w-full px-2 py-1 text-sm border border-gray-300 rounded-md focus:ring-1 focus:ring-purple-500 mb-3"
                                    />
                                    </div>
                                    <div className="flex items-center justify-between">
                                    <select
                                        name='status'
                                        value={tempInsurancePlan.status || ""}
                                        onChange={handleNewInsurancePlanText}
                                        className="px-2 py-1 text-sm border border-gray-300 rounded-md focus:ring-1 focus:ring-purple-500"
                                    >
                                        <option value="select">Select</option>
                                        <option value="active">Active</option>
                                        <option value="canceled">Canceled</option>
                                        <option value="paused">Paused</option>
                                    </select>
                                    <div className="flex space-x-2">
                                        <button
                                            onClick={toggleNewInsurancePlan}
                                            className="px-3 py-1 text-sm text-gray-600 hover:bg-gray-100 rounded-md transition-colors"
                                        >
                                            Cancel
                                        </button>
                                        <button
                                            onClick={handleNewInsurancePlanTextChange}
                                            className="px-3 py-1 text-sm bg-purple-600 text-white hover:bg-purple-700 rounded-md transition-colors"
                                        >
                                            {editingInsurancePlanIndex ? "Update this plan" : "Add this plan"}
                                        </button>
                                    </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                    
                    {addNewInsurancePlan && (
                      <div className="bg-white p-4 rounded-lg border-2 border-purple-300">
                        <div className="mb-3">
                          <label className="block text-sm font-medium text-gray-700 mb-1">Insurance name</label>
                          <input
                            type="text"
                            name="name"
                            placeholder="Plan name"
                            value={tempInsurancePlan.name || ""}
                            onChange={handleNewInsurancePlanText}
                            className="w-full px-2 py-1 text-sm border border-gray-300 rounded-md focus:ring-1 focus:ring-purple-500"
                          />
                        </div>

                        <div className="flex items-center gap-4">
                          <div className="flex-1">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Price</label>
                            <input
                              type="number"
                              name="price"
                              placeholder="Price"
                              value={tempInsurancePlan.price || ""}
                              onChange={handleNewInsurancePlanText}
                              className="w-full px-2 py-1 text-sm border border-gray-300 rounded-md focus:ring-1 focus:ring-purple-500"
                            />
                          </div>
                          <div className="flex-1">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Enrolled Date</label>
                            <input
                              type="date"
                              name='enrolledDate'
                              value={tempInsurancePlan.enrolledDate || ""}
                              onChange={handleNewInsurancePlanText}
                              className="w-full px-2 py-1 text-sm border border-gray-300 rounded-md focus:ring-1 focus:ring-purple-500"
                            />
                          </div>
                          <div className="flex-1">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Member ID</label>
                            <input
                              type="text"
                              name="memberID"
                              placeholder="AB-234-889"
                              value={tempInsurancePlan.memberID || ""}
                              onChange={handleNewInsurancePlanText}
                              className="w-full px-2 py-1 text-sm border border-gray-300 rounded-md focus:ring-1 focus:ring-purple-500"
                            />
                          </div>
                        </div>

                        
                        <div className='mt-2'>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                          <textarea
                            rows={4}
                            name="description"
                            placeholder="Write a short description here..."
                            value={tempInsurancePlan.description || ""}
                            onChange={handleNewInsurancePlanText}
                            className="w-full px-2 py-1 text-sm border border-gray-300 rounded-md focus:ring-1 focus:ring-purple-500 mb-3"
                          />
                        </div>
                        <div className="flex items-center justify-between">
                          <select
                            name='status'
                            value={tempInsurancePlan.status || ""}
                            onChange={handleNewInsurancePlanText}
                            className="px-2 py-1 text-sm border border-gray-300 rounded-md focus:ring-1 focus:ring-purple-500"
                          >
                            <option value="select">Select</option>
                            <option value="active">Active</option>
                            <option value="canceled">Canceled</option>
                            <option value="paused">Paused</option>
                          </select>
                          <div className="flex space-x-2">
                            <button
                              onClick={toggleNewInsurancePlan}
                              className="px-3 py-1 text-sm text-gray-600 hover:bg-gray-100 rounded-md transition-colors"
                            >
                              Cancel
                            </button>
                            <button
                              onClick={handleNewInsurancePlanTextChange}
                              className="px-3 py-1 text-sm bg-purple-600 text-white hover:bg-purple-700 rounded-md transition-colors"
                            >
                              Add this plan
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Additional Members Section */}
                    <div className="border-t mt-4 border-gray-200 pt-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-2">
                          <User2 className="w-5 h-5 text-purple-600" />
                          <h3 className="text-lg font-semibold text-gray-900">Additional member</h3>
                        </div>
                        <button
                          onClick={undefined}
                          className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                        >
                          Add Member
                        </button>
                      </div>

                      {/* {editingClient && editingClient.insurance && editingClient.insurance.aditionalMembers && (
                        editingClient.insurance.aditionalMembers.map((member, memberIndex) => (
                        <div key={memberIndex} className="bg-gray-50 rounded-lg p-4 mb-3">
                          <div className="flex items-center justify-between mb-3">
                            <h5 className="text-sm font-medium text-gray-900">Member {memberIndex + 1}</h5>
                            <button
                              onClick={undefined}
                              className="text-red-600 hover:text-red-700 text-sm"
                            >
                              Remove
                            </button>
                          </div>
                          
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-3">
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-1">
                                Name
                              </label>
                              <input
                                type="text"
                                value={""}
                                onChange={undefined}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                placeholder="Enter name"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-1">
                                Birth Date
                              </label>
                              <input
                                type="date"
                                value={""}
                                onChange={undefined}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-1">
                                Relationship
                              </label>
                              <select
                                value={""}
                                onChange={undefined}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                              >
                                <option value="">Select relationship</option>
                                <option value="spouse">Spouse</option>
                                <option value="child">Child</option>
                                <option value="parent">Parent</option>
                                <option value="sibling">Sibling</option>
                                <option value="other">Other</option>
                              </select>
                            </div>
                          </div>

                        </div>
                      )))} */}

                      {/* {editingClient && editingClient.insurance && editingClient.insurance.aditionalMembers && (
                        editingClient.insurance.aditionalMembers.length === 0 && (
                        <p className="text-sm text-gray-500 text-center py-4">No additional members</p>
                      ))} */}
                    </div>
                </div>

                {/* Credit Cards */}
                <div className="bg-gradient-to-r from-orange-50 to-red-50 p-6 rounded-xl border border-orange-100">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2">
                      <CreditCardIcon className="w-5 h-5 text-orange-600" />
                      <h3 className="text-lg font-semibold text-gray-900">Credit Cards</h3>
                    </div>
                    <button
                      onClick={toggleNewCreditCard}
                      className="flex items-center space-x-1 px-3 py-1.5 bg-orange-600 hover:bg-orange-700 text-white text-sm font-medium rounded-lg transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Add Card</span>
                    </button>
                  </div>
                  
                  <div className="space-y-3">
                    {!!Object.keys(temporaryInsuredClient).length && 
                    temporaryInsuredClient.creditCards.map((card: CreditCard, index: number) => (
                      <div key={index}>
                        {editingCreditCardIndex === index ? (
                          <div className="bg-white p-4 rounded-lg border-2 border-orange-300">
                            <div className="grid grid-cols-2 gap-3 mb-3">
                              <div className='flex items-center justify-between space-x-2'>
                                <div>
                                    <label className="block text-xs font-medium text-gray-700 mb-1">Credit Card number</label>
                                    <input
                                        type="text"
                                        maxLength={19}
                                        name="last4"
                                        placeholder="1234-3345-9878-4471"
                                        value={tempCreditCard.last4.replace(/(\d{4})(?=\d)/g, "$1-").trim() || ""}
                                        onChange={(e) => handleNewCreditCardText(e)}
                                        className="w-full px-2 py-1 text-sm border border-gray-300 rounded-md focus:ring-1 focus:ring-orange-500"
                                    />
                                </div>
                                <div className='w-[25%]'>
                                    <label className="block text-xs font-medium text-gray-700 mb-1">CCV</label>
                                    <input
                                        type="text"
                                        maxLength={4}
                                        name="ccv"
                                        placeholder="123"
                                        value={tempCreditCard.ccv || ""}
                                        onChange={(e) => handleNewCreditCardText(e)}
                                        className="w-full px-2 py-1 text-sm border border-gray-300 rounded-md focus:ring-1 focus:ring-orange-500"
                                    />
                                </div>
                              </div>
                              <div>
                                <label className="block text-xs font-medium text-gray-700 mb-1">Brand</label>
                                <select
                                  name="brand"
                                  value={card.brand}
                                  onChange={(e) => handleNewCreditCardText(e)}
                                  className="w-full px-2 py-1 text-sm border border-gray-300 rounded-md focus:ring-1 focus:ring-orange-500"
                                >
                                  <option value="Select">Select</option>
                                  <option value="Visa">Visa</option>
                                  <option value="Mastercard">Mastercard</option>
                                  <option value="American Express">American Express</option>
                                  <option value="Discover">Discover</option>
                                </select>
                              </div>
                              <div>
                                <label className="block text-xs font-medium text-gray-700 mb-1">Expiry Month</label>
                                <select
                                  name="expiryMonth"
                                  value={card.expiryMonth}
                                  onChange={(e) => handleNewCreditCardText(e)}
                                  className="w-full px-2 py-1 text-sm border border-gray-300 rounded-md focus:ring-1 focus:ring-orange-500"
                                >
                                  {Array.from({length: 12}, (_, i) => (
                                    <option key={i + 1} value={i + 1}>{String(i + 1).padStart(2, '0')}</option>
                                  ))}
                                </select>
                              </div>
                              <div>
                                <label className="block text-xs font-medium text-gray-700 mb-1">Expiry Year</label>
                                <select
                                  name="expiryYear"
                                  value={card.expiryYear}
                                  onChange={(e) => handleNewCreditCardText(e)}
                                  className="w-full px-2 py-1 text-sm border border-gray-300 rounded-md focus:ring-1 focus:ring-orange-500"
                                >
                                  {Array.from({length: 10}, (_, i) => {
                                    const year = new Date().getFullYear() + i;
                                    return <option key={year} value={year}>{year}</option>;
                                  })}
                                </select>
                              </div>
                            </div>
                            <div className="flex items-center justify-between">
                              <label className="flex items-center space-x-2">
                                <input
                                  name="isDefault"
                                  type="checkbox"
                                  checked={card.isDefault}
                                  onChange={(e) => handleNewCreditCardText(e)}
                                  className="rounded border-gray-300 text-orange-600 focus:ring-orange-500"
                                />
                                <span className="text-sm text-gray-700">Default card</span>
                              </label>
                              <div className="flex space-x-2">
                                <button
                                  onClick={() => handleCancelChangesCreditCard(index)}
                                  className="p-1 hover:bg-gray-100 rounded-full transition-colors"
                                >
                                  <XIcon className="w-4 h-4 text-gray-500" />
                                </button>
                                <button
                                  onClick={() => handleSaveChangesCreditCard(index)}
                                  className="p-1 hover:bg-green-100 rounded-full transition-colors"
                                >
                                  <Check className="w-4 h-4 text-green-600" />
                                </button>
                              </div>
                            </div>
                          </div>
                        ) : (
                          <div className={`bg-gradient-to-r ${brandColors[card.brand as keyof typeof brandColors] || 'from-gray-600 to-gray-700'} p-4 rounded-lg text-white relative overflow-hidden`}>
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <div className="flex items-center space-x-2 mb-2">
                                  <span className="text-sm font-medium opacity-90">{card.brand}</span>
                                  {card.isDefault && (
                                    <span className="bg-white bg-opacity-20 text-xs px-2 py-1 rounded-full">
                                      Default
                                    </span>
                                  )}
                                </div>
                                <div className="text-lg font-mono tracking-wider mb-2">
                                  {showSensitive ? card.last4 : '•••• •••• •••• ••••'}
                                </div>
                                <div className="text-sm opacity-90">
                                  Expires {String(card.expiryMonth).padStart(2, '0')}/{card.expiryYear} <span className='ml-10'>CCV {card.ccv}</span>
                                </div>
                              </div>
                              <div className="flex space-x-1">
                                <button
                                  onClick={() => handleEditSelectedCreditCard(index)}
                                  className="p-2 hover:bg-white hover:bg-opacity-20 rounded-full transition-colors"
                                >
                                  <Edit3 className="w-4 h-4" />
                                </button>
                                <button
                                  onClick={() => handleRemoveCreditCard(index)}
                                  className="p-2 hover:bg-white hover:bg-opacity-20 rounded-full transition-colors"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </div>
                            <div className="absolute top-0 right-0 w-20 h-20 bg-white bg-opacity-10 rounded-full -mr-10 -mt-10"></div>
                          </div>
                        )}
                      </div>
                    ))}
                    
                    {addNewCreditCard && (
                      <div className="bg-white p-4 rounded-lg border-2 border-orange-300">
                        <div className="grid grid-cols-2 gap-3 mb-3">
                          <div className='flex items-center justify-between space-x-2'>
                            <div>
                                <label className="block text-xs font-medium text-gray-700 mb-1">Credit Card number</label>
                                <input
                                type="text"
                                maxLength={19}
                                name="last4"
                                placeholder="1234 3345 9878 4471"
                                value={tempCreditCard.last4.replace(/(\d{4})(?=\d)/g, "$1-").trim() || ""}
                                onChange={(e) => handleNewCreditCardText(e)}
                                className="w-full px-2 py-1 text-sm border border-gray-300 rounded-md focus:ring-1 focus:ring-orange-500"
                                />
                            </div>
                            <div className='w-[25%]'>
                                <label className="block text-xs font-medium text-gray-700 mb-1">CCV</label>
                                <input
                                type="text"
                                maxLength={4}
                                name="ccv"
                                placeholder="123"
                                value={tempCreditCard.ccv || ""}
                                onChange={(e) => handleNewCreditCardText(e)}
                                className="w-full px-2 py-1 text-sm border border-gray-300 rounded-md focus:ring-1 focus:ring-orange-500"
                                />
                            </div>
                          </div>
                          <div>
                            <label className="block text-xs font-medium text-gray-700 mb-1">Brand</label>
                            <select
                              name="brand"
                              value={tempCreditCard.brand || ""}
                              onChange={(e) => handleNewCreditCardText(e)}
                              className="w-full px-2 py-1 text-sm border border-gray-300 rounded-md focus:ring-1 focus:ring-orange-500"
                            >
                              <option value="Select">Select</option>
                              <option value="Visa">Visa</option>
                              <option value="Mastercard">Mastercard</option>
                              <option value="American Express">American Express</option>
                              <option value="Discover">Discover</option>
                            </select>
                          </div>
                          <div>
                            <label className="block text-xs font-medium text-gray-700 mb-1">Expiry Month</label>
                            <select
                              name='expiryMonth'
                              value={tempCreditCard.expiryMonth}
                              onChange={(e) => handleNewCreditCardText(e)}
                              className="w-full px-2 py-1 text-sm border border-gray-300 rounded-md focus:ring-1 focus:ring-orange-500"
                            >
                                <option value="Select">Select</option>
                              {Array.from({length: 12}, (_, i) => (
                                <option key={i + 1} value={i + 1}>{String(i + 1).padStart(2, '0')}</option>
                              ))}
                            </select>
                          </div>
                          <div>
                            <label className="block text-xs font-medium text-gray-700 mb-1">Expiry Year</label>
                            <select
                              name='expiryYear'
                              value={tempCreditCard.expiryYear}
                              onChange={(e) => handleNewCreditCardText(e)}
                              className="w-full px-2 py-1 text-sm border border-gray-300 rounded-md focus:ring-1 focus:ring-orange-500"
                            >
                                <option value="Select">Select</option>
                              {Array.from({length: 10}, (_, i) => {
                                const year = new Date().getFullYear() + i;
                                return <option key={year} value={year}>{year}</option>;
                              })}
                            </select>
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <label className="flex items-center space-x-2">
                            <input
                              name='isDefault'
                              type="checkbox"
                              checked={tempCreditCard.isDefault}
                              onChange={(e) => handleNewCreditCardText(e)}
                              className="rounded border-gray-300 text-orange-600 focus:ring-orange-500"
                            />
                            <span className="text-sm text-gray-700">Default card</span>
                          </label>
                          <div className="flex space-x-2">
                            <button
                              onClick={undefined}
                              className="px-3 py-1 text-sm text-gray-600 hover:bg-gray-100 rounded-md transition-colors"
                            >
                              Cancel
                            </button>
                            <button
                              onClick={handleNewCreditCardChange}
                              className="px-3 py-1 text-sm bg-orange-600 text-white hover:bg-orange-700 rounded-md transition-colors"
                            >
                              Add Credit Card
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
    )
}