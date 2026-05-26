export interface DocumentRecord {
  _id: string;
  documentName: string;
  status: "Approved" | "Pending" | "Rejected";
  accessLevel: "User" | "Admin";
  userId: string;
  createdAt: Date;
  updatedAt: Date;
}
