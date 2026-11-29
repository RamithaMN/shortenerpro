# UI Components

Use shadcn/ui components for all UI in this app. Do not create custom UI components or use a different component library.

- Reuse components from `components/ui/` for controls and UI patterns.
- When a needed component is missing, add the shadcn/ui component using the project's existing shadcn setup rather than implementing a custom replacement.
- Compose shadcn/ui components directly in the relevant page or feature; keep styling consistent with the existing theme and component variants.
- Use shadcn/ui components for UI inside Clerk flows too, such as buttons that launch sign-in and sign-up modals.
