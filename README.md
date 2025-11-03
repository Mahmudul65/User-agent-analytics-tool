# User-Agent Analytics Tool

## Overview

This project tracks clients accessing the server via **User-Agent** and displays **live analytics** on a chart.

### Features

1. **Dynamic User-Agent Tracking**
   - Counts requests from any client (Postman, Thunder Client, browsers, curl, etc.).
   - Counts are updated **live**.

2. **Live Chart**
   - `/analytics` shows a **Chart.js bar chart**.
   - Updates **in real-time** using Socket.io.

3. **Rate Limiting**
   - Limits excessive requests (10 requests per 10 seconds per IP).
   - Shows `"Server is busy, please try again later"` when exceeded.

4. **JSON API**
   - `/analytics/user-agents` returns counts in JSON.

---

## Installation

```bash
npm install

Run the Project

node app.js

------------------------------------------------------
JSON API: http://localhost:3000/analytics/user-agents

Live Chart: http://localhost:3000/analytics
------------------------------------------------------

Author: Mahmudul Hasan