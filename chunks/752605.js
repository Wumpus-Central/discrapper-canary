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
    v = n(962998),
    g = n(738604),
    m = n(118512);
function h(e) {
    return (0, m.Lm)(e) || (0, g.zZ)(e);
}
var y = n(477900),
    A = n(192308);
let C = "conjure-publish";
function _(e, t) {
    return !0 === t.busy || (0, g.t8)(e) || c.A.isProjectPublishing(e);
}
function P(e, t, P) {
    let w = l.useContext(g.bI),
        b = P ?? w;
    return l.useCallback(
        (l) => {
            null == e ||
                null == t ||
                null == b ||
                t.disabled ||
                (async function (e, t, l) {
                    let P = { projectId: e, publishOptions: l, entryPoint: t },
                        w = _(e, l)
                            ? "not_listed"
                            : await (async function (e) {
                                  let { projectId: t } = e;
                                  if ((0, m.EC)(t)) return ((0, m.GC)(), "shown");
                                  if (h(t)) return "cancelled";
                                  let n = r.Ay.getProject(t),
                                      l = c.A.getPublishStatus(t);
                                  if (
                                      null == n ||
                                      !(0, f.SB)(l) ||
                                      (0, d.Qg)(n.install_scope, l, (0, a.AS)(n, n.guild_id ?? null))
                                  )
                                      return "not_listed";
                                  l?.publishState === "live_outdated" &&
                                      (l.pendingChangesSummary?.length ?? 0) === 0 &&
                                      (0, v.dx)(t);
                                  let i = (0, m.aC)(t);
                                  (0, m.Rr)(t, !0);
                                  try {
                                      if ((await (0, f.ms)(t), h(t))) return "cancelled";
                                      let n = (0, m.aC)(t);
                                      if (i && !n) return "cancelled";
                                      return (n || (0, p.A)(t), (0, m.B0)(e), "shown");
                                  } finally {
                                      (0, m.Rr)(t, !1);
                                  }
                              })(P);
                    if ("shown" !== w && "cancelled" !== w) {
                        if (
                            (function (e, t) {
                                let n = r.Ay.getProject(e);
                                if (null == n || _(e, t)) return !1;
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
                            return void ((e = (0, A.lx)()),
                            (t = { current: !1 }),
                            (0, A.mM)(
                                async () => {
                                    let { default: e } = await Promise.all([
                                        n.e(782963),
                                        n.e(376500),
                                        n.e(41250),
                                        n.e(460773),
                                        n.e(208018),
                                        n.e(134504),
                                        n.e(788064),
                                        n.e(459506),
                                        n.e(518671),
                                        n.e(490960),
                                        n.e(991335),
                                        n.e(801342),
                                        n.e(749354),
                                        n.e(425420),
                                        n.e(658603),
                                    ]).then(n.bind(n, 815526));
                                    return (n) => (0, y.jsx)(e, { ...n, ...P, savingRef: t });
                                },
                                {
                                    modalKey: C,
                                    contextKey: e,
                                    onCloseRequest: () => {
                                        t.current || (0, A.Oo)(C, e);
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
