import { Test, TestingModule } from '@nestjs/testing';
import { SatisfactionRateService } from './satisfaction-rate.service';

describe('SatisfactionRateService', () => {
  let service: SatisfactionRateService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [SatisfactionRateService],
    }).compile();

    service = module.get<SatisfactionRateService>(SatisfactionRateService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
