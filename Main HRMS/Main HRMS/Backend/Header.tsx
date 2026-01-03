import { User } from "../types/auth";
import { Button } from "../components/ui/button";
import { LogOut, Users, UserCircle } from "lucide-react";

interface HeaderProps {
  user: User;
  onLogout: () => void;
}

export function Header({ user, onLogout }: HeaderProps) {
  return (
    <header className="bg-white border-b border-slate-200 shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 p-2 rounded-lg">
              <Users className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900">HRMS Portal</h1>
              <p className="text-xs text-slate-500">Human Resource Management</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-sm">
              <UserCircle className="h-5 w-5 text-slate-600" />
              <span className="text-slate-700 font-medium">{user.name}</span>
              <span className="text-slate-500">•</span>
              <span className="text-slate-600 capitalize">{user.role}</span>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={onLogout}
              className="border-slate-300 text-slate-700 hover:bg-slate-50"
            >
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}