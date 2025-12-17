import { Router } from 'express';
import jwt from 'jsonwebtoken';
import { SECRET_KEY } from '../middleware/auth';

const router = Router();

// 1. Send OTP (Mock)
router.post('/send-otp', (req, res) => {
    const { phone } = req.body;
    if (!phone) return res.status(400).json({ message: "Phone required" });
    
    // In a real app, you would call an SMS API here.
    // For MVP, we just accept any phone number and log the OTP.
    console.log(`[MOCK OTP] Sent 1234 to ${phone}`);
    
    res.json({ message: "OTP sent successfully", mockOtp: "1234" });
});

// 2. Verify OTP & Login
router.post('/verify-otp', (req, res) => {
    const { phone, otp } = req.body;

    // Hardcoded OTP for testing purposes
    if (otp === "1234") {
        // Generate Token containing the phone number and role
        const token = jwt.sign({ phone, role: 'customer' }, SECRET_KEY, { expiresIn: '7d' });
        res.json({ token, phone });
    } else {
        res.status(400).json({ message: "Invalid OTP" });
    }
});

export default router;
