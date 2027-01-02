import React, { useState } from 'react';
import {
  Phone,
  MessageSquare,
  Mail,
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  Send,
  CheckCircle,
} from 'lucide-react';

const FAQS = [
  {
    q: 'How can I track my order?',
    a: 'Go to My Account → Your Orders or click "Track Order" in the top bar. You can see live 4-step tracking (Order Placed, Packed & Confirmed, Shipped, Delivered) updated directly by the seller.',
  },
  {
    q: 'What is the return / refund policy?',
    a: 'CartNova offers hassle-free 7-day returns on eligible items. Once the seller approves your return pickup, refunds are processed within 3–5 business days.',
  },
  {
    q: 'How to change my delivery address?',
    a: 'Open My Account → Your Addresses to add, edit, or delete saved addresses, or use "Use Current Location" directly on the Checkout page.',
  },
  {
    q: 'What payment methods are accepted?',
    a: 'We accept UPI (GPay, PhonePe, Paytm), Credit & Debit Cards, Net Banking, and Cash on Delivery (COD). Use code CNNEW10 for 10% OFF.',
  },
];

export default function Support({ setView }) {
  const [openIdx, setOpenIdx] = useState(0);
  const [chatOpen, setChatOpen] = useState(false);
  const [msg, setMsg] = useState('');
  const [sent, setSent] = useState(false);

  const handleSend = (e) => {
    e.preventDefault();
    if (!msg.trim()) return;
    setSent(true);
    setMsg('');
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <main className="account-page support-page">
      <button type="button" className="back" onClick={() => setView('home')}>
        <ChevronLeft size={16} /> Back to Home
      </button>

      <div className="support-hero">
        <p className="eyebrow">CARTNOVA HELP CENTER</p>
        <h1>How can we help you?</h1>
        <p>Get instant support for your orders, payments, returns, and delivery.</p>
      </div>

      <div className="support-channels">
        <a className="support-card" href="tel:+919876543210">
          <div className="support-icon green">
            <Phone size={22} />
          </div>
          <h3>Call Us</h3>
          <p>+91 98765 43210 (9 AM – 9 PM)</p>
        </a>

        <button
          type="button"
          className="support-card"
          onClick={() => setChatOpen((c) => !c)}
        >
          <div className="support-icon teal">
            <MessageSquare size={22} />
          </div>
          <h3>Chat Now</h3>
          <p>Quick response from support team</p>
        </button>

        <a className="support-card" href="mailto:support@cartnova.in">
          <div className="support-icon coral">
            <Mail size={22} />
          </div>
          <h3>Email Us</h3>
          <p>support@cartnova.in</p>
        </a>
      </div>

      {chatOpen && (
        <form className="support-chat-box" onSubmit={handleSend}>
          <h3>Send a message to CartNova Support</h3>
          <div className="support-chat-row">
            <input
              placeholder="Describe your order ID or question..."
              value={msg}
              onChange={(e) => setMsg(e.target.value)}
            />
            <button type="submit" className="cn-primary-btn">
              <Send size={14} /> Send
            </button>
          </div>
          {sent && (
            <p className="cn-loc-note" style={{ marginTop: 10, marginBottom: 0 }}>
              <CheckCircle size={14} /> Message received! Our support team will reply shortly.
            </p>
          )}
        </form>
      )}

      <section className="support-faq-panel">
        <h2>Frequently Asked Questions</h2>
        <div className="faq-list">
          {FAQS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div className={`faq-item ${isOpen ? 'open' : ''}`} key={item.q}>
                <button
                  type="button"
                  className="faq-q"
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                >
                  <span>{item.q}</span>
                  {isOpen ? <ChevronUp size={17} /> : <ChevronDown size={17} />}
                </button>
                {isOpen && <p className="faq-a">{item.a}</p>}
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
