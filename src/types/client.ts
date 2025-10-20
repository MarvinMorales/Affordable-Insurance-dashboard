interface Base {
  id: string;
}

export interface AdditionalMember {
  name: string;
  birthDate: string;
  relationship: string;
  additionalPlans: ExtraPlan[];
}

export interface Insurance {
  id?: string;
  name: string;
  birthDate: string;
  enrolledDate: string;
  price: number;
  memberID: string;
  description: string;
  status?: "select" | "active" | "paused" | "canceled";
  aditionalMembers: AdditionalMember[];
}

export interface ExtraPlan {
  id?: string;
  name: string;
  startDate: string;
  description: string;
  price: number;
  status: "active" | "paused" | "canceled";
}

export interface CreditCard {
  id?: string;
  last4: string;
  brand: string;
  ccv: string;
  expiryMonth: string;
  expiryYear: string;
  isDefault: boolean;
}

export interface PendingTask {
  id?: string;
  title: string;
  description: string;
  priority: "Low" | "Medium" | "High";
  dueDate: string;
  status: string;
  assignedTo: string;
}

export interface ExtraNotes {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  createdBy: string;
}

export interface Client extends Base {
  clientName: string;
  state: string;
  ssn: string | null;
  currency: string;
  birthDate: string | null;
  agent: { id: string, name: string };
  status: "active" | "paused" | "canceled" | "not enrolled";
  paymentPeriodicity: "daily" | "monthly" | "quarterly" | "semi-annual" | "yearly";
  emails: string[];
  phones: string[];
  address: string;
  zipCode: string;
  insurance: Insurance[];
  additionalPlans: ExtraPlan[];
  creditCards: CreditCard[];
  pendingTasks: PendingTask[];
  extraNotes: ExtraNotes[];
}