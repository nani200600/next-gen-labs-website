import rateLimit from "express-rate-limit";
import { env } from "../config/env";

/**
 * Rate limiter for contact form submissions
 * Limits to 5 submissions per 15 minutes per IP
 */
export const contactRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // Limit each IP to 5 requests per windowMs
  message: {
    success: false,
    error: "Too many submissions. Please try again later.",
  },
  standardHeaders: true,
  legacyHeaders: false,
  // Skip rate limiting in test environment
  skip: () => env.NODE_ENV === "test",
});
