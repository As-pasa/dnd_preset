module.exports = (dv, ctx) => {
  const current = ctx.current().file.path;

  dv.table(
    ["link", "id", "title"],
    dv.pages("#loc")
      .where(p => p.file.outlinks.some(l => l.path === current))
      .map(p => [
        p.file.link,
        p.id ?? "-",
        p.title ?? "-"
      ])
  );
};