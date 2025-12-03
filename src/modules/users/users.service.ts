import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Users, UsersDocument } from 'src/common/schemas/users.schema';
// 
@Injectable()
export class UsersService {
  constructor(@InjectModel(Users.name) public usersModel: Model<UsersDocument>) { }

  async createUser({ username }: { username: string }) {
    const user = new Users();
    user.username = username;
    return await this.usersModel.create(user);
  }

  async getUserById(id: Types.ObjectId) {
    return await this.usersModel.findById(id);
  }
  async getUserByUsername(username: string) {
    return await this.usersModel.findOne({ username });
  }
}
