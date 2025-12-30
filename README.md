# Med-Flow - Hệ thống Quản lý Y tế

## 📋 Tổng quan

Med-Flow là hệ thống quản lý y tế được xây dựng với **Clean Architecture**, hỗ trợ quản lý kết quả xét nghiệm từ phòng lab và đặt lịch hẹn cho bệnh nhân. Dự án sử dụng **NestJS** làm framework chính, tích hợp **RabbitMQ** cho messaging và **Redis** cho caching.

## 🏗️ Kiến trúc

Dự án tuân theo nguyên tắc **Clean Architecture** với các lớp được tách biệt rõ ràng:

```
src/
├── modules/              # Feature modules (Booking, Lab, User, Audit, Notification)
├── shared/
│   ├── domain/          # Business logic layer
│   │   ├── entities/    # Domain entities (Appointment, LabResult, Patient, Doctor)
│   │   ├── events/      # Domain events (AppointmentCreatedEvent, CriticalResultDetectedEvent)
│   │   ├── value-objects/ # Value objects (AppointmentStatus, LabResultFlag, Email)
│   │   └── errors/      # Domain errors
│   ├── use-cases/       # Application layer - Business use cases
│   │   ├── booking/     # Appointment use cases
│   │   ├── lab/         # Lab result use cases
│   │   ├── notification/ # Notification use cases
│   │   └── audit/       # Audit use cases
│   ├── infrastructure/  # Infrastructure layer
│   │   ├── database/    # Database implementations (PostgreSQL repositories)
│   │   ├── messaging/   # RabbitMQ implementation
│   │   ├── notification/ # Email/SMS services
│   │   └── audit/       # Audit logging
│   └── presentation/    # Presentation layer
│       ├── apis/        # REST API controllers & DTOs
│       └── consumers/   # Message consumers (RabbitMQ)
└── app.module.ts        # Root module
```

### Các lớp trong Clean Architecture

1. **Domain Layer** (`shared/domain/`)
   - Chứa business logic thuần túy, không phụ thuộc vào framework
   - Entities: Appointment, LabResult, Patient, Doctor
   - Value Objects: AppointmentStatus, LabResultFlag, Email
   - Domain Events: AppointmentCreatedEvent, CriticalResultDetectedEvent
   - Domain Errors: BusinessRuleViolationError, DomainError

2. **Application Layer** (`shared/use-cases/`)
   - Chứa các use cases xử lý business logic
   - Booking: CreateAppointment, CancelAppointment, RescheduleAppointment
   - Lab: ReceiveLabResult, ProcessLabResult, ApproveLabResult
   - Notification: SendAppointmentNotification, SendCriticalAlert

3. **Infrastructure Layer** (`shared/infrastructure/`)
   - Triển khai các ports từ domain layer
   - Database: PostgreSQL repositories
   - Messaging: RabbitMQ publisher/consumer
   - Notification: Email & SMS services
   - Audit: Audit logging service

4. **Presentation Layer** (`shared/presentation/`)
   - REST API controllers
   - DTOs cho request/response
   - Message consumers cho RabbitMQ events

## 🚀 Tính năng chính

### 1. Quản lý Kết quả Xét nghiệm (Lab Results)

- **Nhận kết quả từ phòng lab**: Hệ thống nhận và xử lý kết quả xét nghiệm từ phòng lab
- **Xử lý kết quả**: Phân tích và xác định các kết quả quan trọng (critical results)
- **Phê duyệt kết quả**: Bác sĩ có thể phê duyệt kết quả xét nghiệm
- **Cảnh báo tự động**: Gửi cảnh báo khi phát hiện kết quả bất thường

**Use Cases:**
- `ReceiveLabResultUseCase`: Nhận kết quả từ phòng lab
- `ProcessLabResultUseCase`: Xử lý và phân tích kết quả
- `ApproveLabResultUseCase`: Phê duyệt kết quả

**Domain Events:**
- `CriticalResultDetectedEvent`: Khi phát hiện kết quả quan trọng

### 2. Đặt lịch hẹn (Appointment Booking)

- **Tạo lịch hẹn**: Bệnh nhân/bác sĩ có thể tạo lịch hẹn mới
- **Hủy lịch hẹn**: Hủy lịch hẹn đã đặt
- **Đổi lịch hẹn**: Thay đổi thời gian lịch hẹn
- **Thông báo tự động**: Gửi thông báo khi có lịch hẹn mới

**Use Cases:**
- `CreateAppointmentUseCase`: Tạo lịch hẹn mới
- `CancelAppointmentUseCase`: Hủy lịch hẹn
- `RescheduleAppointmentUseCase`: Đổi lịch hẹn

**Domain Events:**
- `AppointmentCreatedEvent`: Khi tạo lịch hẹn mới

## 🛠️ Công nghệ sử dụng

- **Framework**: NestJS 11.x
- **Language**: TypeScript 5.7
- **Database**: PostgreSQL
- **Message Queue**: RabbitMQ
- **Cache**: Redis
- **Package Manager**: pnpm

## 📦 Cài đặt

### Yêu cầu hệ thống

- Node.js >= 18.x
- pnpm >= 8.x
- PostgreSQL >= 14.x
- RabbitMQ >= 3.x
- Redis >= 6.x

### Cài đặt dependencies

```bash
pnpm install
```

### Cấu hình môi trường

Tạo file `.env` trong thư mục gốc:

```env
# Database
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_USER=postgres
DATABASE_PASSWORD=your_password
DATABASE_NAME=med_flow

# RabbitMQ
RABBITMQ_HOST=localhost
RABBITMQ_PORT=5672
RABBITMQ_USER=guest
RABBITMQ_PASSWORD=guest
RABBITMQ_QUEUE_APPOINTMENT=appointment.queue
RABBITMQ_QUEUE_LAB_RESULT=lab-result.queue

# Redis
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_PASSWORD=

# Application
PORT=3000
NODE_ENV=development
```

## 🏃 Chạy ứng dụng

### Development mode

```bash
# Chạy với watch mode
pnpm run start:dev

# Chạy với debug mode
pnpm run start:debug
```

### Production mode

```bash
# Build project
pnpm run build

# Chạy production
pnpm run start:prod
```

## 🧪 Testing

```bash
# Unit tests
pnpm run test

# E2E tests
pnpm run test:e2e

# Test coverage
pnpm run test:cov

# Watch mode
pnpm run test:watch
```

## 📡 API Endpoints

### Appointment API

- `POST /appointment` - Tạo lịch hẹn mới
- `GET /appointment/:id` - Lấy thông tin lịch hẹn
- `PUT /appointment/:id/cancel` - Hủy lịch hẹn
- `PUT /appointment/:id/reschedule` - Đổi lịch hẹn

### Lab Result API

- `POST /lab-result` - Nhận kết quả từ phòng lab
- `GET /lab-result/:id` - Lấy thông tin kết quả xét nghiệm
- `PUT /lab-result/:id/approve` - Phê duyệt kết quả
- `GET /lab-result/patient/:patientId` - Lấy danh sách kết quả của bệnh nhân

## 🔄 Message Queue (RabbitMQ)

Hệ thống sử dụng RabbitMQ để xử lý các sự kiện bất đồng bộ:

### Queues

- `appointment.queue`: Xử lý các sự kiện liên quan đến lịch hẹn
- `lab-result.queue`: Xử lý các sự kiện liên quan đến kết quả xét nghiệm

### Events

- `AppointmentCreatedEvent`: Được publish khi tạo lịch hẹn mới
- `CriticalResultDetectedEvent`: Được publish khi phát hiện kết quả quan trọng

### Consumers

- `AppointmentCreatedService`: Xử lý sự kiện tạo lịch hẹn (gửi thông báo)
- `LabResultReceivedService`: Xử lý sự kiện nhận kết quả xét nghiệm

## 💾 Database Schema

### Entities

- **Appointment**: Lịch hẹn của bệnh nhân
- **LabResult**: Kết quả xét nghiệm
- **Patient**: Thông tin bệnh nhân
- **Doctor**: Thông tin bác sĩ

## 🔐 Security & Audit

Hệ thống có module audit để ghi lại các hoạt động quan trọng:

- `AuditModule`: Module quản lý audit logging
- `LogAuditEventUseCase`: Use case để ghi audit log

## 📝 Code Style

Dự án sử dụng:
- **ESLint**: Code linting
- **Prettier**: Code formatting

```bash
# Format code
pnpm run format

# Lint code
pnpm run lint
```

## 🏗️ Cấu trúc Module

### Booking Module
Quản lý các tính năng đặt lịch hẹn

### Lab Module
Quản lý các tính năng liên quan đến kết quả xét nghiệm

### Notification Module
Quản lý gửi thông báo (Email, SMS)

### Audit Module
Quản lý audit logging

### User Module
Quản lý người dùng

## 🔄 Workflow

### Workflow nhận kết quả xét nghiệm

1. Phòng lab gửi kết quả qua API
2. `ReceiveLabResultUseCase` xử lý và lưu vào database
3. `ProcessLabResultUseCase` phân tích kết quả
4. Nếu phát hiện kết quả quan trọng → Publish `CriticalResultDetectedEvent`
5. Consumer xử lý event và gửi cảnh báo cho bác sĩ

### Workflow đặt lịch hẹn

1. Client gửi request tạo lịch hẹn
2. `CreateAppointmentUseCase` xử lý và lưu vào database
3. Publish `AppointmentCreatedEvent`
4. Consumer xử lý event và gửi thông báo cho bệnh nhân/bác sĩ

## 📚 Tài liệu tham khảo

- [NestJS Documentation](https://docs.nestjs.com)
- [Clean Architecture](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html)
- [RabbitMQ Documentation](https://www.rabbitmq.com/documentation.html)
- [Redis Documentation](https://redis.io/documentation)

## 🤝 Đóng góp

1. Fork dự án
2. Tạo feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Mở Pull Request

## 📄 License

UNLICENSED

## 👥 Authors

- Your Name

---

**Lưu ý**: Đây là tài liệu định nghĩa dự án. Các chi tiết implementation sẽ được cập nhật khi phát triển.
