#### 🚀 OpenClaw Telegram Mini Apps: Canvas Charts, Terminal Access & Dashboard

This project demonstrates how to build an OpenClaw Telegram bot that goes far beyond simple text replies. First, we start with the openclaw-tg-canvas skill, which acts as a bridge server connecting the OpenClaw Gateway to a Telegram Mini App. With this skill, you can render a live interactive Canvas inside Telegram where you can push HTML content, images, Markdown, and charts. It also includes a built-in in-browser terminal, allowing you to execute shell commands on the server from within Telegram, and integrates with the OpenClaw dashboard for monitoring and controlling agents, sessions, and Canvas content.

Once the Canvas environment is ready, we introduce our custom chart skill, a Chart Agent for Telegram. This agent allows users to request stock charts using natural language, such as asking for daily closing prices or trading volumes over a specified period. The skill fetches the data, generates a static chart PNG for immediate display in the chat, and pushes an interactive Chart.js version to the Canvas Mini App. The agent is smart enough to infer the ticker, date range, and chart type directly from the user’s message, eliminating the need for follow-up questions.

In general, the project uses two complementary skills: the openclaw-tg-canvas skill to provide the interactive rendering, terminal access, and dashboard integration, and the custom chart skill to process user queries and generate visual chart outputs. Together, they create a conversational stock charting experience inside Telegram that combines both static and interactive visuals while giving full control through the Canvas and OpenClaw dashboard.

#### 👉 Links & Resources

- [OpenClaw](https://openclaw.ai/)  
- [Telegram](https://telegram.org/)  
- [openclaw-tg-canvas](https://github.com/clvv/openclaw-tg-canvas/)  

---



#### 🚀 Clone and Run

```bash
# Clone the repository
git clone https://github.com/Ashot72/OpenClaw-Telegram-Mini-Apps-Canvas-Charts-Terminal-Dashboard

# Navigate into the projects directory
cd OpenClaw-Telegram-Mini-Apps-Canvas-Charts-Terminal-Dashboard

# Navigate into the tg-canvas project directory
cd tg-canvas

# Copy .env.example to create a new .env file, then add your keys.
cp .env.example .env

# Install dependencies 
npm install

# Install cloudflared globally
npm install -g cloudflared

# Run Cloudflare tunnel for HTTPS (required for Telegram Mini Apps)
npm run tunnel

# Configure bot menu button — run after tunnel is up, with MINIAPP_URL set
npm run setup-bot

# Start the tg-canvas server on port 3721
npm start

# Navigate into the chart project directory
cd chart

# Copy .env.example to create a new .env file, then add your keys.
cp .env.example .env

You have to watch the video to understand how to run the app (skill).
```
#### 🛠 Debugging in VS Code (tg-canvas)

- Open the **Run** view (`View → Run` or `Ctrl+Shift+D`) to access the debug configuration

📺 **Video** [Watch on YouTube](https://youtu.be/YSrAUPiwJKs) 