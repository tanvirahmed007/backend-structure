import { ReqUser } from "./reqUser";

declare global {
  namespace Express {
    interface Request {
      user?: ReqUser;
    }
  }
}

export {};
