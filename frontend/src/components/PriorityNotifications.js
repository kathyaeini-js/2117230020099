import React, { useEffect, useState } from "react";

import API from "../api";

import NotificationCard from "./NotificationCard";

import {
  Typography,
  Box,
  CircularProgress,
} from "@mui/material";

const PriorityNotifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchNotifications();

    const interval = setInterval(() => {
      fetchNotifications();
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const fetchNotifications = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/top-notifications");

      setNotifications(response.data);

      setLoading(false);
    } catch (error) {
      setError("Failed to fetch notifications");
      setLoading(false);
    }
  };

  return (
    <Box>
      <Typography
        className="section-title"
        variant="h5"
      >
        Top Priority Notifications
      </Typography>

      {error && (
        <Typography color="error">
          {error}
        </Typography>
      )}

      <div className="scroll-section">
        {loading ? (
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              padding: 3,
            }}
          >
            <CircularProgress />
          </Box>
        ) : (
          notifications.map((notification) => (
            <NotificationCard
              key={notification.ID}
              notification={notification}
            />
          ))
        )}
      </div>
    </Box>
  );
};

export default PriorityNotifications;