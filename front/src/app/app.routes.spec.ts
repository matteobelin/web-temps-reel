import { describe, expect, it } from "vitest";
import { routes } from "./app.routes";
import { LandingPageComponent } from "./features/landing/landing-page.component";

describe("routes", () => {
  it("shows the landing page at the root and redirects unknown paths to login", () => {
    expect(routes[0]).toMatchObject({ path: '', pathMatch: 'full', component: LandingPageComponent });
    expect(routes.at(-1)).toEqual({ path: '**', redirectTo: 'login' });
  });

  it("protects the application shell and exposes dashboard and chat", () => {
    const shell = routes.find((route) => route.canActivate);

    expect(shell?.canActivate).toHaveLength(1);
    expect(shell?.children?.map((route) => route.path)).toEqual(['dashboard', 'chat']);
  });
});
