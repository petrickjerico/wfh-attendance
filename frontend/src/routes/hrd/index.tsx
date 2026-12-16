import IconButton from "../../shared/components/buttons/icon-button";

export async function loader() {
  return null;
}

export default function HrdPage() {
  return (
    <div>
      <h1>HRD Page</h1>
      <p>Welcome to the HRD page.</p>
      <IconButton icon={<span>←</span>} onClick={() => window.history.back()} />
    </div>
  );
}
