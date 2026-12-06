module.exports = {
  baseURL: process.env.API_BASE_URL || 'http://127.0.0.1:4174',
  timeout: 10_000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json'
  }
};
