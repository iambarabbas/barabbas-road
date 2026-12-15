// Cloudflare Pages Function: 301-redirect old WordPress links like barabbas.com/?p=3050.
//
// The static site ignores query strings, so those old links were serving the
// home page. Google kept the old post titles (some with our old Pacific Beach
// location) attached to the home page. This sends each old link to the post's
// new address, and any unknown old ID to the blog index.
//
// To add more: find the old ?p= number (Google Search Console > Pages), then
// add "number": "/new-slug/" below.

const OLD_POST_IDS: Record<string, string> = {
  "31": "/biblical-counseling/",
  "3023": "/a-unique-church-in-san-diego/",
  "3050": "/a-worship-service-at-barabbas-road-church-in-san-diego/",
  "3798": "/barabbas-road-church-in-san-diego-our-view-of-parachurch-ministries/",
};

interface PagesContext {
  request: Request;
  next: () => Promise<Response>;
}

export const onRequest = async ({ request, next }: PagesContext): Promise<Response> => {
  const url = new URL(request.url);
  const oldId = url.searchParams.get("p") ?? url.searchParams.get("page_id");

  if (url.pathname === "/" && oldId && /^\d+$/.test(oldId)) {
    const target = OLD_POST_IDS[oldId] ?? "/blog/";
    return Response.redirect(`${url.origin}${target}`, 301);
  }

  return next();
};
