import { getData, postData } from "..";
import config from "../../data/configuration.json";
import { GenericResponse } from "../../types";

const {
  rootURL,
  contexts: {
    authContext: {
      service: {
        baseURL,
        endpoints: { loginURL, listOfUsers, userData, logOut },
      },
    },
  },
} = config;

interface LoginPayload {
  user: string;
  password: string;
  type: string;
}

// Login request
export const loginRequest = (
  payload: LoginPayload
): Promise<GenericResponse> => {
  const finalURL = rootURL + baseURL + loginURL;
  return postData<GenericResponse, LoginPayload>(finalURL, payload);
};

// Retrieve full client list
export const retireveListOfClients = (): Promise<GenericResponse> => {
  const finalURL = rootURL + baseURL + listOfUsers;
  return getData<GenericResponse>(finalURL);
};

// Retrieve full user data
export const retireveUserData = (): Promise<GenericResponse> => {
  const finalURL = rootURL + baseURL + userData;
  return getData<GenericResponse>(finalURL);
};

// Retrieve full user data
export const requstLogOut = (): Promise<GenericResponse> => {
  const finalURL = rootURL + baseURL + logOut;
  return getData<GenericResponse>(finalURL);
};
