import { mockEmployees } from "../utils/auth";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Users, UserCheck, UserX, Building } from "lucide-react";

export function HRDashboard() {
  const activeEmployees = mockEmployees.filter(emp => emp.status === "Active").length;
  const inactiveEmployees = mockEmployees.filter(emp => emp.status === "Inactive").length;
  const departments = [...new Set(mockEmployees.map(emp => emp.department))].length;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">HR Dashboard</h2>
        <p className="text-slate-600 mt-1">Manage and view all employee information</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="border-slate-200 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="bg-blue-100 p-2 rounded-lg">
                <Users className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900">{mockEmployees.length}</p>
                <p className="text-sm text-slate-600">Total Employees</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-slate-200 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="bg-green-100 p-2 rounded-lg">
                <UserCheck className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900">{activeEmployees}</p>
                <p className="text-sm text-slate-600">Active</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-slate-200 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="bg-red-100 p-2 rounded-lg">
                <UserX className="h-5 w-5 text-red-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900">{inactiveEmployees}</p>
                <p className="text-sm text-slate-600">Inactive</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-slate-200 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="bg-purple-100 p-2 rounded-lg">
                <Building className="h-5 w-5 text-purple-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900">{departments}</p>
                <p className="text-sm text-slate-600">Departments</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Employee Table */}
      <Card className="border-slate-200 shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-slate-900">Employee Directory</CardTitle>
          <CardDescription className="text-slate-600">
            View all employees and their current status
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="text-left py-3 px-4 font-medium text-slate-700">Name</th>
                  <th className="text-left py-3 px-4 font-medium text-slate-700">Email</th>
                  <th className="text-left py-3 px-4 font-medium text-slate-700">Department</th>
                  <th className="text-left py-3 px-4 font-medium text-slate-700">Job Title</th>
                  <th className="text-left py-3 px-4 font-medium text-slate-700">Status</th>
                  <th className="text-left py-3 px-4 font-medium text-slate-700">Hire Date</th>
                </tr>
              </thead>
              <tbody>
                {mockEmployees.map((employee) => (
                  <tr key={employee.id} className="border-b border-slate-100 hover:bg-slate-50">
                    <td className="py-3 px-4">
                      <div className="font-medium text-slate-900">{employee.name}</div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="text-slate-600 text-sm">{employee.email}</div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="text-slate-600 text-sm">{employee.department}</div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="text-slate-600 text-sm">{employee.jobTitle}</div>
                    </td>
                    <td className="py-3 px-4">
                      <Badge
                        variant={employee.status === "Active" ? "default" : "secondary"}
                        className={
                          employee.status === "Active"
                            ? "bg-green-100 text-green-700 hover:bg-green-100"
                            : "bg-red-100 text-red-700 hover:bg-red-100"
                        }
                      >
                        {employee.status}
                      </Badge>
                    </td>
                    <td className="py-3 px-4">
                      <div className="text-slate-600 text-sm">{employee.hireDate}</div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}