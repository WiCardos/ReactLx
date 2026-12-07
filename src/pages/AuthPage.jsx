import Login from "../components/Login";
import FirstComponent from "../components/FirstCompenent";

export default function AuthPage() {
  return (
    <section className="container py-4">
      <h2 className="text-center mb-4">Registo & Login</h2>

      <div className="d-flex justify-content-center">
        <div style={{ width: "100%", maxWidth: "460px" }}>
          <Login />
        </div>
      </div>

      <div className="mt-4 text-center">
        <FirstComponent />
      </div>
    </section>
  );
}