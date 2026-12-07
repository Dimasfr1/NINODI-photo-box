import { useState } from 'react';

export default function Login({ onLoginSuccess }) {
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    const users = JSON.parse(localStorage.getItem('ninodi_users') || '[]');

    if (isRegister) {
      if (users.some((u) => u.username === username)) {
        setError('Username sudah digunakan.');
        return;
      }
      const newUser = { name: name || username, username, password };
      localStorage.setItem('ninodi_users', JSON.stringify([...users, newUser]));
      onLoginSuccess(newUser);
    } else {
      const found = users.find((u) => u.username === username && u.password === password);
      if (found || (username === 'admin' && password === '123456')) {
        onLoginSuccess(found || { name: 'Admin NINODI', username: 'admin' });
      } else {
        setError('Username atau password tidak valid.');
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white p-4">
      <div className="w-full max-w-md bg-gray-800 border border-gray-700 rounded-2xl p-6 shadow-xl">
        <h2 className="text-2xl font-bold text-center text-rose-500">NINODI PHOTO BOX</h2>
        <p className="text-sm text-gray-400 text-center mt-1 mb-6">
          {isRegister ? 'Buat akun baru' : 'Masuk untuk mengakses kamera'}
        </p>

        {error && (
          <div className="bg-red-500/20 text-red-300 text-sm p-3 rounded-lg mb-4">{error}</div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {isRegister && (
            <input
              type="text"
              placeholder="Nama Tampilan"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-gray-900 border border-gray-700"
            />
          )}
          <input
            type="text"
            placeholder="Username"
            required
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full px-3 py-2 rounded-lg bg-gray-900 border border-gray-700"
          />
          <input
            type="password"
            placeholder="Password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-3 py-2 rounded-lg bg-gray-900 border border-gray-700"
          />
          <button
            type="submit"
            className="w-full py-2.5 rounded-lg bg-rose-500 hover:bg-rose-600 font-semibold"
          >
            {isRegister ? 'Daftar' : 'Masuk'}
          </button>
        </form>

        <div className="mt-4 flex justify-between text-sm text-gray-400">
          <button type="button" onClick={() => setIsRegister(!isRegister)} className="hover:underline">
            {isRegister ? 'Sudah punya akun? Masuk' : 'Belum punya akun? Daftar'}
          </button>
          <button
            type="button"
            onClick={() => onLoginSuccess({ name: 'Guest', username: 'guest' })}
            className="text-rose-400 hover:underline"
          >
            Mode Tamu
          </button>
        </div>
      </div>
    </div>
  );
}
