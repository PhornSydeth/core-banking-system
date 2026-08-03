import React, { useEffect, useState } from "react";
import { AuthService,type AdminUserResponse } from "../service/authService.ts";
import Header from "../components/Header.tsx";
import Footer from "../components/Footer.tsx";
import { extractErrorMessage } from "../utils/errorHandler.ts";

const AdminDashboard: React.FC = () => {
    const [users, setUsers] = useState<AdminUserResponse[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [searchTerm, setSearchTerm] = useState<string>("");
    const [roleFilter, setRoleFilter] = useState<string>("ALL");
    const [statusFilter, setStatusFilter] = useState<string>("ALL");

    const fetchUsers = async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await AuthService.getAllUsers();
            setUsers(data);
        } catch (err: any) {
            setError(extractErrorMessage(err, "Failed to load admin user data"));
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    // Filter calculations
    const totalUsers = users.length;
    const verifiedUsers = users.filter((u) => u.isVerified).length;
    const adminCount = users.filter((u) =>
        u.roles?.some((r) => r.includes("ADMIN"))
    ).length;
    const unverifiedUsers = users.filter((u) => !u.isVerified).length;

    const filteredUsers = users.filter((user) => {
        const matchesSearch =
            user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
            user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
            user.id.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesRole =
            roleFilter === "ALL" ||
            (roleFilter === "ADMIN" &&
                user.roles?.some((r) => r.includes("ADMIN"))) ||
            (roleFilter === "USER" &&
                !user.roles?.some((r) => r.includes("ADMIN")));

        const matchesStatus =
            statusFilter === "ALL" ||
            (statusFilter === "VERIFIED" && user.isVerified) ||
            (statusFilter === "UNVERIFIED" && !user.isVerified);

        return matchesSearch && matchesRole && matchesStatus;
    });

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
            <Header />

            <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Page Title Header */}
                <div className="md:flex md:items-center md:justify-between mb-8">
                    <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-3">
                            <div className="p-2.5 bg-blue-600 text-white rounded-xl shadow-md">
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
                                    />
                                </svg>
                            </div>
                            <div>
                                <h1 className="text-2xl font-extrabold text-gray-900 sm:text-3xl tracking-tight">
                                    Admin User Directory
                                </h1>
                                <p className="text-sm text-gray-500 mt-0.5">
                                    Manage and review all registered system accounts and administrative roles
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="mt-4 md:mt-0 flex items-center space-x-3">
                        <button
                            onClick={fetchUsers}
                            disabled={loading}
                            className="inline-flex items-center px-4 py-2.5 border border-gray-300 shadow-sm text-sm font-semibold rounded-xl text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors disabled:opacity-50"
                        >
                            <svg
                                className={`w-4 h-4 mr-2 text-gray-500 ${
                                    loading ? "animate-spin" : ""
                                }`}
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                                />
                            </svg>
                            Refresh Data
                        </button>
                    </div>
                </div>

                {/* Metrics Cards Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
                    {/* Card 1: Total Users */}
                    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between">
                        <div>
                            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                                Total Users
                            </p>
                            <h3 className="text-3xl font-extrabold text-gray-900 mt-1">
                                {totalUsers}
                            </h3>
                        </div>
                        <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                            </svg>
                        </div>
                    </div>

                    {/* Card 2: Verified Accounts */}
                    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between">
                        <div>
                            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                                Verified Users
                            </p>
                            <h3 className="text-3xl font-extrabold text-green-600 mt-1">
                                {verifiedUsers}
                            </h3>
                        </div>
                        <div className="w-12 h-12 rounded-xl bg-green-50 text-green-600 flex items-center justify-center">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                    </div>

                    {/* Card 3: Admin Accounts */}
                    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between">
                        <div>
                            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                                Administrators
                            </p>
                            <h3 className="text-3xl font-extrabold text-purple-600 mt-1">
                                {adminCount}
                            </h3>
                        </div>
                        <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                            </svg>
                        </div>
                    </div>

                    {/* Card 4: Unverified Accounts */}
                    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between">
                        <div>
                            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                                Unverified
                            </p>
                            <h3 className="text-3xl font-extrabold text-amber-600 mt-1">
                                {unverifiedUsers}
                            </h3>
                        </div>
                        <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                            </svg>
                        </div>
                    </div>
                </div>

                {/* Filters & Search Controls */}
                <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    {/* Search Input */}
                    <div className="relative flex-1 max-w-md">
                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                            <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                        </div>
                        <input
                            type="text"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder="Search by username, email or ID..."
                            className="block w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-xl bg-gray-50 focus:bg-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                        />
                    </div>

                    {/* Filter Pills */}
                    <div className="flex flex-wrap items-center gap-3">
                        <div className="flex items-center space-x-1 bg-gray-100 p-1 rounded-xl">
                            <button
                                onClick={() => setRoleFilter("ALL")}
                                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                                    roleFilter === "ALL"
                                        ? "bg-white text-gray-900 shadow-sm"
                                        : "text-gray-600 hover:text-gray-900"
                                }`}
                            >
                                All Roles
                            </button>
                            <button
                                onClick={() => setRoleFilter("ADMIN")}
                                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                                    roleFilter === "ADMIN"
                                        ? "bg-purple-600 text-white shadow-sm"
                                        : "text-gray-600 hover:text-gray-900"
                                }`}
                            >
                                Admins
                            </button>
                            <button
                                onClick={() => setRoleFilter("USER")}
                                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                                    roleFilter === "USER"
                                        ? "bg-blue-600 text-white shadow-sm"
                                        : "text-gray-600 hover:text-gray-900"
                                }`}
                            >
                                Users
                            </button>
                        </div>

                        <div className="flex items-center space-x-1 bg-gray-100 p-1 rounded-xl">
                            <button
                                onClick={() => setStatusFilter("ALL")}
                                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                                    statusFilter === "ALL"
                                        ? "bg-white text-gray-900 shadow-sm"
                                        : "text-gray-600 hover:text-gray-900"
                                }`}
                            >
                                All Status
                            </button>
                            <button
                                onClick={() => setStatusFilter("VERIFIED")}
                                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                                    statusFilter === "VERIFIED"
                                        ? "bg-green-600 text-white shadow-sm"
                                        : "text-gray-600 hover:text-gray-900"
                                }`}
                            >
                                Verified
                            </button>
                            <button
                                onClick={() => setStatusFilter("UNVERIFIED")}
                                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                                    statusFilter === "UNVERIFIED"
                                        ? "bg-amber-600 text-white shadow-sm"
                                        : "text-gray-600 hover:text-gray-900"
                                }`}
                            >
                                Unverified
                            </button>
                        </div>
                    </div>
                </div>

                {/* Error Banner */}
                {error && (
                    <div className="mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <span className="text-sm font-medium">{error}</span>
                        </div>
                        <button
                            onClick={fetchUsers}
                            className="text-xs font-bold text-red-700 hover:underline"
                        >
                            Retry
                        </button>
                    </div>
                )}

                {/* Main Content Table Container */}
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                    {loading ? (
                        <div className="p-12 text-center">
                            <div className="inline-block animate-spin rounded-full h-10 w-10 border-4 border-blue-600 border-t-transparent mb-4"></div>
                            <p className="text-sm text-gray-500 font-medium">Fetching registered users from server...</p>
                        </div>
                    ) : filteredUsers.length === 0 ? (
                        <div className="p-12 text-center">
                            <svg
                                className="mx-auto h-12 w-12 text-gray-300 mb-3"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="1.5"
                                    d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                                />
                            </svg>
                            <h3 className="text-base font-bold text-gray-900">No users found</h3>
                            <p className="text-sm text-gray-500 mt-1">
                                {searchTerm
                                    ? "No user account matched your search criteria."
                                    : "There are no users registered in the system."}
                            </p>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                                            User Profile
                                        </th>
                                        <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                                            User ID
                                        </th>
                                        <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                                            Roles
                                        </th>
                                        <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                                            Verification Status
                                        </th>
                                        <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                                            Joined Date
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-100">
                                    {filteredUsers.map((user) => {
                                        const isAdminRole = user.roles?.some((r) =>
                                            r.includes("ADMIN")
                                        );
                                        return (
                                            <tr
                                                key={user.id}
                                                className="hover:bg-blue-50/40 transition-colors"
                                            >
                                                {/* User Info Column */}
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <div className="flex items-center gap-3">
                                                        <div
                                                            className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm border ${
                                                                isAdminRole
                                                                    ? "bg-purple-100 text-purple-700 border-purple-300"
                                                                    : "bg-blue-100 text-blue-700 border-blue-300"
                                                            }`}
                                                        >
                                                            {user.username
                                                                ? user.username
                                                                      .charAt(0)
                                                                      .toUpperCase()
                                                                : "U"}
                                                        </div>
                                                        <div>
                                                            <div className="text-sm font-bold text-gray-900">
                                                                {user.username}
                                                            </div>
                                                            <div className="text-xs text-gray-500">
                                                                {user.email}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </td>

                                                {/* User ID Column */}
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <span className="font-mono text-xs text-gray-600 bg-gray-100 px-2.5 py-1 rounded-md">
                                                        {user.id}
                                                    </span>
                                                </td>

                                                {/* Roles Column */}
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <div className="flex flex-wrap gap-1.5">
                                                        {user.roles && user.roles.length > 0 ? (
                                                            user.roles.map((role) => (
                                                                <span
                                                                    key={role}
                                                                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold ${
                                                                        role.includes("ADMIN")
                                                                            ? "bg-purple-100 text-purple-800 border border-purple-200"
                                                                            : "bg-blue-100 text-blue-800 border border-blue-200"
                                                                    }`}
                                                                >
                                                                    {role.replace("ROLE_", "")}
                                                                </span>
                                                            ))
                                                        ) : (
                                                            <span className="text-xs text-gray-400 italic">
                                                                No roles
                                                            </span>
                                                        )}
                                                    </div>
                                                </td>

                                                {/* Verification Status Column */}
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    {user.isVerified ? (
                                                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-green-50 text-green-700 border border-green-200">
                                                            <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                                                            Verified
                                                        </span>
                                                    ) : (
                                                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-700 border border-amber-200">
                                                            <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                                                            Unverified
                                                        </span>
                                                    )}
                                                </td>

                                                {/* Joined Date Column */}
                                                <td className="px-6 py-4 whitespace-nowrap text-xs text-gray-500 font-medium">
                                                    {user.createdAt
                                                        ? new Date(user.createdAt).toLocaleDateString(
                                                              undefined,
                                                              {
                                                                  year: "numeric",
                                                                  month: "short",
                                                                  day: "numeric",
                                                                  hour: "2-digit",
                                                                  minute: "2-digit",
                                                              }
                                                          )
                                                        : "N/A"}
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default AdminDashboard;
