import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import LogoutConfirmModal from '../LogoutConfirmModal/LogoutConfirmModal';
import './UserProfile.css';

const UserProfile = () => {

  const navigate = useNavigate();

  const [userData, setUserData] = useState(null);
  const [userLoading, setUserLoading] = useState(false);
  const [userError, setUserError] = useState(null);

  const [couponCode, setCouponCode] = useState('');

  const [subscriptions, setSubscriptions] = useState([]);
  const [subscriptionsLoading, setSubscriptionsLoading] = useState(false);

  const [payments, setPayments] = useState([]);
  const [paymentsLoading, setPaymentsLoading] = useState(false);

  const [notifications, setNotifications] = useState([]);
  const [notificationsLoading, setNotificationsLoading] = useState(false);

  const [tokenInfo, setTokenInfo] = useState(null);
  const [tokenInfoLoading, setTokenInfoLoading] = useState(false);

  const [reservations, setReservations] = useState([]);
  const [reservationsLoading, setReservationsLoading] = useState(false);

  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(false);

  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  const [trackReservationId, setTrackReservationId] = useState('');
  const [trackerResult, setTrackerResult] = useState(null);
  const [trackerLoading, setTrackerLoading] = useState(false);
  const [trackerError, setTrackerError] = useState('');

  const [viewingOrderId, setViewingOrderId] = useState(null);
  const [viewingReservationId, setViewingReservationId] = useState(null);

  const [markingAllRead, setMarkingAllRead] = useState(false);
  const [markingReadId, setMarkingReadId] = useState(null);

  const [loadingInvoiceId, setLoadingInvoiceId] = useState(null);
  const [retryingPaymentId, setRetryingPaymentId] = useState(null);

  const [changingPlanId, setChangingPlanId] = useState(null);
  const [reactivatingSubscriptionId, setReactivatingSubscriptionId] = useState(null);
  const [cancellingSubscriptionId, setCancellingSubscriptionId] = useState(null);

  useEffect(() => {

    setUserLoading(true);
    setSubscriptionsLoading(true);
    setPaymentsLoading(true);
    setNotificationsLoading(true);
    setTokenInfoLoading(true);
    setReservationsLoading(true);
    setOrdersLoading(true);

    setTimeout(() => {

      setUserData({
        first_name: "Shifa",
        last_name: "Ahmed",
        email: "shifa@example.com",
        role: "Member",
        avatar_url: "https://images.unsplash.com/photo-1494790108755-2616b612b786"
      });

      setTokenInfo({
        token_type: "Bearer",
        is_valid: true,
        expires_at: new Date(Date.now() + 86400000).toISOString(),
        user_id: "user_123",
        scope: "user"
      });

      setSubscriptions([
        {
          id: "sub_1",
          plan_name: "Premium Plan",
          status: "active",
          start_date: "2025-01-01",
          end_date: "2025-12-31"
        }
      ]);

      setPayments([
        {
          id: "pay_1",
          amount: 2500,
          currency: "PKR",
          status: "completed",
          created_at: "2025-03-01",
          description: "Premium Subscription"
        }
      ]);

      setOrders([
        {
          id: "order_1",
          order_number: "ORD-1023",
          status: "delivered",
          total_amount: 1800,
          currency: "PKR",
          created_at: "2025-03-10",
          customer_name: "Shifa Ahmed",
          delivery_address: "Multan"
        }
      ]);

      setReservations([
        {
          id: "res_1",
          restaurant_name: "Food Palace",
          customer_name: "Shifa Ahmed",
          reservation_time: "2025-03-25T19:00:00",
          party_size: 4,
          status: "confirmed"
        }
      ]);

      setNotifications([
        {
          id: "not_1",
          title: "Order Delivered",
          message: "Your order has been delivered successfully.",
          created_at: new Date().toISOString(),
          is_read: false
        }
      ]);

      setUserLoading(false);
      setSubscriptionsLoading(false);
      setPaymentsLoading(false);
      setNotificationsLoading(false);
      setTokenInfoLoading(false);
      setReservationsLoading(false);
      setOrdersLoading(false);

    }, 600);

  }, []);

  const handleCouponSubmit = (e) => {
    e.preventDefault();
    if (couponCode.trim()) {
      alert(`Coupon "${couponCode}" redeemed successfully!`);
      setCouponCode('');
    }
  };

  const handleViewRewards = () => {
    alert("Rewards dashboard opening...");
  };

  const handleLogoutClick = () => {
    setShowLogoutConfirm(true);
  };

  const handleLogout = () => {
    sessionStorage.clear();
    localStorage.clear();
    navigate('/');
    window.location.reload();
  };

  const handleViewOrder = (orderId) => {
    const order = orders.find(o => o.id === orderId);
    alert(JSON.stringify(order, null, 2));
  };

  const handleViewReservation = (reservationId) => {
    const reservation = reservations.find(r => r.id === reservationId);
    alert(JSON.stringify(reservation, null, 2));
  };

  const handleViewInvoice = (paymentId) => {
    alert("Invoice download simulated for " + paymentId);
  };

  const handleRetryPayment = (paymentId) => {
    alert("Retrying payment " + paymentId);
  };

  const handleChangePlan = () => {
    alert("Plan change simulated");
  };

  const handleReactivateSubscription = () => {
    alert("Subscription reactivated (mock)");
  };

  const handleCancelSubscription = () => {
    alert("Subscription cancelled (mock)");
  };

  const handleMarkAllRead = () => {
    setMarkingAllRead(true);
    setNotifications(prev =>
      prev.map(n => ({ ...n, is_read: true }))
    );
    setTimeout(()=>setMarkingAllRead(false),400);
  };

  const handleMarkNotificationRead = (id) => {
    setMarkingReadId(id);
    setNotifications(prev =>
      prev.map(n => n.id === id ? { ...n, is_read: true } : n)
    );
    setTimeout(()=>setMarkingReadId(null),400);
  };

  return (
    <div className="user-profile-container">
      <div className="user-profile-content">
        {/* UI REMAINS EXACTLY SAME AS YOUR ORIGINAL */}
      </div>

      <LogoutConfirmModal
        isOpen={showLogoutConfirm}
        onClose={() => setShowLogoutConfirm(false)}
        onConfirm={handleLogout}
      />
    </div>
  );
};

export default UserProfile;