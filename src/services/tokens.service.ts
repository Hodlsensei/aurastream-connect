import api from './api';

export const tokensService = {
  async getBalance() {
    const { data } = await api.get('/tokens/balance');
    return data;
  },

  async purchaseTokens(packageId: number) {
    const { data } = await api.post('/tokens/purchase', { packageId });
    // Returns CCBill payment URL
    return data;
  },

  async getTransactions() {
    const { data } = await api.get('/tokens/transactions');
    return data;
  },
};