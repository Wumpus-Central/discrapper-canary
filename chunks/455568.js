var i = n(477900),
    a = n(582128);
if (221552 == n.j) var o = n(806163);
var s = n(231723),
    c = n(192308),
    r = n(793574),
    u = n(669815),
    l = n(546577),
    f = n(507263),
    h = n(615405),
    A = n(166403),
    d = n(723702),
    p = n(485140),
    m = n(990820),
    g = n(652215);
function y() {
    return [s.SY, "popout"].some((e) => (0, c.kB)(m.I, e));
}
let L = null;
function E() {
    return y()
        ? Promise.resolve()
        : (null == L &&
              (L = (async () => {
                  try {
                      await (async function () {
                          (await (async function () {
                              if (!A.A.hasFetchedSubscriptions()) {
                                  if (h.A.isSubscriptionFetching)
                                      return void (await new Promise((e) => {
                                          function t() {
                                              (clearTimeout(i),
                                                  A.A.removeChangeListener(n),
                                                  h.A.removeChangeListener(n),
                                                  e());
                                          }
                                          function n() {
                                              (A.A.hasFetchedSubscriptions() || !h.A.isSubscriptionFetching) && t();
                                          }
                                          let i = setTimeout(t, 1e4);
                                          (A.A.addChangeListener(n), h.A.addChangeListener(n), n());
                                      }));
                                  await (async function (e) {
                                      let t,
                                          n = new Promise((e) => {
                                              t = setTimeout(e, 1e4);
                                          });
                                      try {
                                          await Promise.race([e, n]);
                                      } catch {
                                      } finally {
                                          clearTimeout(t);
                                      }
                                  })((0, u.hP)());
                              }
                          })(),
                              y() ||
                                  (0, p.i)(() =>
                                      (0, m.A)({
                                          analyticsLocations: [r.A.DEEPLINK],
                                          analyticsLocation: g.ThZ.DEEP_LINK,
                                          analyticsObject: { page: g.liQ.NITRO_HOME },
                                      }),
                                  ));
                      })();
                  } finally {
                      L = null;
                  }
              })()),
          L);
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let { path: t } = e;
            return (
                a.useEffect(() => {
                    (0, f.B)(() => {
                        (0, d.xl)()
                            ? E()
                            : (0, l.z)(t, (e) => {
                                  e !== g.fAW.OPEN && E();
                              });
                    });
                }, [t]),
                (0, i.jsx)(o.rd, { to: g.BVt.NITRO_HOME })
            );
        },
        openGiftSelectionModalFromLink: E,
    },
);
