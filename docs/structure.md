# Structures 
This doc is to help incoming devs figure out why the fuck we managed it like this

## Monorepo Layout

The repo follows a traditional Deno monorepo pattern with three top-level directories:

### `./apps` - Applications

Public facing clients and APIs.

### `./packages` - Shared Code

Shared code.

### `./services` - Internal Services

Backend services that are not meant to be publicly-accessible.
