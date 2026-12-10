n.d(t, { A: () => C });
var l = n(582128),
    i = n(71393),
    r = n(260498),
    a = n(426035),
    u = n(959508),
    s = n(505807),
    o = n(29790),
    d = n(722701),
    c = n(984782),
    f = n(381991),
    p = n(134431),
    v = n(738604),
    g = n(118512);
function m(e) {
    return (0, g.Lm)(e) || (0, v.zZ)(e);
}
var h = n(477900),
    y = n(192308);
let A = "conjure-publish";
function w(e, t) {
    return !0 === t.busy || (0, v.t8)(e) || d.A.isProjectPublishing(e);
}
function C(e, t, C) {
    let _ = l.useContext(v.bI),
        b = C ?? _;
    return l.useCallback(
        (l) => {
            null == e ||
                null == t ||
                null == b ||
                t.disabled ||
                (async function (e, t, l) {
                    let C = { projectId: e, publishOptions: l, entryPoint: t },
                        _ = w(e, l)
                            ? "not_listed"
                            : await (async function (e) {
                                  let { projectId: t } = e;
                                  if ((0, g.EC)(t)) return ((0, g.GC)(), "shown");
                                  if (m(t)) return "cancelled";
                                  if (null == r.Ay.getProject(t) || !(0, p.SB)(d.A.getPublishStatus(t)))
                                      return "not_listed";
                                  let n = (0, g.aC)(t);
                                  (0, g.Rr)(t, !0);
                                  try {
                                      if ((await (0, p.ms)(t), m(t))) return "cancelled";
                                      let l = (0, g.aC)(t);
                                      if (n && !l) return "cancelled";
                                      return (l || (0, f.A)(t), (0, g.B0)(e), "shown");
                                  } finally {
                                      (0, g.Rr)(t, !1);
                                  }
                              })(C);
                    if ("shown" !== _ && "cancelled" !== _) {
                        if (
                            (function (e, t) {
                                let n = r.Ay.getProject(e);
                                if (null == n || w(e, t)) return !1;
                                let l = d.A.getPublishStatus(e),
                                    f = (0, a.P8)(
                                        n,
                                        null == n.guild_id ? null : i.A.getGuild(n.guild_id),
                                        r.Ay.getIntegrationStatus(e),
                                    );
                                return (
                                    null != (0, c.a1)(n, l, f) ||
                                    (l?.safetyHold !== !0 &&
                                        ((0, o.oH)(l?.views) ||
                                            (0, s.T)(l?.views, u.A.getPending(e), {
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
                                        n.e(301323),
                                    ]).then(n.bind(n, 837638));
                                    return (n) => (0, h.jsx)(e, { ...n, ...C, savingRef: t });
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
                                await (0, v.FZ)(e, t, n);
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
