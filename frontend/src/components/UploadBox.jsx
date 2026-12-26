import { useState } from "react";

import {
  UploadCloud,
  FileText,
  X,
  CheckCircle2
} from "lucide-react";

function UploadBox() {

  const [file, setFile] = useState(null);
  const [error, setError] = useState("");

  // Validate and select a PDF
  const handleFile = (selectedFile) => {

    setError("");

    if (!selectedFile) return;

    // Check file type
    if (selectedFile.type !== "application/pdf") {
      setError("Please select a PDF file.");
      return;
    }

    // Check file size (50 MB)
    if (selectedFile.size > 50 * 1024 * 1024) {
      setError("File size must be less than 10 MB.");
      return;
    }

    setFile(selectedFile);
  };

  // Handle file selection
  const handleChange = (event) => {
    handleFile(event.target.files[0]);
    event.target.value = "";
  };

  // Handle drag and drop
  const handleDrop = (event) => {
    event.preventDefault();
    handleFile(event.dataTransfer.files[0]);
  };

  // Remove selected file
  const removeFile = () => {
    setFile(null);
    setError("");
  };

  return (

    <div className="w-full max-w-2xl mx-auto mt-10">

      <div
        onDragOver={(event) => event.preventDefault()}
        onDrop={handleDrop}
        className="border-2 border-dashed border-[#353D4D] rounded-2xl p-10 text-center bg-[#151923] hover:border-violet-500 transition-colors"
      >

        <div className="w-16 h-16 bg-violet-500/10 rounded-2xl flex items-center justify-center mx-auto mb-5">

          <UploadCloud
            size={30}
            className="text-violet-400"
          />

        </div>

        <h3 className="text-xl font-semibold mb-2">
          Upload your document
        </h3>

        <p className="text-gray-400 text-sm mb-6">
          Drag and drop your PDF here, or browse files
        </p>

        <label className="inline-flex items-center gap-2 bg-violet-600 hover:bg-violet-500 px-6 py-3 rounded-xl cursor-pointer transition-colors text-sm font-medium">

          <UploadCloud size={18} />

          Browse Files

          <input
            type="file"
            accept=".pdf,application/pdf"
            onChange={handleChange}
            className="hidden"
          />

        </label>

        <p className="text-xs text-gray-500 mt-5">
          PDF files only · Maximum size 50 MB
        </p>

      </div>

      {/* Error Message */}
      {error && (
        <p className="text-red-400 text-sm mt-4">
          {error}
        </p>
      )}

      {/* Selected File */}
      {file && (

        <div className="mt-5 p-4 bg-[#151923] border border-[#353D4D] rounded-xl flex items-center justify-between">

          <div className="flex items-center gap-3">

            <FileText className="text-violet-400" size={25} />

            <div>
              <p className="text-sm font-medium">
                {file.name}
              </p>

              <p className="text-xs text-gray-500">
                {(file.size / (1024 * 1024)).toFixed(2)} MB
              </p>
            </div>

            <CheckCircle2
              size={17}
              className="text-green-400"
            />

          </div>

          <button
            onClick={removeFile}
            className="text-gray-400 hover:text-red-400"
            aria-label="Remove selected file"
          >
            <X size={19} />
          </button>

        </div>

      )}

    </div>

  );
}

export default UploadBox;