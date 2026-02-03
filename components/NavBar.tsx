import Link from 'next/link';
import { Terminal } from 'lucide-react';

export default function NavBar() {
    return (
        <nav className="container mx-auto px-6 py-6 flex items-center justify-between">
            <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                    <span className="font-bold text-lg text-white">A</span>
                </div>
                <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
                    Antigravity
                </span>
            </div>
            <div className="flex items-center gap-4">
                <Link href="/login" className="text-sm text-gray-400 hover:text-white transition-colors">
                    Login
                </Link>
                <Link
                    href="/dashboard"
                    className="px-4 py-2 bg-white text-black text-sm font-semibold rounded-full hover:bg-gray-200 transition-colors"
                >
                    Launch Console
                </Link>
            </div>
        </nav>
    );
}
