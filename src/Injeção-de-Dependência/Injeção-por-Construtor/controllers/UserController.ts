import { UserService } from "../services/UserService";

export class UserController {
  constructor(private userService: UserService) {}

  getUserInfo(id: number) {
    const user = this.userService.getUser(id);
    console.log("Usuário encontrado:", user);
  }
}
