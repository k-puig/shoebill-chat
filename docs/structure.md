# Structures

This doc is to help incoming devs figure out why the fuck we managed it like
this

## Monorepo Layout

The repo follows a traditional Bun monorepo pattern with two top-level
directories:

### `./apps` - Applications

Deployable applications such as microservices and webapps.

### `./packages` - Shared Code

Shared code.
