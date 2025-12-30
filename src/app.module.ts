import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { BookingModule } from './modules/booking/booking.module';
import { LabModule } from './modules/notification/modules/lab/lab.module';
import { NotificationModule } from './modules/audit/modules/notification/notification.module';
import { AuditModule } from './modules/audit/audit.module';
import { UserModule } from './modules/user/user.module';
import { LabModule } from './modules/lab/lab.module';
import { AppointmentController } from './shared/presentation/http/controllers/appointment.controller';
import { LabResultController } from './shared/presentation/apis/controllers/lab-result.controller';
import { AppointmentCreatedService } from './shared/presentation/consumers/appointment-created.service';
import { LabResultReceivedService } from './shared/presentation/consumers/lab-result-received.service';
import { AppointmentRepositoryImplService } from './shared/infrastructure/database/postgres/repositories/appointment-repository-impl.service';
import { LabResultRepositoryImplService } from './shared/infrastructure/database/postgres/repositories/lab-result-repository-impl.service';
import { RabbitMqpublisherService } from './shared/infrastructure/messaging/rabbitmq/rabbit-mqpublisher.service';
import { RabbitMqconsumerService } from './shared/infrastructure/messaging/rabbitmq/rabbit-mqconsumer.service';
import { EmailSenderService } from './shared/infrastructure/notification/email-sender.service';
import { SmsSenderService } from './shared/infrastructure/notification/sms-sender.service';
import { AuditLoggerImplService } from './shared/infrastructure/audit/audit-logger-impl.service';

@Module({
  imports: [BookingModule, LabModule, NotificationModule, AuditModule, UserModule],
  controllers: [AppController, AppointmentController, LabResultController],
  providers: [AppService, AppointmentCreatedService, LabResultReceivedService, AppointmentRepositoryImplService, LabResultRepositoryImplService, RabbitMqpublisherService, RabbitMqconsumerService, EmailSenderService, SmsSenderService, AuditLoggerImplService],
})
export class AppModule {}
