const ws = new WebSocket(import.meta.env.VITE_API_URL.replace(/^http/, 'ws') + '/ws');
ws.onopen = () => {
  console.log('WebSocket connection established.');
};
ws.onmessage = (event) => {
  console.log('Received message:', event.data);
};
ws.onclose = () => {
  console.log('WebSocket connection closed.');
};
export default ws;