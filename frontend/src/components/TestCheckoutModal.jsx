import React from 'react';

/**
 * Simple Test Modal to Debug Checkout Issue
 * This replaces CheckoutModal temporarily to verify modal rendering works
 */
const TestCheckoutModal = ({ listing, buyerId, onClose, onSuccess }) => {
    console.log('[TEST MODAL] Rendered!');
    console.log('[TEST MODAL] Listing:', listing);
    console.log('[TEST MODAL] Buyer ID:', buyerId);

    const handleTestClick = () => {
        alert('Test button clicked! Modal is working.');
        console.log('[TEST MODAL] Button clicked');
    };

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0,0,0,0.8)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 9999
        }} onClick={onClose}>
            <div style={{
                background: 'white',
                padding: '40px',
                borderRadius: '12px',
                maxWidth: '500px',
                width: '90%'
            }} onClick={(e) => e.stopPropagation()}>
                <h2>✅ Test Modal Working!</h2>
                <p><strong>Crop:</strong> {listing?.crop_name || 'Unknown'}</p>
                <p><strong>Price:</strong> ₹{listing?.expected_price || '0'}</p>
                <p><strong>Buyer ID:</strong> {buyerId}</p>

                <button onClick={handleTestClick} style={{
                    background: '#2e7d32',
                    color: 'white',
                    padding: '15px 30px',
                    border: 'none',
                    borderRadius: '8px',
                    fontSize: '16px',
                    cursor: 'pointer',
                    marginTop: '20px',
                    marginRight: '10px'
                }}>
                    Test Click
                </button>

                <button onClick={onClose} style={{
                    background: '#666',
                    color: 'white',
                    padding: '15px 30px',
                    border: 'none',
                    borderRadius: '8px',
                    fontSize: '16px',
                    cursor: 'pointer',
                    marginTop: '20px'
                }}>
                    Close
                </button>

                <div style={{
                    marginTop: '20px',
                    padding: '15px',
                    background: '#f0f0f0',
                    borderRadius: '8px',
                    fontSize: '12px'
                }}>
                    <strong>Debug Info:</strong>
                    <pre style={{ fontSize: '10px', overflow: 'auto' }}>
                        {JSON.stringify(listing, null, 2)}
                    </pre>
                </div>
            </div>
        </div>
    );
};

export default TestCheckoutModal;
