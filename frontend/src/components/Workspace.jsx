import UploadBox from "./UploadBox.jsx";
import ChatWindow from "./ChatWindow.jsx";

function Workspace() {

  return (

    <div className="w-full max-w-6xl mx-auto">

      {/* Welcome Section */}
      <section className="mb-8">

        <h1 className="text-3xl font-bold tracking-tight">
          Welcome to DocuMind
        </h1>

        <p className="text-gray-400 mt-2">
          Upload your documents and let AI help
          you understand them better.
        </p>

      </section>

      {/* Document Upload */}
      <section className="mb-10">

        <h2 className="text-lg font-semibold mb-4">
          Upload your document
        </h2>

        <UploadBox />

      </section>

      {/* Chat Section */}
      <section>

        <ChatWindow />

      </section>

    </div>

  );

}

export default Workspace;