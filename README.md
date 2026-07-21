# Content@Core

> Forty percent of the world wants to create content. Only two point five percent actually do.
> Current tools often help improve content after it has been created, but they do not always help with the first step. Content@Core aims to give aspiring creators a starting point so they can find their voice, stop overthinking, and build confidence.

## Status

Early-stage work in progress.

## Overview

Content@Core is the early foundation for a backend task-processing pipeline that will eventually help generate structured scripts. The current project focuses on task creation, priority-based queueing, and simulated asynchronous execution.

### The Problem

Most creative tools focus on editing content that already exists. Content@Core is intended to reduce the friction of the blank page by giving creators a structured starting point they can develop further.

### What a Task Represents

A task is a bounded unit of work inside the engine. It contains a topic, target duration, account priority, and processing status. The current implementation tracks a task from creation through simulated completion. Script generation and persistence are planned features.

### Priority Queue Mechanics

Tasks are stored in separate admin, premium, and free buckets. The scheduler checks these buckets in priority order: admin tasks first, followed by premium and then free tasks. Tasks within each bucket currently use last-in, first-out behavior.

## Prerequisites

- Node.js 20 or newer
- npm

## Installation

Clone the repository and install its dependencies:

```bash
git clone <repository-url>
cd <repository-directory>
npm install
```

## Usage

Build the TypeScript project:

```bash
npm run build
```

Start the compiled application:

```bash
npm start
```

The current entry point starts the scheduler, but task submission is not connected yet. The application waits for tasks until a submission interface is implemented.

## Architecture

- `src/domain`: task entities and domain behavior
- `src/service`: queue management
- `src/data`: scheduler behavior
- `src/presentation`: application entry point
- `utils`: supporting calculations and priority mapping

## Current Features

- Task objects with IDs, topics, durations, statuses, and account priorities.
- ULID-based task identifiers.
- Separate queues for admin, premium, and free users.
- Priority selection that checks admin tasks before premium and free tasks.
- Simulated asynchronous task execution.
- A scheduler designed to process up to five active tasks.

## Current Limitations

- Task submission is not exposed through an HTTP API.
- The current entry point does not submit a task to the queue.
- Tasks are not persisted.
- Script generation is not implemented yet.
- Retry and failure handling are not implemented.
- The queue uses last-in, first-out behavior within each priority tier.
- Automated tests are not implemented yet.

## Testing

Automated tests are planned but are not available yet.

## Planned Features

1. Add automated tests.
2. Add a usable task-submission interface.
3. Improve type safety and input validation.
4. Add graceful scheduler shutdown.
5. Add task and script persistence.
6. Add retry and failure handling.
7. Add a REST API.
8. Add authentication, background workers, and a dashboard.

## Contributing

Contributions are welcome once the project reaches a stable public release.

If you want to contribute, follow this workflow:

1. Create a feature branch from `main`.
2. Make focused, minimal changes.
3. Run the build and ensure the project compiles.
4. Explain the change clearly in the pull request description.
5. Add tests when introducing new behavior or modifying existing logic.

Please keep contributions small, disciplined, and aligned with the project's architecture.

## License

This project will be released as open source. A license file will be added before the first public release. The intended license is MIT, unless future commercial requirements dictate otherwise.
