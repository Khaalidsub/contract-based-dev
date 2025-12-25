
import { initTsrReactQuery } from '@ts-rest/react-query/v5';
import { contract } from '@contract-based-dev/contract';

export const contractClient = initTsrReactQuery(contract, {
  baseUrl: 'http://localhost:3000',
  baseHeaders: {
    'x-app-source': 'ts-rest',
  },
});