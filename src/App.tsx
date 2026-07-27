import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import { Outlet } from "react-router-dom";

function App() {
  return (
    <>
      <Header />

      <main className="flex-1 w-full">
        <Outlet />
      </main>

      <Footer />
    </>
  );
}
export default App;
