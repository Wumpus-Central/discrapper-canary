var n = i(477900),
    a = i(582128);
if (221552 == i.j) var s = i(806163);
var o = i(231723),
    r = i(192308),
    c = i(793574),
    u = i(669815),
    l = i(10088),
    f = i(507263),
    h = i(615405),
    A = i(166403),
    d = i(723702),
    p = i(485140),
    m = i(990820),
    g = i(652215);
function y() {
    return [o.SY, "popout"].some((e) => (0, r.kB)(m.I, e));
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
                                              (clearTimeout(n),
                                                  A.A.removeChangeListener(i),
                                                  h.A.removeChangeListener(i),
                                                  e());
                                          }
                                          function i() {
                                              (A.A.hasFetchedSubscriptions() || !h.A.isSubscriptionFetching) && t();
                                          }
                                          let n = setTimeout(t, 1e4);
                                          (A.A.addChangeListener(i), h.A.addChangeListener(i), i());
                                      }));
                                  await (async function (e) {
                                      let t,
                                          i = new Promise((e) => {
                                              t = setTimeout(e, 1e4);
                                          });
                                      try {
                                          await Promise.race([e, i]);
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
                                          analyticsLocations: [c.A.DEEPLINK],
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
i.d(
    t,
    {},
    {
        A: function (e) {
            let { path: t } = e;
            return (
                a.useEffect(() => {
                    (0, f.B)(() => {
                        var e;
                        (0, d.xl)()
                            ? E()
                            : ((e = (e) => {
                                  e !== g.fAW.OPEN && E();
                              }),
                              l.A.getState(t) !== g.fAW.OPENING
                                  ? e(l.A.getState(t))
                                  : l.A.addChangeListener(function i() {
                                        let n = l.A.getState(t);
                                        n !== g.fAW.OPENING && (l.A.removeChangeListener(i), e(n));
                                    }));
                    });
                }, [t]),
                (0, n.jsx)(s.rd, { to: g.BVt.NITRO_HOME })
            );
        },
        openGiftSelectionModalFromLink: E,
    },
);
