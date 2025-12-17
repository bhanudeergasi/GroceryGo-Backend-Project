import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../lib/api';
import { Lock } from 'lucide-react';

export default function AdminLogin() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const res = await api.adminLogin({ username, password });
            localStorage.setItem('admin_token', res.data.token);
            navigate('/admin-dashboard');
        } catch (err) {
            alert('Invalid Credentials! (Try admin/admin123)');
        }
    };

    return (
        <div className="flex items-center justify-center min-h-[80vh] bg-gray-50 px-4">
            <div className="card max-w-sm w-full p-8">
                <div className="text-center mb-6">
                    <div className="bg-green-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3 text-green-700">
                        <Lock size={24} />
                    </div>
                    <h2 className="text-2xl font-bold">Store Login</h2>
                </div>
                
                <form onSubmit={handleLogin} className="space-y-4">
                    <div>
                        <label className="text-sm font-medium text-gray-700">Username</label>
                        <input className="input-field mt-1" value={username} onChange={e => setUsername(e.target.value)} required />
                    </div>
                    <div>
                        <label className="text-sm font-medium text-gray-700">Password</label>
                        <input className="input-field mt-1" type="password" value={password} onChange={e => setPassword(e.target.value)} required />
                    </div>
                    <button type="submit" className="btn-primary w-full py-3">Login to Dashboard</button>
                </form>
            </div>
        </div>
    );
}
