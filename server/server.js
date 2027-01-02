require('dotenv').config();
const connectDB = require('./config/db.config');
const {WebSocketServer} = require('ws');
const MessagesSchema = require('./models/Message.model');
const app = require('./app');

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        await connectDB();
        const httpServer = app.listen(PORT);
        const wss = new WebSocketServer({ server: httpServer });
        wss.on('connection', (ws) => {
            console.log('New WebSocket connection established.');
            ws.on('error', (error) => {
                console.error('WebSocket error:', error);
            });
            ws.on('message', async (message, isBinary) => {
                const data = isBinary ? message : message.toString('utf-8');
                const ParsedData = JSON.parse(data);
                const savedMessage = new MessagesSchema({
                    rollNo : ParsedData.rollNo,
                    username : ParsedData.username,
                    message : ParsedData.message,
                    time : ParsedData.time
                });
                await savedMessage.save();
                // Handle incoming messages here
                wss.clients.forEach((client) => {
                    if (client.readyState === ws.OPEN) {
                        client.send(data);
                    }
                });
            });
            ws.send('Welcome to the WebSocket server!');
        });
        wss.on('close', () => {
            console.log('WebSocket connection closed.');
        });
    } catch (error) {
        console.error('Error starting the server:', error);
    }
};

startServer();