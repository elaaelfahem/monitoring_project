import { Test, TestingModule } from '@nestjs/testing';
import { SheetUserService } from './sheet-user.service';

describe('SheetUserService', () => {
  let service: SheetUserService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [SheetUserService],
    }).compile();

    service = module.get<SheetUserService>(SheetUserService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
