import { Request, Response, NextFunction } from "express";
import { AuthRequest } from "./auth";

const adminMiddleware = (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) => {
  if (req.user?.role !== "Admin") {
    return res
      .status(403)
      .json({ message: "Access denied. Admin role required." });
  }
  next();
};

export { adminMiddleware };
