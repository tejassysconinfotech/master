'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import CustomButton from "@/components/button/button";

export default function DashboardPage() {
  const router = useRouter();

  useEffect(() => {
    const isLoggedIn = localStorage.getItem('loggedIn');
    if (isLoggedIn !== 'true') {
      router.push('/login');
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('loggedIn');
    router.push('/login');
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Welcome to the Dashboard</h1>

      <div style={styles.buttonGroup}>
        <CustomButton
          text="Go to Vessel"
          onClick={() => router.push('/vessel')}
        />
        <CustomButton
          text="Go to Voyage"
          onClick={() => router.push('/voyage')}
        />
        <CustomButton
          text="Go to Port"
          onClick={() => router.push('/port')}
        />
        <CustomButton
          text="Logout"
          onClick={handleLogout}
         
        />
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: 20,
    minHeight: '100vh',
    backgroundColor: '#f4f4f4',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 20,
  },
  heading: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 30,
  },
  buttonGroup: {
    width: '100%',
    maxWidth: 400,
    display: 'flex',
    flexDirection: 'column',
    gap: 15,
  },
};
