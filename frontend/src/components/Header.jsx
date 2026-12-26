import {
  Search,
  Sparkles,
  ChevronDown
} from "lucide-react";

function Header() {
  return (
    <header className="w-full h-16 flex items-center justify-between border-b border-[#282F3C] px-8">

      {/* Left Section */}
      <div>
        <p className="text-sm text-gray-400">
          Workspace / <span className="text-white">Chat</span>
        </p>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-5">

        {/* Search */}
        <div className="flex items-center gap-2 bg-[#151923] border border-[#282F3C] rounded-lg px-3 py-2">

          <Search size={16} className="text-gray-500" />

          <input
            type="text"
            placeholder="Search documents..."
            className="bg-transparent outline-none text-sm w-40 text-white placeholder:text-gray-500"
          />

        </div>

        {/* AI Status */}
        <div className="flex items-center gap-2 text-sm text-green-400">

          <Sparkles size={16} />

          <span>AI Ready</span>

        </div>

        {/* Profile */}
        <button className="flex items-center gap-2">

          <div className="w-9 h-9 rounded-full bg-violet-500/20 flex items-center justify-center text-violet-300 font-semibold">
            U
          </div>

          <ChevronDown size={15} className="text-gray-400" />

        </button>

      </div>

    </header>
  );
}

export default Header;