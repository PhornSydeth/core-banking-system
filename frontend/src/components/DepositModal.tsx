import React, { useState } from "react";
import { AuthService } from "../service/authService";
import { extractErrorMessage } from "../utils/errorHandler";
import OtpVerificationModal from "./OtpVerificationModal";

interface DepositModalProps {
    isOpen: boolean;
    userEmail?: string;
    onClose: () => void;
    onSuccess: () => void;
    onVerifySuccess?: () => void;
}

const isVerificationError = (msg: string) =>
    msg.toLowerCase().includes("verify") || msg.toLowerCase().includes("verified");

const DepositModal: React.FC<DepositModalProps> = ({ isOpen, userEmail = "", onClose, onSuccess, onVerifySuccess }) => {
    const [accountNumber, setAccountNumber] = useState('');
    const [amount, setAmount] = useState<number | ''>('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [isVerifyError, setIsVerifyError] = useState(false);
    const [successMessage, setSuccessMessage] = useState<string | null>(null);
    const [showOtpModal, setShowOtpModal] = useState(false);

    if (!isOpen) return null;

    const handleDeposit = async () => {
        if (!accountNumber) {
            setError("Please enter an account number.");
            return;
        }
        if (!amount || Number(amount) <= 0) {
            setError("Please enter a valid amount.");
            return;
        }
        
        setLoading(true);
        setError(null);
        setIsVerifyError(false);
        setSuccessMessage(null);
        
        try {
            const isAccountExist = await AuthService.getAccountByNumber(accountNumber);
            if (!isAccountExist) {
                setError("Account does not exist.");
                setLoading(false);
                return;
            }
            await AuthService.deposit(accountNumber, Number(amount));
            setSuccessMessage("Deposit successful!");
            setTimeout(() => {
                onSuccess();
            }, 1500);
        } catch (err: any) {
            const msg = extractErrorMessage(err, "Failed to deposit funds.");
            if (isVerificationError(msg)) {
                setIsVerifyError(true);
            }
            setError(msg);
        } finally {
            setLoading(false);
        }
    };

    const handleVerifySuccess = async () => {
        setShowOtpModal(false);
        setIsVerifyError(false);
        setError(null);
        if (onVerifySuccess) onVerifySuccess();
    };

    return (
        <>
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden border border-gray-100 transform transition-all">
                    {/* Header */}
                    <div className="bg-gradient-to-r from-blue-600 to-indigo-700 px-6 py-5 flex justify-between items-center text-white">
                        <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold">Deposit Funds</h3>
                        </div>
                        <button onClick={onClose} className="text-white/80 hover:text-white focus:outline-none transition-colors">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                        </button>
                    </div>

                    <div className="p-6">
                        {/* Verification Error Banner */}
                        {isVerifyError && (
                            <div className="mb-5 bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start gap-3">
                                <div className="flex-shrink-0 mt-0.5">
                                    <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center">
                                        <svg className="w-4 h-4 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                                        </svg>
                                    </div>
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-bold text-amber-800">Account Not Verified</p>
                                    <p className="text-sm text-amber-700 mt-0.5">{error}</p>
                                    <button
                                        onClick={() => setShowOtpModal(true)}
                                        className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-white bg-amber-500 hover:bg-amber-600 px-4 py-1.5 rounded-lg transition-colors shadow-sm"
                                    >
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                        Verify Account Now
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* Generic Error */}
                        {error && !isVerifyError && (
                            <div className="mb-4 bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3">
                                <svg className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                <p className="text-sm text-red-700 font-medium">{error}</p>
                            </div>
                        )}

                        {/* Success */}
                        {successMessage && (
                            <div className="mb-4 bg-green-50 border border-green-200 rounded-xl p-4 flex items-start gap-3">
                                <svg className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                <p className="text-sm text-green-700 font-medium">{successMessage}</p>
                            </div>
                        )}

                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Account Number</label>
                                <input 
                                    type="text"
                                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none font-mono"
                                    placeholder="Enter account number"
                                    value={accountNumber}
                                    onChange={(e) => setAccountNumber(e.target.value)}
                                    disabled={loading}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Amount</label>
                                <div className="relative">
                                    <span className="absolute left-4 top-3.5 text-gray-500 font-semibold">$</span>
                                    <input 
                                        type="number"
                                        className="w-full pl-8 pr-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
                                        placeholder="0.00"
                                        value={amount}
                                        onChange={(e) => setAmount(e.target.value === '' ? '' : Number(e.target.value))}
                                        disabled={loading}
                                    />
                                </div>
                            </div>
                        </div>
                        <div className="mt-6 flex gap-3">
                            <button 
                                onClick={onClose}
                                className="flex-1 px-4 py-3 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-xl font-semibold transition-colors disabled:opacity-50"
                                disabled={loading}
                            >
                                Cancel
                            </button>
                            <button 
                                onClick={handleDeposit}
                                disabled={loading}
                                className="flex-1 px-4 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 disabled:opacity-60 text-white rounded-xl font-bold transition-all shadow-md hover:shadow-lg flex justify-center items-center gap-2"
                            >
                                {loading ? (
                                    <>
                                        <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                                        Processing...
                                    </>
                                ) : "Deposit Now"}
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* OTP Verification Modal (launched from within Deposit Modal) */}
            <OtpVerificationModal
                isOpen={showOtpModal}
                userEmail={userEmail}
                onClose={() => setShowOtpModal(false)}
                onVerifySuccess={handleVerifySuccess}
            />
        </>
    );
};

export default DepositModal;