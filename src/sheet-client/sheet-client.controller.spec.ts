import { Test, TestingModule } from '@nestjs/testing';
import { SheetClientController } from './sheet-client.controller';
import { SheetClientService } from './sheet-client.service';

describe('SheetClientController', () => {
  let controller: SheetClientController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [SheetClientController],
      providers: [SheetClientService],
    }).compile();

    controller = module.get<SheetClientController>(SheetClientController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
