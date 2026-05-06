# Stage 1

## Approach

The notification system prioritizes notifications using:

1. Notification Type Weight
2. Recency

Priority Order:

Placement > Result > Event

Weights:
- Placement = 3
- Result = 2
- Event = 1

The system fetches notifications from the provided API and calculates a score for each notification.

Final Score:
(Type Weight * 100) + Recency Score

Notifications are sorted in descending order.

Top 10 notifications are returned.

## Efficiency

To efficiently maintain top 10 notifications:

- Use Min Heap / Priority Queue
- Time Complexity: O(N log K)
- K = 10

This avoids sorting entire datasets repeatedly.

## APIs

GET /top-notifications

Returns top 10 priority notifications.

GET /all-notifications

Supports:
- Pagination
- Filtering by notification type

## Tech Stack

- Node.js
- Express.js
- Axios