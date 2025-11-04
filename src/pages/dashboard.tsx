import React, { useEffect } from 'react';
import { Card } from '../components/ui';
import { Button } from '../components/ui';
import { auth } from '../lib/auth';
import { useRouter } from 'next/router';

export default function Dashboard() {
  const router = useRouter();
  useEffect(()=> {
    const u = auth.getUser();
    const k = auth.getConfigKey();
    if (!u) router.replace('/');
    if (!k || k.length < 100) router.replace('/config');
  }, [router]);

  function signOut() { auth.signOut(); router.replace('/'); }

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <Card className="max-w-3xl w-full animate-fadeIn tilt-3d">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <Button onClick={signOut}>Sign Out</Button>
        </div>
        <p className="text-muted mt-3">Protected content.</p>
      </Card>
    </div>
  );
}
