# @store/shared

Everything the MFEs have in common. Consumed as source (`main` points at `src/index.ts`).

```ts
import { Button, ROUTES, addToCart, useEvent } from '@store/shared';
```

Tailwind theme, imported from each app's CSS: `@import '@store/shared/theme.css';`

## What's inside

| Folder        | Exports                                                                                           |
| ------------- | ------------------------------------------------------------------------------------------------- |
| `contract/`   | `PORTS`, `ROUTES`, `EVENTS`, `STORAGE_KEYS`                                                       |
| `types/`      | `Product`, `CartItem`, `Order`, `OrderStatus`, `User`, `EventPayloads`                            |
| `utils/`      | `cn`, `storage`, `emit`/`on`, `formatCurrency`/`formatDate`, cart, order, and user helpers        |
| `hooks/`      | `useEvent`                                                                                        |
| `components/` | `Button`, `Input`, `Card`, `Badge`, `Modal`, `Spinner`, `EmptyState`, `QuantityStepper`, `Rating` |
| `styles/`     | `theme.css`: brand colors and fonts                                                               |

Helpers that write shared data (these also emit the matching event):

| Helper                                                       | Writes         | Emits           |
| ------------------------------------------------------------ | -------------- | --------------- |
| `addToCart`, `updateQuantity`, `removeFromCart`, `clearCart` | `store:cart`   | `cart:updated`  |
| `createOrder`                                                | `store:orders` | `order:created` |
| `saveUser`                                                   | `store:user`   | `user:updated`  |

## Rules

- **Stateless.** No module-level state. Each app bundles its own copy.
- **Contract changes are breaking changes.** Every app imports it, so update all consumers in the same
  commit.
- **Only add what is used by two or more apps.** Single-app code stays in that app.
- **New components:** accept `className`, forward refs for form controls, and keep them accessible.
- **Don't add runtime dependencies lightly.** They land in every app's bundle.
