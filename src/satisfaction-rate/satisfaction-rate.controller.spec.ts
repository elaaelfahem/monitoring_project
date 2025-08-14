import { Test, TestingModule } from '@nestjs/testing';
import { SatisfactionRateController } from './satisfaction-rate.controller';
import { SatisfactionRateService } from './satisfaction-rate.service';

describe('SatisfactionRateController', () => {
  let controller: SatisfactionRateController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [SatisfactionRateController],
      providers: [SatisfactionRateService],
    }).compile();

    controller = module.get<SatisfactionRateController>(SatisfactionRateController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
