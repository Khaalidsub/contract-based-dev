
import { initQueryClient } from '@ts-rest/react-query';
import { contract } from '@contract-based-dev/contract';

export const contratClient = initQueryClient(contract, {
  baseUrl: 'http://localhost:3000',
  baseHeaders: {
    'x-app-source': 'ts-rest',
  },
});