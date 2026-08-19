const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

const info = {
  name: 'Mahnoor Tariq',
  studentId: 'JUW32820',
  courseName: 'DevOps',
  message: 'This application is running inside a Docker container.',
};

app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <title>Docker Lab Task</title>
      <style>
        body {
          font-family: Arial, sans-serif;
          background: #1e1e2f;
          color: #f0f0f0;
          display: flex;
          align-items: center;
          justify-content: center;
          height: 100vh;
          margin: 0;
        }
        .card {
          background: #2a2a3d;
          padding: 2.5rem 3rem;
          border-radius: 12px;
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
          text-align: center;
        }
        h1 {
          margin-top: 0;
          color: #4dc9ff;
        }
        p {
          font-size: 1.1rem;
          margin: 0.5rem 0;
        }
        .message {
          margin-top: 1.5rem;
          font-weight: bold;
          color: #7CFC00;
        }
      </style>
    </head>
    <body>
      <div class="card">
        <h1>Docker Lab Task</h1>
        <p><strong>Name:</strong> ${info.name}</p>
        <p><strong>Student ID:</strong> ${info.studentId}</p>
        <p><strong>Course Name:</strong> ${info.courseName}</p>
        <p class="message">${info.message}</p>
      </div>
    </body>
    </html>
  `);
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
