import { useState } from "react";

interface Props {
  onClose: () => void;
}

function RegisterModal({ onClose }: Props) {

  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const handleRegister = (e:React.FormEvent)=>{
    e.preventDefault();
    alert("สมัครสมาชิกสำเร็จ");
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
          สมัครสมาชิก
        </h2>

        <form onSubmit={handleRegister} className="space-y-4">

          <input
            type="text"
            placeholder="Name"
            className="w-full border px-3 py-2 rounded-lg"
            value={name}
            onChange={(e)=>setName(e.target.value)}
          />

          <input
            type="email"
            placeholder="Email"
            className="w-full border px-3 py-2 rounded-lg"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full border px-3 py-2 rounded-lg"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
          />

          <button className="w-full bg-black text-white py-2 rounded-lg">
            Register
          </button>

        </form>

      </div>

    </div>
  );
}

export default RegisterModal;