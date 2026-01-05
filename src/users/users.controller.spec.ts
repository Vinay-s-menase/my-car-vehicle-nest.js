import { Test, TestingModule } from '@nestjs/testing';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { AuthService } from './auth.service';
import { User } from './users.entity';
import { NotFoundException } from '@nestjs/common';

describe('UsersController', () => {
  let controller: UsersController;
  let fakeUserService: Partial<UsersService>;
  let fakeAuthService: Partial<AuthService>;
  beforeEach(async () => {
    fakeUserService = {
      find: (email: string) =>
        Promise.resolve([{ email, password: 'asdad' } as User]),
      findOne: (id: number) =>
        Promise.resolve({
          id,
          email: 'asas@jkso.com',
          password: 'asdad',
        } as User),
      // update: () => {},
      // remove: () => {},
    };

    fakeAuthService = {
      // signup: () => {},
      signin: (email: string, password: string) =>
        Promise.resolve({ id: 1, email, password } as User),
    };
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UsersController],
      providers: [
        {
          provide: AuthService,
          useValue: fakeAuthService,
        },
        {
          provide: UsersService,
          useValue: fakeUserService,
        },
      ],
    }).compile();

    controller = module.get<UsersController>(UsersController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('findAllUsers return a list of users with given email', async () => {
    const users = await controller.getUsers('asda@test.com');
    expect(users.length).toEqual(1);
    expect(users[0].email).toEqual('asda@test.com');
  });

  it('find user return a single user with the given id', async () => {
    const user = await controller.getUserById('1');
    expect(user).toBeDefined();
  });

  it('throws error if user is not found with Id', async () => {
    fakeUserService.findOne = () => null;

    await expect(controller.getUserById('1')).rejects.toThrow(
      NotFoundException,
    );
  });

  it('check user sign in and session value', async () => {
    const session = { userId: 0 };
    const user = await controller.loginUser(
      { email: 'sd@test.com', password: 'opae' },
      session,
    );

    expect(user?.id).toEqual(1);
    expect(session.userId).toEqual(1);
  });
});
