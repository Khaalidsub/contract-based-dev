import { contractClient } from '@contract-based-dev/contract-client';

export const Users = () => {
  const users = contractClient.users.getAll.useQuery({
    queryKey: ['getAllUsers'],
  });

  if (users.isLoading) return <div>Loading...</div>;
  if (users.error || users.data?.status !== 200) return <div>Error</div>;

  /**
   * notice that users.data.body contains the array of users with the shape defined
   */
  return (
    <div>
      Users:{' '}
      {users.data.body.map((user) => (
        <div key={user.id}>ID: {user.id}</div>
      ))}
    </div>
  );
};
