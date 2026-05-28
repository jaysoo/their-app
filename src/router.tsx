import { createRouter, createRootRoute, createRoute } from '@tanstack/react-router';
import { SearchComponent } from './routes/search';

const rootRoute = createRootRoute();

const searchRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/search',
  loader: async () => ({ results: [] as string[] }),
  component: SearchComponent,
});

export const router = createRouter({
  routeTree: rootRoute.addChildren([searchRoute]),
});
