# Retry failed webhooks

- AC1: A failed delivery is tried again up to 3 times, so 4 attempts in total.
- AC2: The wait doubles each time, starting at 100 ms.
- AC3: A 4xx response is not retried.
