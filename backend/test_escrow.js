import axios from 'axios';

const API_URL = 'http://localhost:4000/api/escrow';

async function testEscrowFlow() {
    console.log('🧪 Starting Escrow Flow Test...');

    try {
        // 1. Create Escrow Order
        console.log('\n1. Creating Escrow Order...');
        const createRes = await axios.post(`${API_URL}/create`, {
            buyerId: '6584dc7777176b6d88888888', // Fake ObjectId
            farmerId: '6584dc7777176b6d88888889', // Fake ObjectId
            cropId: '6584dc7777176b6d88888880', // Fake ObjectId
            amount: 10
        });
        const order = createRes.data;
        console.log('✅ Order Created:', order.escrowId, 'Status:', order.status);

        // 2. Simulate Payment Success
        console.log('\n2. Simulating Payment Success...');
        const paymentRes = await axios.post(`${API_URL}/payment-success`, {
            orderId: order.orderId,
            paymentId: 'pay_test_payment_123',
            signature: 'sig_test_signature_456'
        });
        console.log('✅ Payment Success:', paymentRes.data.message, 'New Status:', paymentRes.data.order.status);

        // 3. Confirm Delivery -> Release Payout
        console.log('\n3. Confirming Delivery...');
        const deliveryRes = await axios.post(`${API_URL}/confirm-delivery`, {
            escrowId: order.escrowId
        });
        console.log('✅ Delivery Confirmed:', deliveryRes.data.message, 'Final Status:', deliveryRes.data.order.status);
        console.log('💰 Payout ID:', deliveryRes.data.order.payout_id);

        // 4. Verify Final State
        console.log('\n4. Verifying Final State in DB...');
        const statusRes = await axios.get(`${API_URL}/status/${order.escrowId}`);
        console.log('✅ Final Record:', statusRes.data.status, 'Released At:', statusRes.data.payoutReleasedAt);

        console.log('\n✨ Escrow Flow Test Passed Successfully!');
    } catch (error) {
        console.error('\n❌ Test Failed:', error.response?.data || error.message);
    }
}

testEscrowFlow();
