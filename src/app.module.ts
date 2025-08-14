import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppService } from './app.service';
import { AppController } from './app.controller';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { UserModule } from './user/user.module';
import { ProjectModule } from './projects/projects.module';
import { TaskModule } from './tasks/tasks.module';
import { TeamModule } from './teams/teams.module';
import { ClientModule } from './clients/clients.module';
import { SkillModule } from './skills/skills.module';
import { SessionLogModule } from './session-log/session-log.module';
import { EventsModule } from './events/events.module';
import { ActivityCalendarModule } from './activity-calendar/activity-calendar.module';
import { NotificationsModule } from './notifications/notifications.module';
import { SupportTicketModule } from './support-ticket/support-ticket.module';
import { StudyModule } from './study/study.module';
import { SprintModule } from './sprint/sprint.module';
import { KpiModule } from './kpi/kpi.module';
import { BillItemModule } from './bill-item/bill-item.module';
import { InvoiceModule } from './invoice/invoice.module';
import { SheetModule } from './sheet/sheet.module';
import { SheetClientModule } from './sheet-client/sheet-client.module';
import { RiskAssesmentModule } from './risk-assesment/risk-assesment.module';
import { SheetUserModule } from './sheet-user/sheet-user.module';
import { SatisfactionRateModule } from './satisfaction-rate/satisfaction-rate.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        type: 'mysql',
        host: configService.get('DB_HOST'),
        port: Number(configService.get('DB_PORT')),
        username: configService.get('DB_USERNAME'),
        password: configService.get('DB_PASSWORD'),
        database: configService.get('DB_NAME'),
        entities: [__dirname + '/**/*.entity{.ts,.js}'],
        synchronize: true,
      }),
      inject: [ConfigService],
    }),
    UserModule,
    ProjectModule,
    TaskModule,
    TeamModule,
    ClientModule,
    SkillModule,
    SessionLogModule,
    EventsModule,
    ActivityCalendarModule,
    NotificationsModule,
    SupportTicketModule,
    StudyModule,
    SprintModule,
    KpiModule,
    BillItemModule,
    InvoiceModule,
    SheetModule,
    SheetClientModule,
    RiskAssesmentModule,
    SheetUserModule,
    SatisfactionRateModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}