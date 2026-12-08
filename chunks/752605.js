t.d(n, { A: () => y });
var l = t(582128),
    i = t(71393),
    u = t(260498),
    a = t(426035),
    r = t(29790),
    s = t(722701),
    c = t(984782),
    o = t(381991),
    d = t(134431),
    f = t(738604),
    p = t(118512);
function h(e) {
    return (0, p.Lm)(e) || (0, f.zZ)(e);
}
var g = t(477900),
    v = t(192308);
let m = "conjure-publish";
function C(e, n) {
    return !0 === n.busy || (0, f.t8)(e) || s.A.isProjectPublishing(e);
}
function y(e, n, y) {
    let w = l.useContext(f.bI),
        A = y ?? w;
    return l.useCallback(
        (l) => {
            null == e ||
                null == n ||
                null == A ||
                n.disabled ||
                (async function (e, n, l) {
                    let y = { projectId: e, publishOptions: l, entryPoint: n },
                        w = C(e, l)
                            ? "not_listed"
                            : await (async function (e) {
                                  let { projectId: n } = e;
                                  if ((0, p.EC)(n)) return ((0, p.GC)(), "shown");
                                  if (h(n)) return "cancelled";
                                  if (null == u.Ay.getProject(n) || !(0, d.SB)(s.A.getPublishStatus(n)))
                                      return "not_listed";
                                  let t = (0, p.aC)(n);
                                  (0, p.Rr)(n, !0);
                                  try {
                                      if ((await (0, d.ms)(n), h(n))) return "cancelled";
                                      let l = (0, p.aC)(n);
                                      if (t && !l) return "cancelled";
                                      return (l || (0, o.A)(n), (0, p.B0)(e), "shown");
                                  } finally {
                                      (0, p.Rr)(n, !1);
                                  }
                              })(y);
                    if ("shown" !== w && "cancelled" !== w) {
                        if (
                            (function (e, n) {
                                let t = u.Ay.getProject(e);
                                if (null == t || C(e, n)) return !1;
                                let l = s.A.getPublishStatus(e),
                                    o = (0, a.P8)(
                                        t,
                                        null == t.guild_id ? null : i.A.getGuild(t.guild_id),
                                        u.Ay.getIntegrationStatus(e),
                                    );
                                return null != (0, c.a1)(t, l, o) || (l?.safetyHold !== !0 && (0, r.oH)(l?.views));
                            })(e, l)
                        ) {
                            let e, n;
                            return void ((e = (0, v.lx)()),
                            (n = { current: !1 }),
                            (0, v.mM)(
                                async () => {
                                    let { default: e } = await Promise.all([
                                        t.e(483754),
                                        t.e(884903),
                                        t.e(461007),
                                        t.e(41250),
                                        t.e(460773),
                                        t.e(208018),
                                        t.e(134504),
                                        t.e(608457),
                                        t.e(155326),
                                        t.e(788064),
                                        t.e(801342),
                                        t.e(459506),
                                        t.e(425420),
                                        t.e(924945),
                                    ]).then(t.bind(t, 12904));
                                    return (t) => (0, g.jsx)(e, { ...t, ...y, savingRef: n });
                                },
                                {
                                    modalKey: m,
                                    contextKey: e,
                                    onCloseRequest: () => {
                                        n.current || (0, v.Oo)(m, e);
                                    },
                                },
                            ));
                        }
                        !(async function (e, n, t) {
                            try {
                                await (0, f.FZ)(e, n, t);
                            } catch (n) {
                                console.error("[conjure] publish action failed", e, n);
                            }
                        })(e, n, l);
                    }
                })(e, l, A);
        },
        [e, n, A],
    );
}
