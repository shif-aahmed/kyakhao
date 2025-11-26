import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCurrentUser, changePassword, logout, getTokenInfo } from '../../services/authService';
import { listReservations, getReservationDetails, listUserOrders, getOrderDetails } from '../../api';
import './UserProfile.css';

// Determine API base URL
const API_BASE_URL =
  (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_API_BASE_URL) ||
  (typeof process !== 'undefined' && process.env && process.env.REACT_APP_API_BASE_URL) ||
  (typeof window !== 'undefined' && window.__ENV__ && window.__ENV__.API_BASE_URL) ||
  'http://localhost:5000';

const UserProfile = () => {
  const navigate = useNavigate();
  const [userData, setUserData] = useState(null);
  const [userLoading, setUserLoading] = useState(false);
  const [userError, setUserError] = useState(null);
  const [couponCode, setCouponCode] = useState('');
  const [subscriptions, setSubscriptions] = useState([]);
  const [subscriptionsLoading, setSubscriptionsLoading] = useState(false);
  const [subscriptionsError, setSubscriptionsError] = useState(null);
  const [changingPlanId, setChangingPlanId] = useState(null);
  const [reactivatingSubscriptionId, setReactivatingSubscriptionId] = useState(null);
  const [cancellingSubscriptionId, setCancellingSubscriptionId] = useState(null);
  const [payments, setPayments] = useState([]);
  const [paymentsLoading, setPaymentsLoading] = useState(false);
  const [paymentsError, setPaymentsError] = useState(null);
  const [loadingInvoiceId, setLoadingInvoiceId] = useState(null);
  const [retryingPaymentId, setRetryingPaymentId] = useState(null);
  const [notifications, setNotifications] = useState([]);
  const [notificationsLoading, setNotificationsLoading] = useState(false);
  const [notificationsError, setNotificationsError] = useState(null);
  const [markingAllRead, setMarkingAllRead] = useState(false);
  const [markingReadId, setMarkingReadId] = useState(null);
  const [showChangePassword, setShowChangePassword] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [passwordSuccess, setPasswordSuccess] = useState('');
  const [changingPassword, setChangingPassword] = useState(false);
  const [tokenInfo, setTokenInfo] = useState(null);
  const [tokenInfoLoading, setTokenInfoLoading] = useState(false);
  const [tokenInfoError, setTokenInfoError] = useState(null);
  const [reservations, setReservations] = useState([]);
  const [reservationsLoading, setReservationsLoading] = useState(false);
  const [reservationsError, setReservationsError] = useState(null);
  const [viewingReservationId, setViewingReservationId] = useState(null);
  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(false);
  const [ordersError, setOrdersError] = useState(null);
  const [viewingOrderId, setViewingOrderId] = useState(null);

  // Fetch current user info
  useEffect(() => {
    const fetchUserInfo = async () => {
      const isSignedIn = sessionStorage.getItem('isSignedIn') === '1';
      
      if (!isSignedIn) {
        return;
      }

      try {
        setUserLoading(true);
        setUserError(null);
        
        const result = await getCurrentUser();
        
        if (result.success && result.data) {
          setUserData(result.data);
        } else {
          setUserError(result.message || 'Failed to load user info');
        }
      } catch (err) {
        console.error('Error fetching user info:', err);
        setUserError(err.message || 'Failed to load user info');
      } finally {
        setUserLoading(false);
      }
    };

    fetchUserInfo();
  }, []);

  // Fetch token info
  useEffect(() => {
    const fetchTokenInfo = async () => {
      const isSignedIn = sessionStorage.getItem('isSignedIn') === '1';
      
      if (!isSignedIn) {
        return;
      }

      try {
        setTokenInfoLoading(true);
        setTokenInfoError(null);
        
        const result = await getTokenInfo();
        
        if (result.success && result.data) {
          setTokenInfo(result.data);
        } else {
          setTokenInfoError(result.message || 'Failed to load token info');
        }
      } catch (err) {
        console.error('Error fetching token info:', err);
        setTokenInfoError(err.message || 'Failed to load token info');
      } finally {
        setTokenInfoLoading(false);
      }
    };

    fetchTokenInfo();
  }, []);

  // Fetch all user subscriptions
  useEffect(() => {
    const fetchAllSubscriptions = async () => {
      const isSignedIn = sessionStorage.getItem('isSignedIn') === '1';
      
      if (!isSignedIn) {
        return;
      }

      try {
        setSubscriptionsLoading(true);
        setSubscriptionsError(null);
        
        const response = await fetch(`${API_BASE_URL}/api/v1/subscriptions/all?skip=0&limit=100`);
        
        if (!response.ok) {
          throw new Error(`Failed to fetch subscriptions: ${response.statusText}`);
        }
        
        const data = await response.json();
        
        // Handle different response formats
        let subscriptionsData = [];
        
        if (typeof data === 'string') {
          try {
            subscriptionsData = JSON.parse(data);
          } catch (e) {
            subscriptionsData = [];
          }
        } else if (Array.isArray(data)) {
          subscriptionsData = data;
        } else if (data && Array.isArray(data.items)) {
          subscriptionsData = data.items;
        } else if (data && Array.isArray(data.subscriptions)) {
          subscriptionsData = data.subscriptions;
        } else if (data && data.data && Array.isArray(data.data)) {
          subscriptionsData = data.data;
        } else {
          subscriptionsData = [];
        }
        
        setSubscriptions(subscriptionsData);
      } catch (err) {
        console.error('Error fetching all subscriptions:', err);
        setSubscriptionsError(err.message || 'Failed to load subscriptions');
        setSubscriptions([]);
      } finally {
        setSubscriptionsLoading(false);
      }
    };

    fetchAllSubscriptions();
  }, []);

  // Fetch payment history
  useEffect(() => {
    const fetchPaymentHistory = async () => {
      const isSignedIn = sessionStorage.getItem('isSignedIn') === '1';
      
      if (!isSignedIn) {
        return;
      }

      try {
        setPaymentsLoading(true);
        setPaymentsError(null);
        
        const response = await fetch(`${API_BASE_URL}/api/v1/subscriptions/payments?skip=0&limit=100`);
        
        if (!response.ok) {
          throw new Error(`Failed to fetch payment history: ${response.statusText}`);
        }
        
        const data = await response.json();
        
        // Handle different response formats
        let paymentsData = [];
        
        if (typeof data === 'string') {
          try {
            paymentsData = JSON.parse(data);
          } catch (e) {
            paymentsData = [];
          }
        } else if (Array.isArray(data)) {
          paymentsData = data;
        } else if (data && Array.isArray(data.items)) {
          paymentsData = data.items;
        } else if (data && Array.isArray(data.payments)) {
          paymentsData = data.payments;
        } else if (data && data.data && Array.isArray(data.data)) {
          paymentsData = data.data;
        } else {
          paymentsData = [];
        }
        
        setPayments(paymentsData);
      } catch (err) {
        console.error('Error fetching payment history:', err);
        setPaymentsError(err.message || 'Failed to load payment history');
        setPayments([]);
      } finally {
        setPaymentsLoading(false);
      }
    };

    fetchPaymentHistory();
  }, []);

  // Fetch notifications
  useEffect(() => {
    const fetchNotifications = async () => {
      const isSignedIn = sessionStorage.getItem('isSignedIn') === '1';
      
      if (!isSignedIn) {
        return;
      }

      try {
        setNotificationsLoading(true);
        setNotificationsError(null);
        
        const params = new URLSearchParams();
        params.append('limit', '20');
        params.append('offset', '0');
        
        const response = await fetch(`${API_BASE_URL}/api/v1/notifications/?${params.toString()}`);
        
        if (!response.ok) {
          throw new Error(`Failed to fetch notifications: ${response.statusText}`);
        }
        
        const data = await response.json();
        
        // Handle different response formats
        let notificationsData = [];
        
        if (typeof data === 'string') {
          try {
            notificationsData = JSON.parse(data);
          } catch (e) {
            notificationsData = [];
          }
        } else if (Array.isArray(data)) {
          notificationsData = data;
        } else if (data && Array.isArray(data.items)) {
          notificationsData = data.items;
        } else if (data && Array.isArray(data.notifications)) {
          notificationsData = data.notifications;
        } else if (data && data.data && Array.isArray(data.data)) {
          notificationsData = data.data;
        } else {
          notificationsData = [];
        }
        
        setNotifications(notificationsData);
      } catch (err) {
        console.error('Error fetching notifications:', err);
        setNotificationsError(err.message || 'Failed to load notifications');
        setNotifications([]);
      } finally {
        setNotificationsLoading(false);
      }
    };

    fetchNotifications();
  }, []);

  // Fetch reservations
  useEffect(() => {
    const fetchReservations = async () => {
      const isSignedIn = sessionStorage.getItem('isSignedIn') === '1';
      
      if (!isSignedIn) {
        return;
      }

      try {
        setReservationsLoading(true);
        setReservationsError(null);
        
        const data = await listReservations({ limit: 100, offset: 0 });
        
        // Handle different response formats
        let reservationsData = [];
        
        if (typeof data === 'string') {
          try {
            reservationsData = JSON.parse(data);
          } catch (e) {
            reservationsData = [];
          }
        } else if (Array.isArray(data)) {
          reservationsData = data;
        } else if (data && Array.isArray(data.items)) {
          reservationsData = data.items;
        } else if (data && Array.isArray(data.reservations)) {
          reservationsData = data.reservations;
        } else if (data && data.data && Array.isArray(data.data)) {
          reservationsData = data.data;
        } else {
          reservationsData = [];
        }
        
        setReservations(reservationsData);
      } catch (err) {
        console.error('Error fetching reservations:', err);
        setReservationsError(err.message || 'Failed to load reservations');
        setReservations([]);
      } finally {
        setReservationsLoading(false);
      }
    };

    fetchReservations();
  }, []);

  // Fetch orders
  useEffect(() => {
    const fetchOrders = async () => {
      const isSignedIn = sessionStorage.getItem('isSignedIn') === '1';
      
      if (!isSignedIn) {
        return;
      }

      try {
        setOrdersLoading(true);
        setOrdersError(null);
        
        const data = await listUserOrders(100, 0);
        
        // Handle different response formats
        let ordersData = [];
        
        if (typeof data === 'string') {
          try {
            ordersData = JSON.parse(data);
          } catch (e) {
            ordersData = [];
          }
        } else if (Array.isArray(data)) {
          ordersData = data;
        } else if (data && Array.isArray(data.items)) {
          ordersData = data.items;
        } else if (data && Array.isArray(data.orders)) {
          ordersData = data.orders;
        } else if (data && data.data && Array.isArray(data.data)) {
          ordersData = data.data;
        } else {
          ordersData = [];
        }
        
        setOrders(ordersData);
      } catch (err) {
        console.error('Error fetching orders:', err);
        setOrdersError(err.message || 'Failed to load orders');
        setOrders([]);
      } finally {
        setOrdersLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const handleViewReservation = async (reservationId) => {
    if (!reservationId) return;
    
    try {
      setViewingReservationId(reservationId);
      const data = await getReservationDetails(reservationId);
      
      // Handle different response formats
      let reservationData = null;
      
      if (typeof data === 'string') {
        try {
          reservationData = JSON.parse(data);
        } catch (e) {
          reservationData = null;
        }
      } else if (data && data.data) {
        reservationData = data.data;
      } else if (data && data.reservation) {
        reservationData = data.reservation;
      } else {
        reservationData = data;
      }
      
      // Display reservation details
      alert(`Reservation Details:\n\n${JSON.stringify(reservationData, null, 2)}`);
    } catch (err) {
      console.error('Error fetching reservation details:', err);
      alert(`Failed to load reservation details: ${err.message}`);
    } finally {
      setViewingReservationId(null);
    }
  };

  const handleViewOrder = async (orderId) => {
    if (!orderId) return;
    
    try {
      setViewingOrderId(orderId);
      const data = await getOrderDetails(orderId);
      
      // Handle different response formats
      let orderData = null;
      
      if (typeof data === 'string') {
        try {
          orderData = JSON.parse(data);
        } catch (e) {
          orderData = null;
        }
      } else if (data && data.data) {
        orderData = data.data;
      } else if (data && data.order) {
        orderData = data.order;
      } else {
        orderData = data;
      }
      
      // Display order details
      alert(`Order Details:\n\n${JSON.stringify(orderData, null, 2)}`);
    } catch (err) {
      console.error('Error fetching order details:', err);
      alert(`Failed to load order details: ${err.message}`);
    } finally {
      setViewingOrderId(null);
    }
  };

  const handleCouponSubmit = (e) => {
    e.preventDefault();
    if (couponCode.trim()) {
      alert(`Coupon "${couponCode}" redeemed successfully!`);
      setCouponCode('');
    } else {
      alert('Please enter a valid coupon code');
    }
  };

  const handleViewRewards = () => {
    alert('Opening your rewards dashboard...');
  };

  const handleLogout = async () => {
    const confirmed = window.confirm('Are you sure you want to logout?');
    if (!confirmed) {
      return;
    }

    try {
      const result = await logout();
      if (result.success) {
        // Redirect to home page after logout
        navigate('/', { replace: true });
        // Optionally show a success message
        window.location.reload(); // Reload to clear any cached state
      } else {
        // Even if API call fails, clear local data and redirect
        navigate('/', { replace: true });
        window.location.reload();
      }
    } catch (error) {
      console.error('Logout error:', error);
      // Even on error, clear local data and redirect
      navigate('/', { replace: true });
      window.location.reload();
    }
  };

  const handleChangePasswordSubmit = async (e) => {
    e.preventDefault();
    setPasswordError('');
    setPasswordSuccess('');

    if (!currentPassword || !newPassword || !confirmPassword) {
      setPasswordError('Please fill in all fields');
      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordError('New passwords do not match');
      return;
    }

    if (newPassword.length < 6) {
      setPasswordError('New password must be at least 6 characters long');
      return;
    }

    try {
      setChangingPassword(true);
      const result = await changePassword({
        current_password: currentPassword,
        new_password: newPassword,
        new_password_confirm: confirmPassword,
      });

      if (result.success) {
        setPasswordSuccess(result.message || 'Password changed successfully!');
        setCurrentPassword('');
        setNewPassword('');
        setConfirmPassword('');
        setTimeout(() => {
          setShowChangePassword(false);
          setPasswordSuccess('');
        }, 2000);
      } else {
        setPasswordError(result.message || 'Failed to change password');
      }
    } catch (error) {
      console.error('Change password error:', error);
      setPasswordError('An unexpected error occurred. Please try again.');
    } finally {
      setChangingPassword(false);
    }
  };

  const handleViewInvoice = async (paymentId) => {
    if (!paymentId) return;
    
    try {
      setLoadingInvoiceId(paymentId);
      const response = await fetch(`${API_BASE_URL}/api/v1/subscriptions/payments/${paymentId}/invoice`);
      
      if (!response.ok) {
        throw new Error(`Failed to fetch invoice: ${response.statusText}`);
      }
      
      const data = await response.json();
      
      // Handle different response formats
      let invoiceData = null;
      
      if (typeof data === 'string') {
        try {
          invoiceData = JSON.parse(data);
        } catch (e) {
          invoiceData = null;
        }
      } else if (data && data.data) {
        invoiceData = data.data;
      } else if (data && data.invoice) {
        invoiceData = data.invoice;
      } else {
        invoiceData = data;
      }
      
      // If invoice has a URL or PDF, open it in a new window
      if (invoiceData && (invoiceData.url || invoiceData.pdf_url || invoiceData.download_url)) {
        window.open(invoiceData.url || invoiceData.pdf_url || invoiceData.download_url, '_blank');
      } else if (invoiceData && invoiceData.content) {
        // If invoice has content, create a blob and download
        const blob = new Blob([invoiceData.content], { type: 'application/pdf' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `invoice-${paymentId}.pdf`;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
      } else {
        // Display invoice data in a modal or alert
        alert(`Invoice for payment ${paymentId}\n\n${JSON.stringify(invoiceData, null, 2)}`);
      }
    } catch (err) {
      console.error('Error fetching invoice:', err);
      alert(`Failed to load invoice: ${err.message}`);
    } finally {
      setLoadingInvoiceId(null);
    }
  };

  const handleRetryPayment = async (paymentId) => {
    if (!paymentId) return;
    
    try {
      setRetryingPaymentId(paymentId);
      const response = await fetch(`${API_BASE_URL}/api/v1/subscriptions/payments/${paymentId}/retry`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        }
      });
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.detail || errorData.message || `Failed to retry payment: ${response.statusText}`);
      }
      
      const data = await response.json();
      
      // Handle different response formats
      let updatedPayment = null;
      
      if (typeof data === 'string') {
        try {
          updatedPayment = JSON.parse(data);
        } catch (e) {
          updatedPayment = null;
        }
      } else if (data && data.data) {
        updatedPayment = data.data;
      } else if (data && data.payment) {
        updatedPayment = data.payment;
      } else {
        updatedPayment = data;
      }
      
      // Update the payment in the list
      if (updatedPayment) {
        setPayments(prevPayments => 
          prevPayments.map(payment => {
            const currentId = payment.id || payment.payment_id || payment.transaction_id;
            if (currentId === paymentId) {
              return { ...payment, ...updatedPayment };
            }
            return payment;
          })
        );
        alert('Payment retry initiated successfully!');
      } else {
        alert('Payment retry initiated. Please refresh to see updated status.');
      }
    } catch (err) {
      console.error('Error retrying payment:', err);
      alert(`Failed to retry payment: ${err.message}`);
    } finally {
      setRetryingPaymentId(null);
    }
  };

  const handleChangePlan = async (subscriptionId, currentPlanId) => {
    if (!subscriptionId) return;
    
    // Prompt user for new plan ID
    const newPlanId = prompt('Enter the new plan ID (UUID):', '');
    if (!newPlanId || !newPlanId.trim()) {
      return;
    }
    
    // Confirm terms acceptance
    const termsAccepted = confirm('Do you accept the terms and conditions for changing your plan?');
    if (!termsAccepted) {
      return;
    }
    
    try {
      setChangingPlanId(subscriptionId);
      const response = await fetch(`${API_BASE_URL}/api/v1/subscriptions/change-plan`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          new_plan_id: newPlanId.trim(),
          terms_accepted: true
        })
      });
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.detail || errorData.message || `Failed to change plan: ${response.statusText}`);
      }
      
      const data = await response.json();
      
      // Handle different response formats
      let updatedSubscription = null;
      
      if (typeof data === 'string') {
        try {
          updatedSubscription = JSON.parse(data);
        } catch (e) {
          updatedSubscription = null;
        }
      } else if (data && data.data) {
        updatedSubscription = data.data;
      } else if (data && data.subscription) {
        updatedSubscription = data.subscription;
      } else {
        updatedSubscription = data;
      }
      
      // Update the subscription in the list
      if (updatedSubscription) {
        setSubscriptions(prevSubscriptions => 
          prevSubscriptions.map(subscription => {
            const currentId = subscription.id || subscription.subscription_id;
            if (currentId === subscriptionId) {
              return { ...subscription, ...updatedSubscription };
            }
            return subscription;
          })
        );
        alert('Plan changed successfully!');
      } else {
        alert('Plan change initiated. Please refresh to see updated subscription.');
      }
    } catch (err) {
      console.error('Error changing plan:', err);
      alert(`Failed to change plan: ${err.message}`);
    } finally {
      setChangingPlanId(null);
    }
  };

  const handleReactivateSubscription = async () => {
    try {
      setReactivatingSubscriptionId('current');
      const response = await fetch(`${API_BASE_URL}/api/v1/subscriptions/reactivate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        }
      });
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.detail || errorData.message || `Failed to reactivate subscription: ${response.statusText}`);
      }
      
      const data = await response.json();
      
      // Handle different response formats
      let reactivatedSubscription = null;
      
      if (typeof data === 'string') {
        try {
          reactivatedSubscription = JSON.parse(data);
        } catch (e) {
          reactivatedSubscription = null;
        }
      } else if (data && data.data) {
        reactivatedSubscription = data.data;
      } else if (data && data.subscription) {
        reactivatedSubscription = data.subscription;
      } else {
        reactivatedSubscription = data;
      }
      
      // Update the subscription in the list
      if (reactivatedSubscription) {
        setSubscriptions(prevSubscriptions => 
          prevSubscriptions.map(subscription => {
            const currentId = subscription.id || subscription.subscription_id;
            const reactivatedId = reactivatedSubscription.id || reactivatedSubscription.subscription_id;
            if (currentId === reactivatedId) {
              return { ...subscription, ...reactivatedSubscription };
            }
            return subscription;
          })
        );
        alert('Subscription reactivated successfully!');
      } else {
        alert('Subscription reactivation initiated. Please refresh to see updated subscription.');
      }
    } catch (err) {
      console.error('Error reactivating subscription:', err);
      alert(`Failed to reactivate subscription: ${err.message}`);
    } finally {
      setReactivatingSubscriptionId(null);
    }
  };

  const handleCancelSubscription = async (subscriptionId) => {
    if (!subscriptionId) return;
    
    // Confirm cancellation
    const confirmed = confirm('Are you sure you want to cancel this subscription?');
    if (!confirmed) {
      return;
    }
    
    try {
      setCancellingSubscriptionId(subscriptionId);
      const response = await fetch(`${API_BASE_URL}/api/v1/subscriptions/cancel?subscription_id=${subscriptionId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        }
      });
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.detail || errorData.message || `Failed to cancel subscription: ${response.statusText}`);
      }
      
      const data = await response.json();
      
      // Handle different response formats
      let cancelledSubscription = null;
      
      if (typeof data === 'string') {
        try {
          cancelledSubscription = JSON.parse(data);
        } catch (e) {
          cancelledSubscription = null;
        }
      } else if (data && data.data) {
        cancelledSubscription = data.data;
      } else if (data && data.subscription) {
        cancelledSubscription = data.subscription;
      } else {
        cancelledSubscription = data;
      }
      
      // Update the subscription in the list
      if (cancelledSubscription) {
        setSubscriptions(prevSubscriptions => 
          prevSubscriptions.map(subscription => {
            const currentId = subscription.id || subscription.subscription_id;
            if (currentId === subscriptionId) {
              return { ...subscription, ...cancelledSubscription };
            }
            return subscription;
          })
        );
        alert('Subscription cancelled successfully!');
      } else {
        alert('Subscription cancellation initiated. Please refresh to see updated subscription.');
      }
    } catch (err) {
      console.error('Error cancelling subscription:', err);
      alert(`Failed to cancel subscription: ${err.message}`);
    } finally {
      setCancellingSubscriptionId(null);
    }
  };

  const handleMarkAllRead = async () => {
    const isSignedIn = sessionStorage.getItem('isSignedIn') === '1';
    
    if (!isSignedIn) {
      return;
    }

    try {
      setMarkingAllRead(true);
      
      const response = await fetch(`${API_BASE_URL}/api/v1/notifications/mark-all-read`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        }
      });
      
      if (!response.ok) {
        throw new Error(`Failed to mark all as read: ${response.statusText}`);
      }
      
      // Update all notifications to read
      setNotifications(prevNotifications =>
        prevNotifications.map(notification => ({
          ...notification,
          is_read: true,
          read: true,
          isRead: true
        }))
      );
    } catch (err) {
      console.error('Error marking all as read:', err);
      alert(`Failed to mark all notifications as read: ${err.message}`);
    } finally {
      setMarkingAllRead(false);
    }
  };

  const handleMarkNotificationRead = async (notificationId) => {
    if (!notificationId) return;
    
    const isSignedIn = sessionStorage.getItem('isSignedIn') === '1';
    
    if (!isSignedIn) {
      return;
    }

    try {
      setMarkingReadId(notificationId);
      
      const response = await fetch(`${API_BASE_URL}/api/v1/notifications/${notificationId}/read`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        }
      });
      
      if (!response.ok) {
        throw new Error(`Failed to mark notification as read: ${response.statusText}`);
      }
      
      // Update the specific notification to read
      setNotifications(prevNotifications =>
        prevNotifications.map(notification => {
          const currentId = notification.id || notification.notification_id;
          if (currentId === notificationId) {
            return {
              ...notification,
              is_read: true,
              read: true,
              isRead: true
            };
          }
          return notification;
        })
      );
    } catch (err) {
      console.error('Error marking notification as read:', err);
      alert(`Failed to mark notification as read: ${err.message}`);
    } finally {
      setMarkingReadId(null);
    }
  };

  return (
    <div className="user-profile-container">
      <div className="user-profile-content">
        <div className="user-profile-grid">
          {/* Coupon Redemption Card */}
          <div className="coupon-card">
            <h3 className="coupon-title">Redeem Your Coupon</h3>
            <form onSubmit={handleCouponSubmit} className="coupon-form">
              <input
                type="text"
                placeholder="Enter coupon code"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                className="coupon-input"
              />
              <button type="submit" className="unlock-discount-btn">
                Unlock Discount
              </button>
            </form>
          </div>

          {/* User Profile Card */}
          <div className="profile-card">
            {userLoading && (
              <div className="user-loading">Loading user info...</div>
            )}
            {userError && (
              <div className="user-error">Error: {userError}</div>
            )}
            {!userLoading && !userError && (
              <>
                <div className="profile-header">
                  <div className="user-avatar">
                    <img 
                      src={userData?.avatar_url || "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"} 
                      alt={userData?.first_name && userData?.last_name ? `${userData.first_name} ${userData.last_name}` : userData?.email || 'User'} 
                    />
                  </div>
                  <div className="user-info">
                    <h4 className="user-name">
                      {userData?.first_name && userData?.last_name 
                        ? `${userData.first_name} ${userData.last_name}` 
                        : userData?.name || userData?.email || 'User'}
                    </h4>
                    <span className="member-badge">{userData?.role || 'Member'}</span>
                  </div>
                </div>
                
                <div className="points-section">
                  <p className="points-text">Email: {userData?.email || 'N/A'}</p>
                </div>
                
                <button className="view-rewards-btn" onClick={handleViewRewards}>
                  View My Rewards
                </button>
                <button 
                  className="change-password-btn" 
                  onClick={() => setShowChangePassword(!showChangePassword)}
                  style={{ marginTop: '10px', width: '100%' }}
                >
                  {showChangePassword ? 'Cancel' : 'Change Password'}
                </button>
                <button 
                  className="logout-btn" 
                  onClick={handleLogout}
                  style={{ marginTop: '10px', width: '100%' }}
                >
                  Logout
                </button>
              </>
            )}
          </div>

          {/* Token Info Card */}
          <div className="token-info-card">
            <h3 className="token-info-title">Session Information</h3>
            {tokenInfoLoading && (
              <div className="token-info-loading">Loading session info...</div>
            )}
            {tokenInfoError && (
              <div className="token-info-error">Error: {tokenInfoError}</div>
            )}
            {!tokenInfoLoading && !tokenInfoError && tokenInfo && (
              <div className="token-info-content">
                <div className="token-info-item">
                  <span className="token-info-label">Token Type:</span>
                  <span className="token-info-value">{tokenInfo.token_type || 'Bearer'}</span>
                </div>
                <div className="token-info-item">
                  <span className="token-info-label">Status:</span>
                  <span className={`token-info-value ${tokenInfo.is_valid ? 'valid' : 'invalid'}`}>
                    {tokenInfo.is_valid ? '✓ Valid' : '✗ Invalid'}
                  </span>
                </div>
                {tokenInfo.expires_at && (
                  <div className="token-info-item">
                    <span className="token-info-label">Expires At:</span>
                    <span className="token-info-value">
                      {new Date(tokenInfo.expires_at).toLocaleString()}
                    </span>
                  </div>
                )}
                {tokenInfo.user_id && (
                  <div className="token-info-item">
                    <span className="token-info-label">User ID:</span>
                    <span className="token-info-value token-info-user-id">{tokenInfo.user_id}</span>
                  </div>
                )}
                {tokenInfo.scope && (
                  <div className="token-info-item">
                    <span className="token-info-label">Scope:</span>
                    <span className="token-info-value">{tokenInfo.scope}</span>
                  </div>
                )}
              </div>
            )}
            {!tokenInfoLoading && !tokenInfoError && !tokenInfo && (
              <div className="token-info-empty">No session information available.</div>
            )}
          </div>

          {/* Change Password Card */}
          {showChangePassword && (
            <div className="change-password-card">
              <h3 className="change-password-title">Change Password</h3>
              <p className="change-password-description">
                Enter your current password and choose a new password to update your account security.
              </p>
              <form onSubmit={handleChangePasswordSubmit} className="change-password-form">
                <div className="form-group">
                  <label htmlFor="currentPassword" className="form-label">
                    Current Password <span className="required-asterisk">*</span>
                  </label>
                  <input
                    type="password"
                    id="currentPassword"
                    className="form-input"
                    placeholder="Enter your current password"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    required
                    autoComplete="current-password"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="newPassword" className="form-label">
                    New Password <span className="required-asterisk">*</span>
                  </label>
                  <input
                    type="password"
                    id="newPassword"
                    className="form-input"
                    placeholder="Enter your new password (min. 6 characters)"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    required
                    autoComplete="new-password"
                    minLength={6}
                  />
                  <small className="form-help-text">Password must be at least 6 characters long</small>
                </div>
                <div className="form-group">
                  <label htmlFor="confirmPassword" className="form-label">
                    Confirm New Password <span className="required-asterisk">*</span>
                  </label>
                  <input
                    type="password"
                    id="confirmPassword"
                    className="form-input"
                    placeholder="Re-enter your new password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                    autoComplete="new-password"
                    minLength={6}
                  />
                  <small className="form-help-text">Re-enter your new password to confirm</small>
                </div>
                {passwordError && (
                  <div className="password-error-message" role="alert">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ marginRight: '8px', flexShrink: 0 }}>
                      <path d="M8 0C3.58 0 0 3.58 0 8s3.58 8 8 8 8-3.58 8-8-3.58-8-8-8zm0 14c-3.31 0-6-2.69-6-6s2.69-6 6-6 6 2.69 6 6-2.69 6-6 6zm-1-9h2v2H7V5zm0 4h2v4H7V9z" fill="currentColor"/>
                    </svg>
                    {passwordError}
                  </div>
                )}
                {passwordSuccess && (
                  <div className="password-success-message" role="alert">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ marginRight: '8px', flexShrink: 0 }}>
                      <path d="M8 0C3.58 0 0 3.58 0 8s3.58 8 8 8 8-3.58 8-8-3.58-8-8-8zm4.5 6.5L7 11 3.5 7.5l1.41-1.41L7 8.17l4.09-4.08L12.5 6.5z" fill="currentColor"/>
                    </svg>
                    {passwordSuccess}
                  </div>
                )}
                <div className="form-actions">
                  <button 
                    type="button"
                    className="change-password-cancel-btn"
                    onClick={() => {
                      setShowChangePassword(false);
                      setCurrentPassword('');
                      setNewPassword('');
                      setConfirmPassword('');
                      setPasswordError('');
                      setPasswordSuccess('');
                    }}
                    disabled={changingPassword}
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit" 
                    className="change-password-submit-btn"
                    disabled={changingPassword}
                  >
                    {changingPassword ? 'Changing Password...' : 'Change Password'}
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Subscriptions History Card */}
          <div className="subscriptions-card">
            <h3 className="subscriptions-title">Subscription History</h3>
            {subscriptionsLoading && (
              <div className="subscriptions-loading">Loading subscriptions...</div>
            )}
            {subscriptionsError && (
              <div className="subscriptions-error">Error: {subscriptionsError}</div>
            )}
            {!subscriptionsLoading && !subscriptionsError && subscriptions.length === 0 && (
              <div className="subscriptions-empty">No subscriptions found.</div>
            )}
            {!subscriptionsLoading && !subscriptionsError && subscriptions.length > 0 && (
              <div className="subscriptions-list">
                {subscriptions.map((subscription, index) => {
                  const status = subscription.status || subscription.subscription_status || 'unknown';
                  const planName = subscription.plan_name || subscription.plan?.name || 'Premium';
                  const startDate = subscription.start_date || subscription.created_at || subscription.startDate;
                  const endDate = subscription.end_date || subscription.expires_at || subscription.endDate;
                  const isActive = status === 'active' || subscription.is_active || subscription.active;
                  
                  return (
                    <div key={subscription.id || subscription.subscription_id || index} className="subscription-item">
                      <div className="subscription-header">
                        <span className="subscription-plan">{planName}</span>
                        <span className={`subscription-status ${isActive ? 'active' : 'inactive'}`}>
                          {status}
                        </span>
                      </div>
                      {startDate && (
                        <div className="subscription-date">Start: {new Date(startDate).toLocaleDateString()}</div>
                      )}
                      {endDate && (
                        <div className="subscription-date">End: {new Date(endDate).toLocaleDateString()}</div>
                      )}
                      <div className="subscription-actions">
                        {isActive && (subscription.id || subscription.subscription_id) && (
                          <>
                            <button 
                              className="subscription-change-plan-btn"
                              onClick={() => handleChangePlan(subscription.id || subscription.subscription_id)}
                              disabled={changingPlanId === (subscription.id || subscription.subscription_id)}
                            >
                              {changingPlanId === (subscription.id || subscription.subscription_id) ? 'Changing...' : 'Change Plan'}
                            </button>
                            <button 
                              className="subscription-cancel-btn"
                              onClick={() => handleCancelSubscription(subscription.id || subscription.subscription_id)}
                              disabled={cancellingSubscriptionId === (subscription.id || subscription.subscription_id)}
                            >
                              {cancellingSubscriptionId === (subscription.id || subscription.subscription_id) ? 'Cancelling...' : 'Cancel Subscription'}
                            </button>
                          </>
                        )}
                        {!isActive && (
                          <button 
                            className="subscription-reactivate-btn"
                            onClick={handleReactivateSubscription}
                            disabled={reactivatingSubscriptionId !== null}
                          >
                            {reactivatingSubscriptionId ? 'Reactivating...' : 'Reactivate Subscription'}
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Payment History Card */}
          <div className="payments-card">
            <h3 className="payments-title">Payment History</h3>
            {paymentsLoading && (
              <div className="payments-loading">Loading payment history...</div>
            )}
            {paymentsError && (
              <div className="payments-error">Error: {paymentsError}</div>
            )}
            {!paymentsLoading && !paymentsError && payments.length === 0 && (
              <div className="payments-empty">No payment history found.</div>
            )}
            {!paymentsLoading && !paymentsError && payments.length > 0 && (
              <div className="payments-list">
                {payments.map((payment, index) => {
                  const amount = payment.amount || payment.total || payment.price || 0;
                  const currency = payment.currency || payment.currency_code || 'PKR';
                  const status = payment.status || payment.payment_status || 'unknown';
                  const date = payment.date || payment.created_at || payment.payment_date || payment.transaction_date;
                  const description = payment.description || payment.plan_name || payment.plan?.name || 'Subscription Payment';
                  const isSuccessful = status === 'success' || status === 'completed' || status === 'paid' || payment.is_successful || payment.success;
                  const paymentId = payment.id || payment.payment_id || payment.transaction_id;
                  
                  return (
                    <div key={paymentId || index} className="payment-item">
                      <div className="payment-header">
                        <div className="payment-info">
                          <span className="payment-description">{description}</span>
                          <span className="payment-amount">{currency} {amount.toLocaleString()}</span>
                        </div>
                        <span className={`payment-status ${isSuccessful ? 'success' : 'failed'}`}>
                          {status}
                        </span>
                      </div>
                      {date && (
                        <div className="payment-date">{new Date(date).toLocaleDateString()}</div>
                      )}
                      <div className="payment-actions">
                        {paymentId && (
                          <button 
                            className="payment-invoice-btn"
                            onClick={() => handleViewInvoice(paymentId)}
                            disabled={loadingInvoiceId === paymentId}
                          >
                            {loadingInvoiceId === paymentId ? 'Loading...' : 'View Invoice'}
                          </button>
                        )}
                        {paymentId && !isSuccessful && (
                          <button 
                            className="payment-retry-btn"
                            onClick={() => handleRetryPayment(paymentId)}
                            disabled={retryingPaymentId === paymentId}
                          >
                            {retryingPaymentId === paymentId ? 'Retrying...' : 'Retry Payment'}
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Orders Card */}
          <div className="orders-card">
            <h3 className="orders-title">My Orders</h3>
            {ordersLoading && (
              <div className="orders-loading">Loading orders...</div>
            )}
            {ordersError && (
              <div className="orders-error">Error: {ordersError}</div>
            )}
            {!ordersLoading && !ordersError && orders.length === 0 && (
              <div className="orders-empty">No orders found.</div>
            )}
            {!ordersLoading && !ordersError && orders.length > 0 && (
              <div className="orders-list">
                {orders.map((order, index) => {
                  const orderId = order.id || order.order_id;
                  const orderNumber = order.order_number || order.orderNumber || orderId;
                  const status = order.status || order.order_status || 'pending';
                  const totalAmount = order.total_amount || order.total || order.totalAmount || 0;
                  const currency = order.currency || 'PKR';
                  const createdAt = order.created_at || order.createdAt || order.date;
                  const customerName = order.customer_name || order.customer?.name || 'Guest';
                  const deliveryAddress = order.delivery_address || order.deliveryAddress || '';
                  
                  return (
                    <div key={orderId || index} className="order-item">
                      <div className="order-header">
                        <div className="order-info">
                          <span className="order-number">Order #{orderNumber}</span>
                          <span className="order-customer">{customerName}</span>
                        </div>
                        <span className={`order-status ${status.toLowerCase()}`}>
                          {status}
                        </span>
                      </div>
                      {createdAt && (
                        <div className="order-date">
                          {new Date(createdAt).toLocaleString()}
                        </div>
                      )}
                      <div className="order-details">
                        <span className="order-total">Total: {currency} {totalAmount.toLocaleString()}</span>
                        {deliveryAddress && (
                          <span className="order-address">Address: {deliveryAddress}</span>
                        )}
                      </div>
                      <div className="order-actions">
                        {orderId && (
                          <button 
                            className="order-view-btn"
                            onClick={() => handleViewOrder(orderId)}
                            disabled={viewingOrderId === orderId}
                          >
                            {viewingOrderId === orderId ? 'Loading...' : 'View Details'}
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Reservations Card */}
          <div className="reservations-card">
            <h3 className="reservations-title">My Reservations</h3>
            {reservationsLoading && (
              <div className="reservations-loading">Loading reservations...</div>
            )}
            {reservationsError && (
              <div className="reservations-error">Error: {reservationsError}</div>
            )}
            {!reservationsLoading && !reservationsError && reservations.length === 0 && (
              <div className="reservations-empty">No reservations found.</div>
            )}
            {!reservationsLoading && !reservationsError && reservations.length > 0 && (
              <div className="reservations-list">
                {reservations.map((reservation, index) => {
                  const reservationId = reservation.id || reservation.reservation_id;
                  const restaurantName = reservation.restaurant_name || reservation.restaurant?.name || 'Restaurant';
                  const customerName = reservation.customer_name || reservation.customer?.name || 'Guest';
                  const reservationTime = reservation.reservation_time || reservation.time || reservation.date;
                  const partySize = reservation.party_size || reservation.guests || reservation.partySize || 1;
                  const specialRequests = reservation.special_requests || reservation.specialRequests || '';
                  const status = reservation.status || reservation.reservation_status || 'confirmed';
                  
                  return (
                    <div key={reservationId || index} className="reservation-item">
                      <div className="reservation-header">
                        <div className="reservation-info">
                          <span className="reservation-restaurant">{restaurantName}</span>
                          <span className="reservation-customer">{customerName}</span>
                        </div>
                        <span className={`reservation-status ${status.toLowerCase()}`}>
                          {status}
                        </span>
                      </div>
                      {reservationTime && (
                        <div className="reservation-time">
                          {new Date(reservationTime).toLocaleString()}
                        </div>
                      )}
                      <div className="reservation-details">
                        <span className="reservation-party-size">Party Size: {partySize}</span>
                        {specialRequests && (
                          <span className="reservation-requests">Requests: {specialRequests}</span>
                        )}
                      </div>
                      <div className="reservation-actions">
                        {reservationId && (
                          <button 
                            className="reservation-view-btn"
                            onClick={() => handleViewReservation(reservationId)}
                            disabled={viewingReservationId === reservationId}
                          >
                            {viewingReservationId === reservationId ? 'Loading...' : 'View Details'}
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Notifications Card */}
          <div className="notifications-card">
            <div className="notifications-header">
              <h3 className="notifications-title">Notifications</h3>
              {!notificationsLoading && !notificationsError && notifications.length > 0 && (
                <button 
                  className="mark-all-read-btn"
                  onClick={handleMarkAllRead}
                  disabled={markingAllRead}
                >
                  {markingAllRead ? 'Marking...' : 'Mark All as Read'}
                </button>
              )}
            </div>
            {notificationsLoading && (
              <div className="notifications-loading">Loading notifications...</div>
            )}
            {notificationsError && (
              <div className="notifications-error">Error: {notificationsError}</div>
            )}
            {!notificationsLoading && !notificationsError && notifications.length === 0 && (
              <div className="notifications-empty">No notifications found.</div>
            )}
            {!notificationsLoading && !notificationsError && notifications.length > 0 && (
              <div className="notifications-list">
                {notifications.map((notification, index) => {
                  const title = notification.title || notification.message || notification.text || 'Notification';
                  const message = notification.message || notification.description || notification.content || '';
                  const date = notification.date || notification.created_at || notification.timestamp;
                  const isRead = notification.is_read || notification.read || notification.isRead || false;
                  const notificationId = notification.id || notification.notification_id;
                  
                  return (
                    <div 
                      key={notificationId || index} 
                      className={`notification-item ${isRead ? 'read' : 'unread'}`}
                      onClick={() => !isRead && notificationId && handleMarkNotificationRead(notificationId)}
                      style={{ cursor: !isRead && notificationId ? 'pointer' : 'default' }}
                    >
                      <div className="notification-header">
                        <span className="notification-title">{title}</span>
                        {!isRead && <span className="notification-badge">New</span>}
                      </div>
                      {message && (
                        <p className="notification-message">{message}</p>
                      )}
                      {date && (
                        <div className="notification-date">{new Date(date).toLocaleDateString()}</div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
