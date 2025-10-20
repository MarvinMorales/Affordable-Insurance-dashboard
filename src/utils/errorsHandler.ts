import configuration from "../data/configuration.json";

const { errorCatalog } = configuration.contexts.authContext;
const { __NOT_AUTHENTICATED__ } = errorCatalog;

export default function ErrorsHandler(error: string, executeFunc?: () => void) {
  switch (error) {
    case __NOT_AUTHENTICATED__.code:
      if (executeFunc) executeFunc();
      break;
  }
}
