import { Request, Response } from "express";
import { formatResponse } from "@/utils/helpers";
import { UserService } from "@/services/user.service";

const UserController = {
  async getAllUsers(req: Request, res: Response) {
    try {
      const { page = 1, limit = 10, search = "" } = req.query;
      const users = await UserService.getAllUsers();

      res.json(formatResponse(true, users, "Users retrieved successfully"));
    } catch (error) {
      res
        .status(500)
        .json(formatResponse(false, null, "Internal server error"));
    }
  },

  async getUserById(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const user = await UserService.getUserById(parseInt(id as string));

      if (!user) {
        return res
          .status(404)
          .json(formatResponse(false, null, "User not found"));
      }

      return res.json(
        formatResponse(true, user, "User retrieved successfully")
      );
    } catch (error) {
      return res
        .status(500)
        .json(formatResponse(false, null, "Internal server error"));
    }
  },
};

export default UserController;
