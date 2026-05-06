import React from "react";

import {
  Card,
  CardContent,
  Typography,
  Chip,
} from "@mui/material";

const NotificationCard = ({ notification }) => {
  const typeClass = notification.Type.toLowerCase();

  const isNew =
    new Date().getTime() -
      new Date(notification.Timestamp).getTime() <
    5 * 60 * 1000;

  return (
    <Card className={`notification-card ${typeClass}`}>
      <CardContent>

        {isNew && (
          <Chip
            label="NEW"
            color="success"
            size="small"
            sx={{ marginBottom: 1 }}
          />
        )}

        <Typography className="notification-type">
          {notification.Type}
        </Typography>

        <Typography className="notification-message">
          {notification.Message}
        </Typography>

        <Typography className="notification-time">
          {new Date(notification.Timestamp).toLocaleString()}
        </Typography>
      </CardContent>
    </Card>
  );
};

export default NotificationCard;