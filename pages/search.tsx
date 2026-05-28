import type { GetServerSideProps } from 'next';

// Pages Router route at /search (pre-migration).
export const getServerSideProps: GetServerSideProps = async () => {
  return { props: { results: [] as string[] } };
};

export default function Search(props: { results: string[] }) {
  return (
    <ul>
      {props.results.map((r) => (
        <li key={r}>{r}</li>
      ))}
    </ul>
  );
}
