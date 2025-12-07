import { UserRepository } from "../repositories/UserRepository";

export class UserService {
  constructor(private userRepository: UserRepository) {}

  getUser(id: number) {
    return this.userRepository.findUserById(id);
  }
}
