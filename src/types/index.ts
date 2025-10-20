import { ReactNode } from "react";

export interface GenericError {
  code: string;
  description: string;
}

export interface ProvidersInterface {
  children: ReactNode;
}

export interface ProtectedRouteINterface {
  children: ReactNode;
  isAllowed?: boolean;
}

export interface GenericResponse {
  data: any;
  success: boolean;
  error: GenericError | string | null;
}
