import Sidebar from "./components/Sidebar.jsx";
import Header from "./components/Header.jsx";
import Workspace from "./components/Workspace.jsx";

function App() {

  return (

    <div className="flex min-h-screen bg-[#0B0D12] text-white">

      <Sidebar />

      <main className="flex-1 min-w-0">

        <Header />

        <div className="p-6 md:p-10">

          <Workspace />

        </div>

      </main>

    </div>

  );

}

export default App;