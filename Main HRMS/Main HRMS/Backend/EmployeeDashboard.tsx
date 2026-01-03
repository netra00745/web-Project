import { mockEmployees } from "../utils/auth";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { User, Mail, Building, Calendar, Briefcase, Shield } from "lucide-react";

interface EmployeeDashboardProps {
  employeeId: string;
}

export function EmployeeDashboard({ employeeId }: EmployeeDashboardProps) {
  const employee = mockEmployees.find(emp => emp.id === employeeId);

  if (!employee) {
    return (
      <div className="text-center py-12">
        <p className="text-slate-600">Employee not found</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">My Profile</h2>
        <p className="text-slate-600 mt-1">View your personal information and employment details</p>
      </div>

      {/* Profile Card */}
      <Card className="border-slate-200 shadow-sm max-w-2xl">
        <CardHeader className="pb-4">
          <div className="flex items-center gap-4">
            <div className="bg-blue-100 p-4 rounded-full">
              <User className="h-8 w-8 text-blue-600" />
            </div>
            <div>
              <CardTitle className="text-xl text-slate-900">{employee.name}</CardTitle>
              <CardDescription className="text-slate-600">{employee.jobTitle}</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-slate-500" />
                <div>
                  <p className="text-xs text-slate-500">Email</p>
                  <p className="text-sm font-medium text-slate-900">{employee.email}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <Building className="h-4 w-4 text-slate-500" />
                <div>
                  <p className="text-xs text-slate-500">Department</p>
                  <p className="text-sm font-medium text-slate-900">{employee.department}</p>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Briefcase className="h-4 w-4 text-slate-500" />
                <div>
                  <p className="text-xs text-slate-500">Job Title</p>
                  <p className="text-sm font-medium text-slate-900">{employee.jobTitle}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <Calendar className="h-4 w-4 text-slate-500" />
                <div>
                  <p className="text-xs text-slate-500">Hire Date</p>
                  <p className="text-sm font-medium text-slate-900">{employee.hireDate}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <Shield className="h-4 w-4 text-slate-500" />
            <div>
              <p className="text-xs text-slate-500">Employment Status</p>
              <Badge
                variant={employee.status === "Active" ? "default" : "secondary"}
                className={
                  employee.status === "Active"
                    ? "bg-green-100 text-green-700 hover:bg-green-100 mt-1"
                    : "bg-red-100 text-red-700 hover:bg-red-100 mt-1"
                }
              >
                {employee.status}
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Info Card */}
      <Card className="border-slate-200 shadow-sm max-w-2xl">
        <CardHeader>
          <CardTitle className="text-lg text-slate-900">Employee Information</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-sm text-blue-800">
              <strong>Welcome to your employee portal!</strong> This is your personal dashboard where you can view your employment information. 
              For any updates or questions, please contact the HR department.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}