import { Test, TestingModule } from '@nestjs/testing';
import { SheetUserController } from './sheet-user.controller';
import { SheetUserService } from './sheet-user.service';

describe('SheetUserController', () => {
  let controller: SheetUserController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [SheetUserController],
      providers: [SheetUserService],
    }).compile();

    controller = module.get<SheetUserController>(SheetUserController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
