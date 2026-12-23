# Slow type-check with `styled(Component, recipe)`

`src/fast.tsx` wraps a styled component. `src/slow.tsx` wraps a plain function component that takes the same props.

```
npm install
npm run codegen
npm run check:fast
npm run check:slow
```

Compare "Check time". On an M-series Mac I get about 0.5s for fast and 78s for slow.
