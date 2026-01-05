import { Test } from '@nestjs/testing';
import { AuthService } from './auth.service';
import { UsersService } from './users.service';
import { User } from './users.entity';
import { BadRequestException, NotFoundException } from '@nestjs/common';

describe('Auth Service', () => {
  let service: AuthService;
  let fakeService: Partial<UsersService>;
  beforeEach(async () => {
    const users: User[] = [];
    fakeService = {
      find: (email: string) => {
        const result = users.filter((user) => user.email === email);
        return Promise.resolve(result);
      },
      create: (email: string, password: string) => {
        const user = {
          id: Math.floor(Math.random() * 999),
          email,
          password,
        } as User;
        users.push(user);
        return Promise.resolve(user);
      },
    };
    const module = await Test.createTestingModule({
      providers: [
        AuthService,
        {
          provide: UsersService,
          useValue: fakeService,
        },
      ],
    }).compile();

    service = module.get(AuthService);
  });

  it('create an instance of auth service', () => {
    expect(service).toBeDefined();
  });

  it('create a new user with hashed password', async () => {
    const user = await service.signup('asdh@test.com', 'asjk');

    const [salt, hash] = user.password.split('.');

    expect(user.password).not.toEqual('asjk');

    expect(salt).toBeDefined();
    expect(hash).toBeDefined();
  });

  it('Throw an error if used email is taken in signup flow', async () => {
    await service.signup('asdf@asdfee.com', 'asdfff');
    await expect(service.signup('asdf@asdfee.com', 'asdfff')).rejects.toThrow(
      BadRequestException,
    );
  });

  it('throws if signin is called with an unused email', async () => {
    await expect(service.signin('jaioso@hio.com', 'aosjsj')).rejects.toThrow(
      NotFoundException,
    );
  });

  it('throws if invalid password is given', async () => {
    await service.signup('assd@asdh.com', 'paswoerd');

    await expect(service.signin('assd@asdh.com', 'passoer')).rejects.toThrow(
      BadRequestException,
    );
  });

  it('returns a user if correct user is provided', async () => {
    await service.signup('iop@test1.com', 'admin123');

    const user = await service.signin('iop@test1.com', 'admin123');
    expect(user).toBeDefined();
  });
});
