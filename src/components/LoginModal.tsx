import { useState } from "react";
import { useAuth } from "../context/AuthContext";

interface Props {
  onClose: () => void;
  openRegister: () => void;
}

function LoginModal({ onClose, openRegister }: Props) {
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    login({
      name: "Aou",
      email: email,
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

      <div className="bg-white p-8 rounded-xl w-[400px] relative">

        <button
          onClick={onClose}
          className="absolute top-3 right-4"
        >
          ✕
        </button>

        <h2 className="text-xl font-bold mb-6 text-center">
          เข้าสู่ระบบ
        </h2>

        <form onSubmit={handleLogin} className="space-y-4">

          <input
            type="email"
            placeholder="Email"
            className="w-full border px-3 py-2 rounded-lg"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full border px-3 py-2 rounded-lg"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button className="w-full bg-black text-white py-2 rounded-lg">
            Login
          </button>

        </form>

        <p className="text-center text-sm mt-4">
          ยังไม่มีบัญชี ?
          <button
            onClick={openRegister}
            className="text-blue-500 ml-1"
          >
            สมัครสมาชิก
          </button>
        </p>

      </div>

    </div>
  );
}

export default LoginModal;