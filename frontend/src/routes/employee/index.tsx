import IconButton from "../../shared/components/buttons/icon-button";

export async function loader() {
  return null;
}

export default function EmployeePage() {
  return (
    <div>
      <h1>Employee Page</h1>
      <p>Welcome to the employee page.</p>
      <IconButton icon={<span>←</span>} onClick={() => window.history.back()} />
    </div>
  );
}
