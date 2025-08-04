# BullMQ Job System

This directory contains the BullMQ job queue implementation for handling background tasks.

## Structure

```
jobs/
├── queues/           # Queue definitions
│   └── email.queue.ts
├── processors/       # Job processors
│   └── email.processor.ts
├── workers/          # Worker processes
│   ├── email.worker.ts
│   └── index.ts
└── README.md
```

## Queues

### Email Queue

- **Purpose**: Handle email sending tasks
- **Job Types**:
  - `verification`: Email verification
  - `password-reset`: Password reset emails
- **Retry Policy**: 3 attempts with exponential backoff
- **Concurrency**: 5 jobs processed simultaneously

## Usage

### Starting Workers

1. **Development mode** (with auto-restart):

   ```bash
   npm run worker:dev
   ```

2. **Production mode**:
   ```bash
   npm run worker
   ```

### Adding Jobs

```typescript
import { JobService } from "@/services/job.service";

// Add email verification job
await JobService.addEmailVerificationJob(email, name, token);

// Add password reset job
await JobService.addPasswordResetJob(email, name, token);
```

### Queue Statistics

```typescript
const stats = await JobService.getEmailQueueStats();
console.log(stats);
// Output: { waiting: 0, active: 0, completed: 10, failed: 0 }
```

## Configuration

The job system uses Redis for queue storage. Configure Redis connection in your `.env` file:

```env
REDIS_URL=redis://localhost:6379
```

## Monitoring

- Jobs are automatically cleaned after 24 hours
- Failed jobs are retried up to 3 times
- Worker events are logged for monitoring
- Queue statistics are available via `JobService.getEmailQueueStats()`

## Error Handling

- Failed jobs are automatically retried with exponential backoff
- Job failures are logged with detailed error information
- Workers gracefully shut down on SIGTERM/SIGINT signals
