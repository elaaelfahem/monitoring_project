import { Test, TestingModule } from '@nestjs/testing';
import { SheetClientService } from './sheet-client.service';

describe('SheetClientService', () => {
  let service: SheetClientService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [SheetClientService],
    }).compile();

    service = module.get<SheetClientService>(SheetClientService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
