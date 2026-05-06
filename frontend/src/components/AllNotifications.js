import React, { useEffect, useState } from "react";

import API from "../api";

import {
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Button,
  Box,
  Typography,
  CircularProgress,
} from "@mui/material";

import NotificationCard from "./NotificationCard";

const AllNotifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [type, setType] = useState("");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchNotifications();

    const interval = setInterval(() => {
      fetchNotifications();
    }, 30000);

    return () => clearInterval(interval);
  }, [page, type]);

  const fetchNotifications = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get(
        `/all-notifications?page=${page}&limit=5&type=${type}`
      );

      setNotifications(response.data.data);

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
        All Notifications
      </Typography>

      {error && (
        <Typography color="error">
          {error}
        </Typography>
      )}

      <FormControl
        fullWidth
        className="filter-box"
      >
        <InputLabel>
          Filter by Type
        </InputLabel>

        <Select
          value={type}
          label="Filter by Type"
          onChange={(e) => {
            setType(e.target.value);
            setPage(1);
          }}
        >
          <MenuItem value="">
            All
          </MenuItem>

          <MenuItem value="Placement">
            Placement
          </MenuItem>

          <MenuItem value="Result">
            Result
          </MenuItem>

          <MenuItem value="Event">
            Event
          </MenuItem>
        </Select>
      </FormControl>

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
        ) : notifications.length === 0 ? (
          <Typography>
            No notifications found
          </Typography>
        ) : (
          notifications.map((notification) => (
            <NotificationCard
              key={notification.ID}
              notification={notification}
            />
          ))
        )}
      </div>

      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          marginTop: 2,
        }}
      >
        <Button
          variant="outlined"
          disabled={page === 1}
          className="next-button"
          onClick={() => setPage(page - 1)}
        >
          Previous
        </Button>

        <Typography
          sx={{
            display: "flex",
            alignItems: "center",
            fontWeight: 600,
          }}
        >
          Page {page}
        </Typography>

        <Button
          variant="contained"
          className="next-button"
          onClick={() => setPage(page + 1)}
        >
          Next
        </Button>
      </Box>
    </Box>
  );
};

export default AllNotifications;