import { useQuery } from '@tanstack/react-query';

interface ApiResponse {
  message: string;
}

async function fetchApiData(): Promise<ApiResponse> {
  const response = await fetch('http://localhost:3000/api/');
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
}

export function ApiData() {
  const { data, error, isLoading, isError } = useQuery<ApiResponse>({
    queryKey: ['apiData'],
    queryFn: fetchApiData,
  });

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (isError) {
    return <div>Error: {error?.message}</div>;
  }

  if (!data) {
    return <div>empty</div>;
  }

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">API Data</h1>
      <div className="bg-gray-100 p-4 rounded">
        <p className="text-lg">Message: {data.message}</p>
      </div>
    </div>
  );
}
