# Event Workboard

A local-first organizational board for real-world gatherings.

![Event Workboard in the browser](docs/preview.jpg)

## MVP contract

- Create and switch between multiple events with date, location, and notes.
- Track invitees and explicit RSVP state: invited, confirmed, or declined.
- Record what should be brought, how much, and who is responsible for bringing it.
- Link a bring item to Household Inventory without copying inventory ownership.
- Track event work in explicit `general`, `setup`, and `cleanup` categories and assign work to a person or leave it unassigned.
- Mark brought items and work complete while retaining the event plan.
- Share one event as a bounded snapshot and stage imported snapshots for explicit acceptance before adding a copied event locally.
- Persist the event collection on-device with AsyncStorage.
- No account, social feed, analytics, ads, guest tracking, or cloud dependency.

## Boundary

Event Workboard owns event-specific invitations, bring commitments, and event work. Household Inventory remains authoritative for linked physical items. Shared snapshots are deliberate copies, not live collaboration or hidden synchronization.

## Links with other apps

Opened by other apps:

- `eventworkboard://add?source=inventory&sourceId=<id>&label=<name>` offers an item of Household Inventory as something to bring to the selected event.
- `eventworkboard://import?data=<event>` offers an event that someone shared. Accepting it adds a copy and changes no existing event.

Opens in other apps:

- `inventory://open?itemId=<id>` shows the linked item in Household Inventory.

Ids stay references: the app that an item comes from keeps owning it. In a browser the same links lead to the web versions, for example `eventworkboard://` to `https://st-boniface.github.io/events/#`. What follows the `#` stays in the browser.

## Development

```sh
bun install
bun run start   # Expo development server
bun run verify  # tests, type check and web build
```

## License

[MIT](LICENSE)
