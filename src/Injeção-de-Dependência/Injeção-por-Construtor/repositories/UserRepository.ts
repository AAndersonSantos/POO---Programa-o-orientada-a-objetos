import { User } from "../models/User";

export class UserRepository {
  findUserById(id: number): User {
    return {
      id,
      name: "Anderson Santos",
      email: "anderson@email.com",
    };
  }
}
