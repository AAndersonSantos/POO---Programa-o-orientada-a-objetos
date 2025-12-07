import { UserController } from "./controllers/UserController";
import { UserRepository } from "./repositories/UserRepository";
import { UserService } from "./services/UserService";

const userRepository = new UserRepository();
const userService = new UserService(userRepository);
const userController = new UserController(userService);

userController.getUserInfo(1);
