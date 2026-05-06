const express = require("express");
const cors = require("cors");
const axios = require("axios");

const app = express();

app.use(cors());
app.use(express.json());

const PORT = 5000;

const PRIORITY = {
  Placement: 3,
  Result: 2,
  Event: 1,
};

const sampleNotifications = [
  {
    ID: "1",
    Type: "Placement",
    Message: "Google Hiring Drive for Final Year Students",
    Timestamp: new Date(),
  },
  {
    ID: "2",
    Type: "Result",
    Message: "Semester Results Published",
    Timestamp: new Date(),
  },
  {
    ID: "3",
    Type: "Event",
    Message: "AI Workshop Tomorrow",
    Timestamp: new Date(),
  },
];

function calculateScore(notification) {
  const typeWeight = PRIORITY[notification.Type] || 0;

  const currentTime = new Date().getTime();
  const notificationTime = new Date(notification.Timestamp).getTime();

  const minutesOld = (currentTime - notificationTime) / 60000;

  return typeWeight * 1000 - minutesOld;
}

async function fetchNotifications() {
  try {
    const response = await axios.get(
      "http://20.207.122.201/evaluation-service/notifications"
    );

    return response.data.notifications;
  } catch (error) {
    console.log("API Failed. Using sample notifications.");

    return sampleNotifications;
  }
}

app.get("/top-notifications", async (req, res) => {
  try {
    const notifications = await fetchNotifications();

    const sortedNotifications = notifications
      .map((n) => ({
        ...n,
        score: calculateScore(n),
      }))
      .sort((a, b) => b.score - a.score);

    const top10 = sortedNotifications.slice(0, 10);

    res.json(top10);
  } catch (error) {
    res.status(500).json({
      message: "Error fetching notifications",
    });
  }
});

app.get("/all-notifications", async (req, res) => {
  try {
    const { page = 1, limit = 5, type } = req.query;

    let notifications = await fetchNotifications();

    if (type) {
      notifications = notifications.filter(
        (n) => n.Type.toLowerCase() === type.toLowerCase()
      );
    }

    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + Number(limit);

    const paginated = notifications.slice(startIndex, endIndex);

    res.json({
      total: notifications.length,
      page: Number(page),
      limit: Number(limit),
      data: paginated,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error fetching notifications",
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});