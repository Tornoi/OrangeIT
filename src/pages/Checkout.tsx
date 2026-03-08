import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { CheckCircle } from "lucide-react";
import { useCart } from "./CartContext";

const CheckoutPage = () => {
  const { cartItems, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    province: "",
    zip: "",
    payment: "credit",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (!form.name || !form.phone || !form.address) {
      alert("กรุณากรอกข้อมูลให้ครบถ้วน");
      return;
    }
    clearCart();
    setOrderPlaced(true);
  };

  if (orderPlaced) {
    return (
      <div className="order-success">
        <CheckCircle size={64} color="#4CAF50" />
        <h2>สั่งซื้อสำเร็จ!</h2>
        <p>ขอบคุณสำหรับการสั่งซื้อ เราจะจัดส่งสินค้าให้เร็วๆ นี้</p>
        <button className="back-home-btn" onClick={() => navigate("/")}>
          กลับหน้าแรก
        </button>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <div className="checkout-inner">
        {/* Left: Form */}
        <div className="checkout-left">
          <h2 className="checkout-title">ข้อมูลการจัดส่ง</h2>

          <div className="form-group">
            <label>ชื่อ-นามสกุล</label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="กรอกชื่อ-นามสกุล"
            />
          </div>
          <div className="form-group">
            <label>เบอร์โทรศัพท์</label>
            <input
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="0XX-XXX-XXXX"
            />
          </div>
          <div className="form-group">
            <label>ที่อยู่</label>
            <textarea
              name="address"
              value={form.address}
              onChange={handleChange}
              placeholder="บ้านเลขที่ ถนน แขวง/ตำบล"
              rows={3}
            />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>จังหวัด</label>
              <input
                name="province"
                value={form.province}
                onChange={handleChange}
                placeholder="จังหวัด"
              />
            </div>
            <div className="form-group">
              <label>รหัสไปรษณีย์</label>
              <input
                name="zip"
                value={form.zip}
                onChange={handleChange}
                placeholder="XXXXX"
              />
            </div>
          </div>

          <h2 className="checkout-title" style={{ marginTop: "2rem" }}>
            วิธีชำระเงิน
          </h2>
          <div className="payment-options">
            {[
              { value: "credit", label: "บัตรเครดิต / เดบิต" },
              { value: "qr", label: "QR พร้อมเพย์" },
              { value: "transfer", label: "โอนเงินผ่านธนาคาร" },
              { value: "cod", label: "เก็บเงินปลายทาง" },
            ].map((opt) => (
              <label key={opt.value} className="payment-opt">
                <input
                  type="radio"
                  name="payment"
                  value={opt.value}
                  checked={form.payment === opt.value}
                  onChange={handleChange}
                />
                {opt.label}
              </label>
            ))}
          </div>
        </div>

        {/* Right: Order Summary */}
        <div className="checkout-right">
          <h3 className="summary-title">สรุปคำสั่งซื้อ</h3>

          <div className="checkout-items">
            {cartItems.map((item) => (
              <div key={item.id} className="checkout-item">
                <img src={item.image} alt={item.name} />
                <div>
                  <p>{item.name}</p>
                  {item.color && <p className="small-text">{item.color}</p>}
                  <p className="small-text">x{item.quantity}</p>
                </div>
                <span>฿{(item.price * item.quantity).toLocaleString()}</span>
              </div>
            ))}
          </div>

          <div className="checkout-price-summary">
            <div className="price-line">
              <span>ยอดรวม</span>
              <span>฿{totalPrice.toLocaleString()}</span>
            </div>
            <div className="price-line">
              <span>ค่าจัดส่ง</span>
              <span className="free-ship">ฟรี</span>
            </div>
            <div className="price-line total">
              <span>ยอดรวมสุทธิ</span>
              <span>฿{totalPrice.toLocaleString()}</span>
            </div>
          </div>

          <button className="place-order-btn" onClick={handleSubmit}>
            ยืนยันการสั่งซื้อ
          </button>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;