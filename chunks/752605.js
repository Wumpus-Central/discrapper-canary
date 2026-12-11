n.d(t, { A: () => P });
var l = n(582128),
    i = n(71393),
    r = n(260498),
    a = n(426035),
    u = n(959508),
    o = n(505807),
    s = n(29790),
    c = n(722701),
    d = n(984782),
    p = n(381991),
    f = n(134431),
    v = n(738604),
    g = n(118512);
function m(e) {
    return (0, g.Lm)(e) || (0, v.zZ)(e);
}
var h = n(477900),
    y = n(192308);
let A = "conjure-publish";
function C(e, t) {
    return !0 === t.busy || (0, v.t8)(e) || c.A.isProjectPublishing(e);
}
function P(e, t, P) {
    let _ = l.useContext(v.bI),
        w = P ?? _;
    return l.useCallback(
        (l) => {
            null == e ||
                null == t ||
                null == w ||
                t.disabled ||
                (async function (e, t, l) {
                    let P = { projectId: e, publishOptions: l, entryPoint: t },
                        _ = C(e, l)
                            ? "not_listed"
                            : await (async function (e) {
                                  let { projectId: t } = e;
                                  if ((0, g.EC)(t)) return ((0, g.GC)(), "shown");
                                  if (m(t)) return "cancelled";
                                  if (null == r.Ay.getProject(t) || !(0, f.SB)(c.A.getPublishStatus(t)))
                                      return "not_listed";
                                  let n = (0, g.aC)(t);
                                  (0, g.Rr)(t, !0);
                                  try {
                                      if ((await (0, f.ms)(t), m(t))) return "cancelled";
                                      let l = (0, g.aC)(t);
                                      if (n && !l) return "cancelled";
                                      return (l || (0, p.A)(t), (0, g.B0)(e), "shown");
                                  } finally {
                                      (0, g.Rr)(t, !1);
                                  }
                              })(P);
                    if ("shown" !== _ && "cancelled" !== _) {
                        if (
                            (function (e, t) {
                                let n = r.Ay.getProject(e);
                                if (null == n || C(e, t)) return !1;
                                let l = c.A.getPublishStatus(e),
                                    p = (0, a.P8)(
                                        n,
                                        null == n.guild_id ? null : i.A.getGuild(n.guild_id),
                                        r.Ay.getIntegrationStatus(e),
                                    );
                                return (
                                    null != (0, d.a1)(n, l, p) ||
                                    (l?.safetyHold !== !0 &&
                                        ((0, s.oH)(l?.views) ||
                                            (0, o.T)(l?.views, u.A.getPending(e), {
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
                                        n.e(425420),
                                        n.e(986805),
                                    ]).then(n.bind(n, 723220));
                                    return (n) => (0, h.jsx)(e, { ...n, ...P, savingRef: t });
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
                })(e, l, w);
        },
        [e, t, w],
    );
}
