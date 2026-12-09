n.d(t, { A: () => w });
var l = n(582128),
    i = n(71393),
    u = n(260498),
    a = n(426035),
    r = n(959508),
    s = n(505807),
    o = n(29790),
    c = n(722701),
    d = n(984782),
    f = n(381991),
    p = n(134431),
    g = n(738604),
    v = n(118512);
function m(e) {
    return (0, v.Lm)(e) || (0, g.zZ)(e);
}
var h = n(477900),
    y = n(192308);
let A = "conjure-publish";
function C(e, t) {
    return !0 === t.busy || (0, g.t8)(e) || c.A.isProjectPublishing(e);
}
function w(e, t, w) {
    let _ = l.useContext(g.bI),
        b = w ?? _;
    return l.useCallback(
        (l) => {
            null == e ||
                null == t ||
                null == b ||
                t.disabled ||
                (async function (e, t, l) {
                    let w = { projectId: e, publishOptions: l, entryPoint: t },
                        _ = C(e, l)
                            ? "not_listed"
                            : await (async function (e) {
                                  let { projectId: t } = e;
                                  if ((0, v.EC)(t)) return ((0, v.GC)(), "shown");
                                  if (m(t)) return "cancelled";
                                  if (null == u.Ay.getProject(t) || !(0, p.SB)(c.A.getPublishStatus(t)))
                                      return "not_listed";
                                  let n = (0, v.aC)(t);
                                  (0, v.Rr)(t, !0);
                                  try {
                                      if ((await (0, p.ms)(t), m(t))) return "cancelled";
                                      let l = (0, v.aC)(t);
                                      if (n && !l) return "cancelled";
                                      return (l || (0, f.A)(t), (0, v.B0)(e), "shown");
                                  } finally {
                                      (0, v.Rr)(t, !1);
                                  }
                              })(w);
                    if ("shown" !== _ && "cancelled" !== _) {
                        if (
                            (function (e, t) {
                                let n = u.Ay.getProject(e);
                                if (null == n || C(e, t)) return !1;
                                let l = c.A.getPublishStatus(e),
                                    f = (0, a.P8)(
                                        n,
                                        null == n.guild_id ? null : i.A.getGuild(n.guild_id),
                                        u.Ay.getIntegrationStatus(e),
                                    );
                                return (
                                    null != (0, d.a1)(n, l, f) ||
                                    (l?.safetyHold !== !0 &&
                                        ((0, o.oH)(l?.views) ||
                                            (0, s.T)(l?.views, r.A.getPending(e), {
                                                personal: "user" === n.install_scope,
                                            })))
                                );
                            })(e, l)
                        ) {
                            let e, t;
                            return void ((e = (0, y.lx)()),
                            (t = { current: !1 }),
                            (0, y.mM)(
                                async () => {
                                    let { default: e } = await Promise.all([
                                        n.e(483754),
                                        n.e(884903),
                                        n.e(461007),
                                        n.e(41250),
                                        n.e(460773),
                                        n.e(208018),
                                        n.e(134504),
                                        n.e(608457),
                                        n.e(155326),
                                        n.e(788064),
                                        n.e(459506),
                                        n.e(801342),
                                        n.e(119956),
                                        n.e(822668),
                                    ]).then(n.bind(n, 856583));
                                    return (n) => (0, h.jsx)(e, { ...n, ...w, savingRef: t });
                                },
                                {
                                    modalKey: A,
                                    contextKey: e,
                                    onCloseRequest: () => {
                                        t.current || (0, y.Oo)(A, e);
                                    },
                                },
                            ));
                        }
                        !(async function (e, t, n) {
                            try {
                                await (0, g.FZ)(e, t, n);
                            } catch (t) {
                                console.error("[conjure] publish action failed", e, t);
                            }
                        })(e, t, l);
                    }
                })(e, l, b);
        },
        [e, t, b],
    );
}
