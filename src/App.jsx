import React, { useState } from 'react';
import Sidebar from './components/layout/Sidebar';
import Topbar from './components/layout/Topbar';
import Academic from './pages/Academic/Academic';
import Attendance from './pages/Attendance/Attendance';
import Communication from './pages/Communication/Communication';
import Dashboard from './pages/Dashboard/Dashboard';
import Fees from './pages/Fees/Fees';
import Notifications from './pages/Notifications/Notifications';
import { stats as initialStats } from './data/dashboardData';

function PaymentModal({ isOpen, onClose, amount, onPaymentSuccess }) {
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  // Form states
  const [cardName, setCardName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');

  const [bankName, setBankName] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [ifscCode, setIfscCode] = useState('');
  const [holderName, setHolderName] = useState('');

  const [upiId, setUpiId] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setTimeout(() => {
        onPaymentSuccess(paymentMethod);
        setSuccess(false);
        onClose();
      }, 1500);
    }, 1500);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        {loading ? (
          <div className="loading-state">
            <div className="spinner"></div>
            <h3>Processing Secure Payment</h3>
            <p>Connecting to banking gateway... Please do not close or refresh.</p>
          </div>
        ) : success ? (
          <div className="success-state">
            <div className="success-icon">✓</div>
            <h3>Payment Successful!</h3>
            <p>Receipt RCPT-1185 has been generated and saved.</p>
          </div>
        ) : (
          <>
            <div className="modal-head">
              <h3>Secure Fee Payment</h3>
              <button className="modal-close" onClick={onClose}>&times;</button>
            </div>
            
            <form onSubmit={handleSubmit}>
              <div className="payment-method-tabs">
                <button 
                  type="button" 
                  className={paymentMethod === 'card' ? 'active' : ''} 
                  onClick={() => setPaymentMethod('card')}
                >
                  Credit/Debit Card
                </button>
                <button 
                  type="button" 
                  className={paymentMethod === 'bank' ? 'active' : ''} 
                  onClick={() => setPaymentMethod('bank')}
                >
                  Bank Transfer
                </button>
                <button 
                  type="button" 
                  className={paymentMethod === 'upi' ? 'active' : ''} 
                  onClick={() => setPaymentMethod('upi')}
                >
                  UPI
                </button>
              </div>

              {paymentMethod === 'card' && (
                <>
                  <div className="form-group">
                    <label>Cardholder Name</label>
                    <input 
                      type="text" 
                      placeholder="e.g. Aarav's Father" 
                      required 
                      value={cardName}
                      onChange={(e) => setCardName(e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label>Card Number</label>
                    <input 
                      type="text" 
                      placeholder="XXXX XXXX XXXX XXXX" 
                      maxLength="19"
                      required 
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value.replace(/\W/gi, '').replace(/(.{4})/g, '$1 ').trim())}
                    />
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Expiry Date</label>
                      <input 
                        type="text" 
                        placeholder="MM/YY" 
                        maxLength="5"
                        required 
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                      />
                    </div>
                    <div className="form-group">
                      <label>CVV</label>
                      <input 
                        type="password" 
                        placeholder="***" 
                        maxLength="3"
                        required 
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value)}
                      />
                    </div>
                  </div>
                </>
              )}

              {paymentMethod === 'bank' && (
                <>
                  <div className="form-group">
                    <label>Account Holder Name</label>
                    <input 
                      type="text" 
                      placeholder="Name in Bank Account" 
                      required 
                      value={holderName}
                      onChange={(e) => setHolderName(e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label>Bank Name</label>
                    <input 
                      type="text" 
                      placeholder="e.g. HDFC Bank, ICICI Bank" 
                      required 
                      value={bankName}
                      onChange={(e) => setBankName(e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label>Account Number</label>
                    <input 
                      type="text" 
                      placeholder="Account Number" 
                      required 
                      value={accountNumber}
                      onChange={(e) => setAccountNumber(e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label>IFSC Code</label>
                    <input 
                      type="text" 
                      placeholder="IFSC Code (e.g. SBIN0000123)" 
                      required 
                      value={ifscCode}
                      onChange={(e) => setIfscCode(e.target.value)}
                    />
                  </div>
                </>
              )}

              {paymentMethod === 'upi' && (
                <div className="form-group">
                  <label>UPI ID (VPA)</label>
                  <input 
                    type="text" 
                    placeholder="e.g. aaravparent@okaxis" 
                    required 
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                  />
                </div>
              )}

              <div className="modal-footer">
                <button className="pay-button jumbo" type="submit">
                  Proceed to Pay {amount}
                </button>
                <div className="trust-badge">
                  🔒 SSL Encrypted Secure Transaction
                </div>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

export default function App() {
  const [activePage, setActivePage] = useState('dashboard');
  const [showPaymentModal, setShowPaymentModal] = useState(false);

  // Parent states
  const [dashboardStats, setDashboardStats] = useState(initialStats);

  const [feeStats, setFeeStats] = useState({
    total: 50000,
    paid: 45500,
    due: 4500,
    progress: 91,
  });

  const [dues, setDues] = useState([
    { item: 'Term 1 Remaining Fee', date: '20 Jun, 2026', amount: '₹4,500', status: 'Due' },
    { item: 'Transport Fee', date: '05 Jul, 2026', amount: '₹2,000', status: 'Upcoming' },
  ]);

  const [history, setHistory] = useState([
    { receipt: 'RCPT-1027', date: '05 Apr, 2026', amount: '₹25,000', mode: 'UPI', status: 'Paid' },
    { receipt: 'RCPT-1184', date: '10 May, 2026', amount: '₹20,500', mode: 'Net Banking', status: 'Paid' },
  ]);

  const handlePaymentSuccess = (method) => {
    // 1. Update overall fee summary statistics
    setFeeStats({
      total: 50000,
      paid: 50000,
      due: 0,
      progress: 100,
    });

    // 2. Add entry to payment history table
    const modeString = method === 'card' ? 'Credit Card' : method === 'bank' ? 'Bank Transfer' : 'UPI';
    const newReceipt = {
      receipt: 'RCPT-1185',
      date: '11 Jun, 2026',
      amount: '₹4,500',
      mode: modeString,
      status: 'Paid',
    };
    setHistory((prev) => [newReceipt, ...prev]);

    // 3. Mark the due date item as paid
    setDues((prev) =>
      prev.map((due) =>
        due.item === 'Term 1 Remaining Fee' ? { ...due, status: 'Paid' } : due
      )
    );

    // 4. Update the dashboard wallet stat card
    setDashboardStats((prev) =>
      prev.map((stat) =>
        stat.title === 'Due Amount' ? { ...stat, value: '₹0', caption: 'Fully Paid' } : stat
      )
    );
  };

  const renderPage = () => {
    switch (activePage) {
      case 'dashboard':
        return (
          <Dashboard
            onNavigate={setActivePage}
            feeStats={feeStats}
            onPayClick={() => setShowPaymentModal(true)}
            dashboardStats={dashboardStats}
          />
        );
      case 'attendance':
        return <Attendance />;
      case 'academic':
        return <Academic />;
      case 'notifications':
        return <Notifications />;
      case 'communication':
        return <Communication />;
      case 'fees':
        return (
          <Fees
            feeStats={feeStats}
            dues={dues}
            history={history}
            onPayClick={() => setShowPaymentModal(true)}
          />
        );
      default:
        return (
          <Dashboard
            onNavigate={setActivePage}
            feeStats={feeStats}
            onPayClick={() => setShowPaymentModal(true)}
            dashboardStats={dashboardStats}
          />
        );
    }
  };

  return (
    <>
      <Sidebar activePage={activePage} onNavigate={setActivePage} />
      <main className="page-shell">
        <Topbar />
        {renderPage()}
      </main>

      <PaymentModal
        isOpen={showPaymentModal}
        onClose={() => setShowPaymentModal(false)}
        amount="₹4,500"
        onPaymentSuccess={handlePaymentSuccess}
      />
    </>
  );
}
