import {
  Plus,
  MessageSquare,
  FileText,
  Settings,
  Sparkles,
  Clock3
} from "lucide-react";

function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-[#11151D] border-r border-[#282F3C] flex flex-col p-5">

      {/* Logo */}
      <div className="flex items-center gap-3 mb-10">
        <div className="w-9 h-9 bg-violet-600 rounded-xl flex items-center justify-center">
          <Sparkles size={20} />
        </div>

        <h1 className="text-xl font-semibold tracking-tight">
          DocuMind
        </h1>
      </div>

      {/* New Chat Button */}
      <button className="flex items-center justify-center gap-2 bg-violet-600 hover:bg-violet-500 transition-colors rounded-xl py-3 text-sm font-medium">
        <Plus size={18} />
        New Chat
      </button>

      {/* Navigation */}
      <div className="mt-9">
        <p className="text-xs text-gray-500 uppercase tracking-wider mb-4">
          Workspace
        </p>

        <div className="flex items-center gap-3 p-3 rounded-lg bg-[#222735] text-white text-sm">
          <MessageSquare size={18} />
          Chat
        </div>

        <div className="flex items-center gap-3 p-3 rounded-lg text-gray-400 hover:bg-[#1B202B] hover:text-white transition-colors text-sm cursor-pointer">
          <FileText size={18} />
          My Documents
        </div>
      </div>

      {/* Recent Documents */}
      <div className="mt-9">
        <div className="flex items-center gap-2 mb-4">
          <Clock3 size={15} className="text-gray-500" />
          <p className="text-xs text-gray-500 uppercase tracking-wider">
            Recent Documents
          </p>
        </div>

        <p className="text-sm text-gray-500 px-2">
          No documents yet
        </p>
      </div>

      {/* Settings */}
      <div className="mt-auto border-t border-[#282F3C] pt-5">
        <div className="flex items-center gap-3 text-gray-400 hover:text-white cursor-pointer text-sm">
          <Settings size={18} />
          Settings
        </div>

        <div className="flex items-center gap-3 mt-6">
          <div className="w-9 h-9 rounded-full bg-violet-500/20 flex items-center justify-center text-violet-300 font-semibold">
            U
          </div>

          <div>
            <p className="text-sm font-medium">User</p>
            <p className="text-xs text-gray-500">
              Free Plan
            </p>
          </div>
        </div>
      </div>

    </aside>
  );
}

export default Sidebar;