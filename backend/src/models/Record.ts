import { Schema, model, Document } from "mongoose";

interface IRecord extends Document {
  documentName: string;
  status: "Approved" | "Pending" | "Rejected";
  accessLevel: "User" | "Admin";
  userId: string;
  createdAt: Date;
  updatedAt: Date;
}

const recordSchema = new Schema<IRecord>(
  {
    documentName: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ["Approved", "Pending", "Rejected"],
      default: "Pending",
    },
    accessLevel: {
      type: String,
      enum: ["User", "Admin"],
      default: "User",
    },
    userId: {
      type: String,
      required: true,
    },
  },
  { timestamps: true },
);

export const Record = model<IRecord>("Record", recordSchema);
export type { IRecord };
