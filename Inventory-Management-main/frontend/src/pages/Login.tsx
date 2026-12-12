import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/auth/AuthProvider';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Package, AlertCircle, Sparkles } from 'lucide-react';
import { toast } from 'sonner';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/dashboard';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      await login({ username, password });
      
      // Determine user role and trigger welcome message toast
      if (username.toLowerCase() === 'admin') {
        toast.success("Hooray, you have entered into the admin thing! 🚀", {
          duration: 5000,
          position: "top-center"
        });
      } else {
        toast.success("Yeah, you have entered into the user thing 🎉", {
          duration: 5000,
          position: "top-center"
        });
      }

      navigate(from, { replace: true });
    } catch (err) {
      setError('Invalid username or password');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#070b13] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#0d1f14] via-[#070b13] to-[#04060b] p-4 font-sans selection:bg-[#7eff33] selection:text-black">
      <Card className="w-full max-w-md border-[#7eff33]/20 bg-[#0d121f]/60 backdrop-blur-xl shadow-[0_0_50px_-12px_rgba(126,255,51,0.15)] transition-all duration-300 hover:border-[#7eff33]/40">
        <CardHeader className="space-y-4 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-tr from-[#3bf813] to-[#8cff40] shadow-[0_0_20px_rgba(126,255,51,0.4)] animate-pulse">
            <Package className="h-7 w-7 text-black" />
          </div>
          <div>
            <CardTitle className="text-3xl font-extrabold tracking-tight text-white flex items-center justify-center gap-2">
              Inventory Manager <Sparkles className="h-5 w-5 text-[#7eff33]" />
            </CardTitle>
            <CardDescription className="mt-2 text-gray-400">
              Sign in to manage your inventory
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="flex items-center gap-2 rounded-lg bg-red-950/40 border border-red-500/30 p-3 text-sm text-red-400">
                <AlertCircle className="h-4 w-4" />
                {error}
              </div>
            )}
            
            <div className="space-y-2">
              <Label htmlFor="username" className="text-gray-300">Username</Label>
              <Input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter username"
                required
                autoComplete="username"
                className="border-gray-800 bg-black/40 text-white placeholder-gray-600 focus:border-[#7eff33] focus:ring-[#7eff33]/20"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-gray-300">Password</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                required
                autoComplete="current-password"
                className="border-gray-800 bg-black/40 text-white placeholder-gray-600 focus:border-[#7eff33] focus:ring-[#7eff33]/20"
              />
            </div>

            <Button 
              type="submit" 
              className="w-full bg-[#7eff33] hover:bg-[#6ee62c] text-black font-semibold shadow-[0_4px_14px_rgba(126,255,51,0.3)] transition-all duration-200" 
              disabled={isLoading}
            >
              {isLoading ? 'Signing in...' : 'Sign in'}
            </Button>
          </form>

          <div className="mt-6 rounded-lg bg-black/30 border border-gray-900 p-4">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Demo Credentials</p>
            <div className="mt-2 space-y-1 text-sm text-gray-400">
              <p><span className="text-[#7eff33]/80">Admin:</span> admin / admin123</p>
              <p><span className="text-[#7eff33]/80">Viewer:</span> viewer / viewer123</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
