# Ideas

## Instances

Single API gateway in front of various services including Kafka, Valkey, and bespoke microservices.
Auth is defined per-instance, all data is localized to each instance, not shared among the network in any meaningful way.
By default, auth will just be username/password. At some point we can try to support alternative authentication methods.
AuthN (refresh) tokens last 30 days.
AuthZ tokens are short-lived (15 mins) and immediately revoked on relevant changes.

## Service

Domain-based, uses PSQL as sole source of truth.

## Interservice communication

Primarily event-based using Kafka.

## Server to client communication

Socket.io pub/sub. Each domain action that necessitates a live client update will be handled by that domain on either a REST or socket call.

### Socket proposal

Send messages through the socket

### REST proposal

Send messages over REST

## Database

Just PSQL and S3 (Garage for self-hosted S3).
