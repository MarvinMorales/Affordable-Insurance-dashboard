import { getData } from "..";
import config from "../../data/configuration.json";
import { GenericResponse } from "../../types";


const {
  rootURL,
  contexts: {
    clientsContext: {
      service: {
        baseURL,
        endpoints: { getClients },
      },
    },
  },
} = config;

// Retrieve full client list
export const requestClientList = (): Promise<GenericResponse> => {
  const finalURL = rootURL + baseURL + getClients;
  return getData<GenericResponse>(finalURL);
};
