import React, { useEffect, useState } from 'react';
import { Card } from '../components/ui';
import { Button } from '../components/ui';
import { auth } from '../lib/auth';
import { useRouter } from 'next/router';

export default function ConfigPage() {
  const [key, setKey] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  useEffect(() => { const u = auth.getUser(); if (!u) router.replace('/'); }, [router]);

  function save(e:any) {
    e.preventDefault();
    if (key.length < 100 || key.length > 1000) { setError('Key length must be 100-1000'); return; }
    auth.setConfigKey(key); router.push('/dashboard');
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <Card className="max-w-2xl w-full animate-fadeIn tilt-3d">
        <h2 className="text-xl font-semibold mb-3">Configuration</h2>
        <form onSubmit={save}>
          <textarea value={key} onChange={e=>setKey(e.target.value)} rows={6} className="w-full p-3 rounded border bg-transparent" />
          <div className="mt-3 flex gap-2">
            <Button type="submit">Save & Continue</Button>
            <button type="button" onClick={()=>{auth.clearConfigKey(); setKey('');}} className="px-4 py-2 rounded border">Clear</button>
          </div>
          {error && <div className="text-red-400 mt-2">{error}</div>}
        </form>
      </Card>
    </div>
  );
}
