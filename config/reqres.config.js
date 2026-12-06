module.exports = {
  baseURL: process.env.API_BASE_URL || 'https://reqres.in/api',
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
    'x-api-key': 'reqres-free-v1'
  }
};
