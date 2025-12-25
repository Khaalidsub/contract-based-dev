import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import type { PropsWithChildren } from 'react';
import { contractClient } from '@contract-based-dev/contract-client';

const queryClient = new QueryClient();
export const Providers = ({ children }: PropsWithChildren) => {
  return (
    <QueryClientProvider client={queryClient}>
      <contractClient.ReactQueryProvider>
        {children}
      </contractClient.ReactQueryProvider>
    </QueryClientProvider>
  );
};
