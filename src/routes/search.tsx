import { getRouteApi } from '@tanstack/react-router';

// Migrated from Pages Router getServerSideProps to a TanStack route loader.
const route = getRouteApi('/search');

export function SearchComponent() {
  const data = route.useLoaderData();
  return (
    <ul>
      {data.results.map((r: string) => (
        <li key={r}>{r}</li>
      ))}
    </ul>
  );
}
