import React from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { Client, ClientFormValues } from '../../types/client';
import Button from '../ui/Button';
import { Plus, Trash2, User, Mail, Phone, MapPin, CreditCard, DollarSign, FileText } from 'lucide-react';

interface ClientFormProps {
  onSubmit: (data: ClientFormValues) => void;
  onCancel: () => void;
  initialData?: Client;
}

const phoneRegExp = /^(\+?\d{0,4})?\s?-?\s?(\(?\d{3}\)?)\s?-?\s?(\(?\d{3}\)?)\s?-?\s?(\(?\d{4}\)?)?$/;

const schema = yup.object({
  clientName: yup.string().required('Client name is required'),
  state: yup.string().required('State is required'),
  ssn: yup.string().nullable(),
  currency: yup.string().required('Currency is required'),
  agent: yup.string().required('Agent is required'),
  status: yup.string().required('Status is required'),
  paymentPeriodicity: yup.string().required('Payment periodicity is required'),
  emails: yup.array().of(yup.string().email('Invalid email address')).min(1, 'At least one email is required'),
  phones: yup.array().of(yup.string().matches(phoneRegExp, 'Invalid phone number')).min(1, 'At least one phone is required'),
  address: yup.string().required('Address is required'),
  zipCode: yup.string().required('Zip code is required'),
  insurance: yup.object({
    name: yup.string().required('Insurance name is required'),
    birthDate: yup.string().required('Birth date is required'),
    enrolledDate: yup.string().required('Enrolled date is required'),
    price: yup.number().positive('Price must be positive').required('Price is required'),
    memberID: yup.string().required('Member ID is required'),
    aditionalMembers: yup.array().of(
      yup.object({
        name: yup.string().required('Name is required'),
        birthDate: yup.string().required('Birth date is required'),
        relationship: yup.string().required('Relationship is required'),
        additionalPlans: yup.array().of(
          yup.object({
            startDate: yup.string().required('Start date is required'),
            brand: yup.string().required('Brand is required'),
            price: yup.number().positive('Price must be positive').required('Price is required'),
            status: yup.string().required('Status is required')
          })
        )
      })
    )
  }).nullable(),
  additionalPlans: yup.array().of(
    yup.object({
      startDate: yup.string().required('Start date is required'),
      brand: yup.string().required('Brand is required'),
      price: yup.number().positive('Price must be positive').required('Price is required'),
      status: yup.string().required('Status is required')
    })
  ),
  creditCards: yup.array().of(
    yup.object({
      card: yup.string().required('Card number is required'),
      name: yup.string().required('Name on card is required'),
      ccv: yup.string().required('CCV is required'),
      expiryDate: yup.string().required("Expiring date is required")
    })
  ).min(1, 'At least one payment method is required'),
  pendingTasks: yup.array().of(
    yup.object({
      description: yup.string().required('Description is required'),
      asignee: yup.string().required('Assignee is required'),
      status: yup.string().required('Status is required')
    })
  ),
  extraNotes: yup.array().of(
    yup.object({
      author: yup.string().required('Author is required'),
      description: yup.string().required('Description is required')
    })
  )
}).required();

const ClientForm: React.FC<ClientFormProps> = ({ onSubmit, onCancel, initialData }) => {
  const defaultValues: ClientFormValues = {
    clientName: '',
    state: '',
    ssn: null,
    currency: 'USD',
    agent: '',
    status: 'active',
    paymentPeriodicity: 'monthly',
    emails: [''],
    phones: [''],
    address: '',
    zipCode: '',
    insurance: null,
    additionalPlans: [],
    creditCards: [{ card: '', name: '', ccv: '', expiryDate: "" }],
    pendingTasks: [],
    extraNotes: []
  };

  const { 
    register, 
    control, 
    handleSubmit, 
    formState: { errors },
    watch
  } = useForm<ClientFormValues>({
    resolver: yupResolver(schema),
    defaultValues: initialData || defaultValues
  });

  const { 
    fields: emailFields, 
    append: appendEmail, 
    remove: removeEmail 
  } = useFieldArray({ control, name: 'emails' });

  const { 
    fields: phoneFields, 
    append: appendPhone, 
    remove: removePhone 
  } = useFieldArray({ control, name: 'phones' });

  const { 
    fields: creditCardFields, 
    append: appendCreditCard, 
    remove: removeCreditCard 
  } = useFieldArray({ control, name: 'creditCards' });

  const { 
    fields: additionalPlanFields, 
    append: appendAdditionalPlan, 
    remove: removeAdditionalPlan 
  } = useFieldArray({ control, name: 'additionalPlans' });

  const { 
    fields: taskFields, 
    append: appendTask, 
    remove: removeTask 
  } = useFieldArray({ control, name: 'pendingTasks' });

  const { 
    fields: noteFields, 
    append: appendNote, 
    remove: removeNote 
  } = useFieldArray({ control, name: 'extraNotes' });

  const hasInsurance = watch('insurance') !== null;

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Basic Information */}
        <div className="space-y-4">
          <h3 className="text-lg font-medium text-gray-900 flex items-center">
            <User className="w-5 h-5 mr-2 text-blue-600" />
            Basic Information
          </h3>
          
          <div>
            <label htmlFor="clientName" className="block text-sm font-medium text-gray-700">
              Client Name *
            </label>
            <input
              id="clientName"
              type="text"
              {...register('clientName')}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
            />
            {errors.clientName && (
              <p className="mt-1 text-sm text-red-600">{errors.clientName.message}</p>
            )}
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="state" className="block text-sm font-medium text-gray-700">
                State *
              </label>
              <input
                id="state"
                type="text"
                {...register('state')}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
              />
              {errors.state && (
                <p className="mt-1 text-sm text-red-600">{errors.state.message}</p>
              )}
            </div>
            <div>
              <label htmlFor="ssn" className="block text-sm font-medium text-gray-700">
                SSN
              </label>
              <input
                id="ssn"
                type="text"
                {...register('ssn')}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
              />
              {errors.ssn && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.ssn.message}
                </p>
              )}
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="currency" className="block text-sm font-medium text-gray-700">
                Currency *
              </label>
              <select
                id="currency"
                {...register('currency')}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
              >
                <option value="USD">USD</option>
                <option value="EUR">EUR</option>
                <option value="GBP">GBP</option>
                <option value="CAD">CAD</option>
              </select>
              {errors.currency && (
                <p className="mt-1 text-sm text-red-600">{errors.currency.message}</p>
              )}
            </div>
            <div>
              <label htmlFor="agent" className="block text-sm font-medium text-gray-700">
                Agent *
              </label>
              <input
                id="agent"
                type="text"
                {...register('agent')}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
              />
              {errors.agent && (
                <p className="mt-1 text-sm text-red-600">{errors.agent.message}</p>
              )}
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="status" className="block text-sm font-medium text-gray-700">
                Status *
              </label>
              <select
                id="status"
                {...register('status')}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
              >
                <option value="active">Active</option>
                <option value="paused">Paused</option>
                <option value="canceled">Canceled</option>
                <option value="not enrolled">Not Enrolled</option>
              </select>
              {errors.status && (
                <p className="mt-1 text-sm text-red-600">{errors.status.message}</p>
              )}
            </div>
            <div>
              <label htmlFor="paymentPeriodicity" className="block text-sm font-medium text-gray-700">
                Payment Periodicity *
              </label>
              <select
                id="paymentPeriodicity"
                {...register('paymentPeriodicity')}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
              >
                <option value="monthly">Monthly</option>
                <option value="quarterly">Quarterly</option>
                <option value="semi-annual">Semi-Annual</option>
                <option value="yearly">Yearly</option>
                <option value="daily">Daily</option>
              </select>
              {errors.paymentPeriodicity && (
                <p className="mt-1 text-sm text-red-600">{errors.paymentPeriodicity.message}</p>
              )}
            </div>
          </div>
        </div>
        
        {/* Contact Information */}
        <div className="space-y-4">
          <h3 className="text-lg font-medium text-gray-900 flex items-center">
            <Mail className="w-5 h-5 mr-2 text-blue-600" />
            Contact Information
          </h3>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email Addresses *
            </label>
            {emailFields.map((field, index) => (
              <div key={field.id} className="flex mb-2">
                <input
                  type="email"
                  {...register(`emails.${index}` as const)}
                  className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                  placeholder="email@example.com"
                />
                <button
                  type="button"
                  onClick={() => emailFields.length > 1 && removeEmail(index)}
                  className="ml-2 inline-flex items-center p-1 border border-transparent rounded-md text-red-700 hover:bg-red-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                  disabled={emailFields.length <= 1}
                >
                  <Trash2 className="h-5 w-5" />
                </button>
              </div>
            ))}
            {errors.emails && (
              <p className="mt-1 text-sm text-red-600">{errors.emails.message}</p>
            )}
            <button
              type="button"
              onClick={() => appendEmail('')}
              className="mt-1 inline-flex items-center px-3 py-1 border border-transparent text-sm font-medium rounded-md text-blue-700 bg-blue-100 hover:bg-blue-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              <Plus className="mr-1 h-4 w-4" />
              Add Email
            </button>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Phone Numbers *
            </label>
            {phoneFields.map((field, index) => (
              <div key={field.id} className="flex mb-2">
                <input
                  type="tel"
                  {...register(`phones.${index}` as const)}
                  className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                  placeholder="(555) 123-4567"
                />
                <button
                  type="button"
                  onClick={() => phoneFields.length > 1 && removePhone(index)}
                  className="ml-2 inline-flex items-center p-1 border border-transparent rounded-md text-red-700 hover:bg-red-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                  disabled={phoneFields.length <= 1}
                >
                  <Trash2 className="h-5 w-5" />
                </button>
              </div>
            ))}
            {errors.phones && (
              <p className="mt-1 text-sm text-red-600">{errors.phones.message}</p>
            )}
            <button
              type="button"
              onClick={() => appendPhone('')}
              className="mt-1 inline-flex items-center px-3 py-1 border border-transparent text-sm font-medium rounded-md text-blue-700 bg-blue-100 hover:bg-blue-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              <Plus className="mr-1 h-4 w-4" />
              Add Phone
            </button>
          </div>
          
          <div className="flex items-start space-x-2">
            <div className="flex-1">
              <label htmlFor="address" className="block text-sm font-medium text-gray-700">
                Address *
              </label>
              <input
                id="address"
                type="text"
                {...register('address')}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
              />
              {errors.address && (
                <p className="mt-1 text-sm text-red-600">{errors.address.message}</p>
              )}
            </div>
            <div className="w-1/3">
              <label htmlFor="zipCode" className="block text-sm font-medium text-gray-700">
                Zip Code *
              </label>
              <input
                id="zipCode"
                type="text"
                {...register('zipCode')}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
              />
              {errors.zipCode && (
                <p className="mt-1 text-sm text-red-600">{errors.zipCode.message}</p>
              )}
            </div>
          </div>
        </div>
      </div>
      
      {/* Payment Methods */}
      <div>
        <h3 className="text-lg font-medium text-gray-900 flex items-center mb-4">
          <CreditCard className="w-5 h-5 mr-2 text-blue-600" />
          Payment Methods *
        </h3>
        
        {creditCardFields.map((field, index) => (
          <div key={field.id} className="mb-4 p-4 bg-gray-50 rounded-md">
            <div className="flex justify-between">
              <h4 className="text-md font-medium text-gray-900">Payment Method {index + 1}</h4>
              <button
                type="button"
                onClick={() => creditCardFields.length > 1 && removeCreditCard(index)}
                className="inline-flex items-center p-1 border border-transparent rounded-md text-red-700 hover:bg-red-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                disabled={creditCardFields.length <= 1}
              >
                <Trash2 className="h-5 w-5" />
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-2">
              <div>
                <label htmlFor={`creditCards.${index}.card`} className="block text-sm font-medium text-gray-700">
                  Card Number *
                </label>
                <input
                  id={`creditCards.${index}.card`}
                  type="text"
                  {...register(`creditCards.${index}.card` as const)}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                />
                {errors.creditCards?.[index]?.card && (
                  <p className="mt-1 text-sm text-red-600">{errors.creditCards[index]?.card?.message}</p>
                )}
              </div>
              <div>
                <label htmlFor={`creditCards.${index}.name`} className="block text-sm font-medium text-gray-700">
                  Name on Card *
                </label>
                <input
                  id={`creditCards.${index}.name`}
                  type="text"
                  {...register(`creditCards.${index}.name` as const)}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                />
                {errors.creditCards?.[index]?.name && (
                  <p className="mt-1 text-sm text-red-600">{errors.creditCards[index]?.name?.message}</p>
                )}
              </div>
              <div>
                <label htmlFor={`creditCards.${index}.ccv`} className="block text-sm font-medium text-gray-700">
                  CCV *
                </label>
                <input
                  id={`creditCards.${index}.ccv`}
                  type="text"
                  {...register(`creditCards.${index}.ccv` as const)}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                />
                {errors.creditCards?.[index]?.ccv && (
                  <p className="mt-1 text-sm text-red-600">{errors.creditCards[index]?.ccv?.message}</p>
                )}
              </div>
            </div>
          </div>
        ))}
        
        <button
          type="button"
          onClick={() => appendCreditCard({ card: '', name: '', ccv: '' })}
          className="inline-flex items-center px-3 py-2 border border-transparent text-sm font-medium rounded-md text-blue-700 bg-blue-100 hover:bg-blue-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        >
          <Plus className="mr-1 h-4 w-4" />
          Add Payment Method
        </button>
      </div>
      
      {/* Insurance Information */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-medium text-gray-900 flex items-center">
            <DollarSign className="w-5 h-5 mr-2 text-blue-600" />
            Insurance Information
          </h3>
          
          <div className="flex items-center">
            <input
              type="checkbox"
              id="hasInsurance"
              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              checked={hasInsurance}
              onChange={(e) => {
                // This is handled by the controller with React Hook Form
              }}
            />
            <label htmlFor="hasInsurance" className="ml-2 block text-sm text-gray-900">
              Has Insurance
            </label>
          </div>
        </div>
        
        {hasInsurance && (
          <div className="space-y-4 p-4 bg-gray-50 rounded-md">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="insurance.name" className="block text-sm font-medium text-gray-700">
                  Insurance Provider *
                </label>
                <input
                  id="insurance.name"
                  type="text"
                  {...register('insurance.name')}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                />
                {errors.insurance?.name && (
                  <p className="mt-1 text-sm text-red-600">{errors.insurance.name.message}</p>
                )}
              </div>
              <div>
                <label htmlFor="insurance.memberID" className="block text-sm font-medium text-gray-700">
                  Member ID *
                </label>
                <input
                  id="insurance.memberID"
                  type="text"
                  {...register('insurance.memberID')}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                />
                {errors.insurance?.memberID && (
                  <p className="mt-1 text-sm text-red-600">{errors.insurance.memberID.message}</p>
                )}
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label htmlFor="insurance.birthDate" className="block text-sm font-medium text-gray-700">
                  Birth Date *
                </label>
                <input
                  id="insurance.birthDate"
                  type="date"
                  {...register('insurance.birthDate')}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                />
                {errors.insurance?.birthDate && (
                  <p className="mt-1 text-sm text-red-600">{errors.insurance.birthDate.message}</p>
                )}
              </div>
              <div>
                <label htmlFor="insurance.enrolledDate" className="block text-sm font-medium text-gray-700">
                  Enrolled Date *
                </label>
                <input
                  id="insurance.enrolledDate"
                  type="date"
                  {...register('insurance.enrolledDate')}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                />
                {errors.insurance?.enrolledDate && (
                  <p className="mt-1 text-sm text-red-600">{errors.insurance.enrolledDate.message}</p>
                )}
              </div>
              <div>
                <label htmlFor="insurance.price" className="block text-sm font-medium text-gray-700">
                  Monthly Premium *
                </label>
                <input
                  id="insurance.price"
                  type="number"
                  step="0.01"
                  {...register('insurance.price')}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                />
                {errors.insurance?.price && (
                  <p className="mt-1 text-sm text-red-600">{errors.insurance.price.message}</p>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
      
      {/* Additional Plans */}
      <div>
        <h3 className="text-lg font-medium text-gray-900 flex items-center mb-4">
          <FileText className="w-5 h-5 mr-2 text-blue-600" />
          Additional Plans
        </h3>
        
        {additionalPlanFields.map((field, index) => (
          <div key={field.id} className="mb-4 p-4 bg-gray-50 rounded-md">
            <div className="flex justify-between">
              <h4 className="text-md font-medium text-gray-900">Plan {index + 1}</h4>
              <button
                type="button"
                onClick={() => removeAdditionalPlan(index)}
                className="inline-flex items-center p-1 border border-transparent rounded-md text-red-700 hover:bg-red-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
              >
                <Trash2 className="h-5 w-5" />
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
              <div>
                <label htmlFor={`additionalPlans.${index}.brand`} className="block text-sm font-medium text-gray-700">
                  Brand *
                </label>
                <input
                  id={`additionalPlans.${index}.brand`}
                  type="text"
                  {...register(`additionalPlans.${index}.brand` as const)}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                />
                {errors.additionalPlans?.[index]?.brand && (
                  <p className="mt-1 text-sm text-red-600">{errors.additionalPlans[index]?.brand?.message}</p>
                )}
              </div>
              <div>
                <label htmlFor={`additionalPlans.${index}.startDate`} className="block text-sm font-medium text-gray-700">
                  Start Date *
                </label>
                <input
                  id={`additionalPlans.${index}.startDate`}
                  type="date"
                  {...register(`additionalPlans.${index}.startDate` as const)}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                />
                {errors.additionalPlans?.[index]?.startDate && (
                  <p className="mt-1 text-sm text-red-600">{errors.additionalPlans[index]?.startDate?.message}</p>
                )}
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
              <div>
                <label htmlFor={`additionalPlans.${index}.price`} className="block text-sm font-medium text-gray-700">
                  Price *
                </label>
                <input
                  id={`additionalPlans.${index}.price`}
                  type="number"
                  step="0.01"
                  {...register(`additionalPlans.${index}.price` as const, { valueAsNumber: true })}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                />
                {errors.additionalPlans?.[index]?.price && (
                  <p className="mt-1 text-sm text-red-600">{errors.additionalPlans[index]?.price?.message}</p>
                )}
              </div>
              <div>
                <label htmlFor={`additionalPlans.${index}.status`} className="block text-sm font-medium text-gray-700">
                  Status *
                </label>
                <select
                  id={`additionalPlans.${index}.status`}
                  {...register(`additionalPlans.${index}.status` as const)}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                >
                  <option value="active">Active</option>
                  <option value="paused">Paused</option>
                  <option value="canceled">Canceled</option>
                </select>
                {errors.additionalPlans?.[index]?.status && (
                  <p className="mt-1 text-sm text-red-600">{errors.additionalPlans[index]?.status?.message}</p>
                )}
              </div>
            </div>
          </div>
        ))}
        
        <button
          type="button"
          onClick={() => appendAdditionalPlan({
            startDate: '',
            brand: '',
            price: 0,
            status: 'active',
          })}
          className="inline-flex items-center px-3 py-2 border border-transparent text-sm font-medium rounded-md text-blue-700 bg-blue-100 hover:bg-blue-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        >
          <Plus className="mr-1 h-4 w-4" />
          Add Plan
        </button>
      </div>
      
      {/* Form Actions */}
      <div className="pt-5 border-t border-gray-200 flex justify-end space-x-3">
        <Button variant="outline" onClick={onCancel} type="button">
          Cancel
        </Button>
        <Button type="submit">
          {initialData ? 'Update Client' : 'Register Client'}
        </Button>
      </div>
    </form>
  );
};

export default ClientForm;