import React, { useState, useEffect } from "react";
import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    GoogleAuthProvider,
    signInWithPopup,
    signOut,
    onAuthStateChanged
} from "firebase/auth";
import { auth } from "./firebase";
import { Mail, Lock, LogIn, UserPlus, LogOut } from "lucide-react";

export default function Auth() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [currentUser, setCurrentUser] = useState(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            setCurrentUser(user);
        });
        return () => unsubscribe();
    }, []);

    const handleSignup = async () => {
        try {
            setLoading(true);
            await createUserWithEmailAndPassword(auth, email, password);
            setEmail("");
            setPassword("");
        } catch (err) {
            alert(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleLogin = async () => {
        try {
            setLoading(true);
            await signInWithEmailAndPassword(auth, email, password);
            setEmail("");
            setPassword("");
        } catch (err) {
            alert(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleGoogleLogin = async () => {
        try {
            const provider = new GoogleAuthProvider();
            await signInWithPopup(auth, provider);
        } catch (err) {
            alert(err.message);
        }
    };

    const handleLogout = async () => {
        await signOut(auth);
    };

    return (
        <div className="min-h-screen bg-black text-white flex justify-center items-center px-6">
            <div className="w-full max-w-md space-y-10">

                <div className="text-center space-y-3">
                    <h1 className="text-4xl font-light tracking-wide">
                        Firebase Auth
                    </h1>
                    <div className="h-px bg-white/20"></div>
                </div>

                {!currentUser ? (
                    <div className="space-y-8">

                        <div className="flex items-center border-b border-white/30 focus-within:border-white transition">
                            <Mail size={18} className="mr-4 text-white/50" />
                            <input
                                type="email"
                                placeholder="Email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full bg-transparent py-3 focus:outline-none placeholder-white/40"
                            />
                        </div>

                        <div className="flex items-center border-b border-white/30 focus-within:border-white transition">
                            <Lock size={18} className="mr-4 text-white/50" />
                            <input
                                type="password"
                                placeholder="Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full bg-transparent py-3 focus:outline-none placeholder-white/40"
                            />
                        </div>

                        <div className="space-y-4">

                            <button
                                onClick={handleSignup}
                                disabled={loading}
                                className="w-full flex items-center justify-center gap-2 border border-white py-3 uppercase text-sm tracking-widest hover:bg-white hover:text-black transition"
                            >
                                <UserPlus size={18} />
                                Sign Up
                            </button>

                            <button
                                onClick={handleLogin}
                                disabled={loading}
                                className="w-full flex items-center justify-center gap-2 border border-white py-3 uppercase text-sm tracking-widest hover:bg-white hover:text-black transition"
                            >
                                <LogIn size={18} />
                                Login
                            </button>

                            <button
                                onClick={handleGoogleLogin}
                                className="w-full border border-white py-3 uppercase text-sm tracking-widest hover:bg-white hover:text-black transition"
                            >
                                Login with Google
                            </button>

                        </div>
                    </div>
                ) : (
                    <div className="space-y-6 text-center">
                        <p className="text-white/70">
                            Logged in as <br />
                            <span className="font-medium text-white">
                                {currentUser.email}
                            </span>
                        </p>

                        <button
                            onClick={handleLogout}
                            className="w-full flex items-center justify-center gap-2 border border-white py-3 uppercase text-sm tracking-widest hover:bg-white hover:text-black transition"
                        >
                            <LogOut size={18} />
                            Logout
                        </button>
                    </div>
                )}

            </div>
        </div>
    );
}