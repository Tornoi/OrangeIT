import { useNavigate } from "react-router-dom";
import { Trash2, ChevronLeft, Plus, Minus } from "lucide-react";
import { useCart } from "./CartContext";

const CartPage = () => {
  const { cartItems, removeFromCart, updateQuantity, totalItems, totalPrice } = useCart();
  const navigate = useNavigate();

  return (
    <div className="cart-page">
      <div className="cart-page-inner">
        {/* Left: Cart Items */}
        <div className="cart-left">
          <h2 className="cart-title">ตะกร้าสินค้า ({totalItems})</h2>

          {cartItems.length === 0 ? (
            <div className="cart-empty-page">
              <p>ไม่มีสินค้าในตะกร้า</p>
              <button className="back-shop-btn" onClick={() => navigate("/")}>
                กลับไปช้อปปิ้ง
              </button>
            </div>
          ) : (
            <>
              {cartItems.map((item) => (
                <div key={item.id} className="cart-row">
                  <img src={item.image} alt={item.name} className="cart-row-img" />
                  <div className="cart-row-details">
                    <p className="cart-row-name">{item.name}</p>
                    {item.color && (
                      <p className="cart-row-color">{item.color}</p>
                    )}
                    <p className="cart-row-promo">โปรโมชั่นผ่อน 0% ที่ร่วมรายการ</p>
                  </div>
                  <span className="cart-row-price">฿{item.price.toLocaleString()}</span>

                  {/* Quantity controls */}
                  <div className="qty-control">
                    <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                      <Minus size={14} />
                    </button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                      <Plus size={14} />
                    </button>
                  </div>

                  {/* Delete */}
                  <button
                    className="delete-btn"
                    onClick={() => removeFromCart(item.id)}
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}

              <button className="back-link" onClick={() => navigate("/")}>
                <ChevronLeft size={16} /> ดูสินค้าอื่นๆ
              </button>
            </>
          )}
        </div>

        {/* Right: Summary */}
        {cartItems.length > 0 && (
          <div className="cart-right">
            {/* 7CLUB Card */}
            <div className="club-card">
              <h3>เชื่อมต่อสมาชิก 7CLUB PLUS</h3>
              <p>
                เข้าร่วมตอนนี้ 🎁 🎀 เพื่อสิทธิประโยชน์ระดับพรีเมียม
                และรับรีวอร์ดสำหรับสมาชิกใหม่ทันที — สมัครเลย!
              </p>
              <button className="club-btn">เชื่อมต่อบัญชี 7CLUB+</button>
            </div>

            {/* Coupon */}
            <div className="coupon-row">
              <input type="text" placeholder="กรอกคูปองส่วนลด" className="coupon-input" />
              <button className="coupon-apply-btn">ใช้งาน</button>
            </div>

            {/* Price Summary */}
            <div className="price-summary">
              <div className="price-line">
                <span>ยอดรวม</span>
                <span>฿{totalPrice.toLocaleString()}</span>
              </div>
              <div className="price-line">
                <span>ส่วนลด</span>
                <span>- ฿0</span>
              </div>
              <div className="price-line total">
                <span>ยอดรวมสุทธิ</span>
                <span>฿{totalPrice.toLocaleString()}</span>
              </div>
            </div>

            <button
              className="checkout-btn"
              onClick={() => navigate("/checkout")}
            >
              ดำเนินการสั่งซื้อ
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartPage;