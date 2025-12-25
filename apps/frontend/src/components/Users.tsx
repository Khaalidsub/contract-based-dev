import { contractClient } from '@contract-based-dev/contract-client';

export const Users = () => {
  const client = contractClient.useQueryClient();
  return <div>Users Component</div>;
};
