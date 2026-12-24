var r = n(477900);
n(582128);
var i = n(192308),
    l = n(834730),
    a = n(625075),
    o = n(24898),
    s = n(731854),
    u = n(146587);
n.d(
    t,
    {},
    {
        A: function (e) {
            a.k.getConfig({ location: "handleCameraUnavailable" }).videoEnabled
                ? o.Ay.supports(s.O5.VIDEO)
                    ? (0, i.mM)(async () => {
                          let { default: t } = await n.e(11487).then(n.bind(n, 792866));
                          return (n) =>
                              (0, r.jsx)(t, {
                                  ...n,
                                  header: u.intl.string(u.t["8jSzSe"]),
                                  body: u.intl.string(u.t.bhqSWl),
                                  confirmText: u.intl.string(u.t.BddRzS),
                                  onConfirm: e,
                              });
                      })
                    : (0, i.mM)(async () => {
                          let { default: t } = await n.e(11487).then(n.bind(n, 792866));
                          return (l) =>
                              (0, r.jsx)(t, {
                                  ...l,
                                  header: u.intl.string(u.t.XLw6FF),
                                  body: u.intl.string(u.t.wVjKGi),
                                  confirmText: u.intl.string(u.t["BK8LK+"]),
                                  onConfirm: () => {
                                      (e?.(),
                                          (0, i.mM)(async () => {
                                              let { default: e } = await Promise.all([
                                                  n.e(133780),
                                                  n.e(944602),
                                                  n.e(825280),
                                              ]).then(n.bind(n, 987482));
                                              return (t) =>
                                                  (0, r.jsx)(e, { source: "Video unsupported browser", ...t });
                                          }));
                                  },
                              });
                      })
                : (0, i.mM)(async () => {
                      let { default: e } = await n.e(11487).then(n.bind(n, 792866));
                      return (t) =>
                          (0, r.jsx)(e, {
                              ...t,
                              header: u.intl.string(u.t["8jSzSe"]),
                              body: u.intl.string(u.t.UoW002),
                              confirmText: u.intl.string(u.t.BddRzS),
                              children: (0, r.jsx)(l.E, {
                                  variant: "body-sm/normal",
                                  color: "text-subtle",
                                  children: u.intl.format(u.t.BPDKoA, { helpdeskArticle: a.M }),
                              }),
                          });
                  });
        },
    },
);
