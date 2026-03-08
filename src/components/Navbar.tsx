import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import { GiHamburgerMenu } from "react-icons/gi";
import { FaUser } from "react-icons/fa";
import { FaBasketShopping } from "react-icons/fa6";
import { CiSearch } from "react-icons/ci";

import { useCart } from "../pages/CartContext";
import { useAuth } from "../context/AuthContext";

import LoginModal from "./LoginModal";
import RegisterModal from "./RegisterModal";

function Navbar() {
  const navigate = useNavigate();
  const { cartItems, totalItems, totalPrice } = useCart();
  const { user, logout } = useAuth();

  const [showCart, setShowCart] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);

  // ปิด cart dropdown เมื่อคลิกข้างนอก
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setShowCart(false);
      }
    };

    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <>
      <nav className="px-6 py-4 shadow-sm bg-white sticky top-0 z-50">
        <div className="flex items-center justify-between">
          {/* LEFT */}
          <div className="flex items-center gap-4">
            <GiHamburgerMenu
              size={26}
              className="hover:text-orange-500 cursor-pointer"
            />

            <img
              src="/img/logo1.png"
              alt="Logo"
              className="h-10 object-contain cursor-pointer"
              onClick={() => navigate("/")}
            />
          </div>

          {/* SEARCH */}
          <div className="flex flex-1 max-w-4xl items-center gap-3 mx-6">
            <select className="rounded-lg px-4 py-2">
              <option>ทั้งหมด</option>
            </select>

            <input
              type="text"
              placeholder="ค้นหาสินค้าที่ต้องการที่นี่..."
              className="flex-1 border-b border-orange-500 focus:border-orange-600 outline-none px-4 py-2"
            />

            <button className="bg-orange-400 hover:bg-orange-500 px-6 py-2 rounded-lg transition">
              <CiSearch size={26} />
            </button>
          </div>

          {/* RIGHT */}
          <div className="flex items-center gap-6">
            {/* USER */}
            {user ? (
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 font-semibold">
                  <FaUser size={20} />
                  {user.name}
                </div>

                <button
                  onClick={logout}
                  className="text-xs text-red-500 hover:underline"
                >
                  ออกจากระบบ
                </button>
              </div>
            ) : (
              <div
                onClick={() => setShowLogin(true)}
                className="flex items-center gap-2 hover:text-orange-500 cursor-pointer"
              >
                <FaUser size={22} />
                <span className="text-sm">เข้าสู่ระบบ</span>
              </div>
            )}

            {/* CART */}
            <div className="relative" ref={dropdownRef}>
              <button
                className="relative hover:text-orange-500 cursor-pointer"
                onClick={() => setShowCart((v) => !v)}
              >
                <FaBasketShopping size={26} />

                {totalItems > 0 && (
                  <span className="absolute -top-2 -right-2 bg-orange-400 text-black text-xs font-black rounded-full min-w-5 h-5 flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </button>

              {/* CART DROPDOWN */}
              {showCart && (
                <div className="absolute right-0 top-10 w-80 bg-white rounded-2xl shadow-2xl border border-gray-100 z-50 overflow-hidden">
                  {cartItems.length === 0 ? (
                    <div className="p-8 text-center text-gray-400">
                      <FaBasketShopping
                        size={36}
                        className="mx-auto mb-2 opacity-30"
                      />
                      <p className="text-sm">ไม่มีสินค้าในตะกร้า</p>
                    </div>
                  ) : (
                    <>
                      {/* ITEM LIST */}
                      <div className="max-h-64 overflow-y-auto divide-y">
                        {cartItems.map((item) => (
                          <div
                            key={item.id}
                            className="flex items-center gap-3 px-4 py-3"
                          >
                            <img
                              src={item.image}
                              alt={item.name}
                              className="w-12 h-12 object-contain border rounded-lg p-1"
                            />

                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium truncate">
                                {item.name}
                              </p>

                              {item.color && (
                                <p className="text-xs text-gray-400">
                                  {item.color}
                                </p>
                              )}

                              <p className="text-xs text-gray-500">
                                จำนวน {item.quantity}
                              </p>
                            </div>

                            <span className="text-sm font-bold text-red-500">
                              ฿{(item.price * item.quantity).toLocaleString()}
                            </span>
                          </div>
                        ))}
                      </div>

                      {/* FOOTER */}
                      <div className="bg-gray-50 px-4 py-3 border-t">
                        <div className="flex justify-between text-sm mb-3">
                          <span>{totalItems} ชิ้น</span>

                          <span className="font-bold">
                            ฿{totalPrice.toLocaleString()}
                          </span>
                        </div>

                        <button
                          onClick={() => {
                            setShowCart(false);
                            navigate("/cart");
                          }}
                          className="w-full bg-yellow-400 hover:bg-yellow-300 text-black font-bold py-3 rounded-xl"
                        >
                          ไปที่ตะกร้า
                        </button>
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* LOGIN MODAL */}
      {showLogin && (
        <LoginModal
          onClose={() => setShowLogin(false)}
          openRegister={() => {
            setShowLogin(false);
            setShowRegister(true);
          }}
        />
      )}

      {/* REGISTER MODAL */}
      {showRegister && <RegisterModal onClose={() => setShowRegister(false)} />}
    </>
  );
}

export default Navbar;
