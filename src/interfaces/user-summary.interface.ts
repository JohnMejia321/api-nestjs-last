export interface UserSummary {
  id: string;
  username: string;
  name: string;
  email: string;
  role: {
    id: string;
    name: string;
  };
  createdAt: Date;
  updatedAt: Date;
}