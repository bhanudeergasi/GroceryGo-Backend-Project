import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../lib/api';
import { Phone, ArrowRight, Lock } from 'lucide-react';

export default function CustomerLogin() {
    const [step, setStep] = useState<'PHONE' | 'OTP'>('PHONE');
    const [phone, setPhone] = useState('');
    const [otp, setOtp] = useState('');
    const navigate = useNavigate();

    const handleSendOtp = async (e: React.FormEvent) => {
        e.preventDefault();
        if (phone.length < 10) return alert("Enter valid phone number");
        try {
            await api.sendOtp(phone);
            setStep('OTP');
        } catch (err) {
            alert("Failed to send OTP");
        }
    };

    const handleVerify = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const res = await api.verifyOtp(phone, otp);
            
            // CHANGED: Use sessionStorage so it clears when browser closes
            sessionStorage.setItem('customer_token', res.data.token);
            sessionStorage.setItem('customer_phone', res.data.phone);
            
            navigate('/my-orders');
        } catch (err) {
            alert("Invalid OTP (Hint: use 1234)");
        }
    };

    return (
        <div className="flex flex-col items-center justify-center h-[70vh] px-4">
            <div className="card w-full max-w-sm p-6">
                <h2 className="text-2xl font-bold text-center mb-6">
                    {step === 'PHONE' ? 'Login / Sign Up' : 'Verify Mobile'}
                </h2>

                {step === 'PHONE' ? (
                    <form onSubmit={handleSendOtp} className="space-y-4">
                        <div>
                            <label className="text-xs font-bold text-gray-500">Phone Number</label>
                            <div className="flex items-center border rounded-lg px-3 py-2 mt-1 focus-within:ring-2 ring-green-500">
                                <Phone size={18} className="text-gray-400 mr-2" />
                                <span className="text-gray-500 mr-2">+91</span>
                                <input 
                                    className="outline-none flex-1" 
                                    placeholder="9876543210"
                                    type="tel"
                                    value={phone}
                                    onChange={e => setPhone(e.target.value)}
                                    autoFocus
                                />
                            </div>
                        </div>
                        <button className="btn-primary w-full py-3">
                            Continue <ArrowRight size={18} />
                        </button>
                    </form>
                ) : (
                    <form onSubmit={handleVerify} className="space-y-4">
                        <p className="text-sm text-center text-gray-500">OTP sent to +91 {phone}</p>
                        <div className="flex justify-center">
                            <input 
                                className="border-2 border-green-500 rounded-lg text-center text-2xl tracking-[0.5em] w-40 py-2"
                                placeholder="0000"
                                maxLength={4}
                                value={otp}
                                onChange={e => setOtp(e.target.value)}
                                autoFocus
                            />
                        </div>
                        <p className="text-xs text-center text-gray-400">Use 1234 as OTP</p>
                        <button className="btn-primary w-full py-3">
                            Verify & Login <Lock size={18} />
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
}
