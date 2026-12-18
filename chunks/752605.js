n.d(t, { A: () => w });
var l = n(582128),
    i = n(71393),
    a = n(260498),
    r = n(426035),
    u = n(959508),
    s = n(505807),
    o = n(29790),
    d = n(722701),
    c = n(984782),
    p = n(381991),
    f = n(134431),
    g = n(962998),
    m = n(738604),
    v = n(118512);
function h(e) {
    return (0, v.Lm)(e) || (0, m.zZ)(e);
}
var y = n(477900),
    A = n(192308);
let _ = "conjure-publish";
function C(e, t) {
    return !0 === t.busy || (0, m.t8)(e) || d.A.isProjectPublishing(e);
}
function w(e, t, w) {
    let b = l.useContext(m.bI),
        P = w ?? b;
    return l.useCallback(
        (l) => {
            null == e ||
                null == t ||
                null == P ||
                t.disabled ||
                (async function (e, t, l) {
                    let w = { projectId: e, publishOptions: l, entryPoint: t },
                        b = C(e, l)
                            ? "not_listed"
                            : await (async function (e) {
                                  let { projectId: t } = e;
                                  if ((0, v.EC)(t)) return ((0, v.GC)(), "shown");
                                  if (h(t)) return "cancelled";
                                  let n = a.Ay.getProject(t),
                                      l = d.A.getPublishStatus(t);
                                  if (
                                      null == n ||
                                      !(0, f.SB)(l) ||
                                      (0, c.Qg)(n.install_scope, l, (0, r.AS)(n, n.guild_id ?? null))
                                  )
                                      return "not_listed";
                                  l?.publishState === "live_outdated" &&
                                      (l.pendingChangesSummary?.length ?? 0) === 0 &&
                                      (0, g.dx)(t);
                                  let i = (0, v.aC)(t);
                                  (0, v.Rr)(t, !0);
                                  try {
                                      if ((await (0, f.ms)(t), h(t))) return "cancelled";
                                      let n = (0, v.aC)(t);
                                      if (i && !n) return "cancelled";
                                      return (n || (0, p.A)(t), (0, v.B0)(e), "shown");
                                  } finally {
                                      (0, v.Rr)(t, !1);
                                  }
                              })(w);
                    if ("shown" !== b && "cancelled" !== b) {
                        if (
                            (function (e, t) {
                                let n = a.Ay.getProject(e);
                                if (null == n || C(e, t)) return !1;
                                let l = d.A.getPublishStatus(e),
                                    p = (0, r.P8)(
                                        n,
                                        null == n.guild_id ? null : i.A.getGuild(n.guild_id),
                                        a.Ay.getIntegrationStatus(e),
                                    );
                                return (
                                    null != (0, c.a1)(n, l, p) ||
                                    (l?.safetyHold !== !0 &&
                                        ((0, o.oH)(l?.views) ||
                                            (0, s.T)(l?.views, u.A.getPending(e), {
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
                                        n.e(192079),
                                        n.e(658603),
                                    ]).then(n.bind(n, 815526));
                                    return (n) => (0, y.jsx)(e, { ...n, ...w, savingRef: t });
                                },
                                {
                                    modalKey: _,
                                    contextKey: e,
                                    onCloseRequest: () => {
                                        t.current || (0, A.Oo)(_, e);
                                    },
                                },
                            ));
                        }
                        !(async function (e, t, n) {
                            try {
                                await (0, m.FZ)(e, t, n);
                            } catch (t) {
                                console.error("[conjure] publish action failed", e, t);
                            }
                        })(e, t, l);
                    }
                })(e, l, P);
        },
        [e, t, P],
    );
}
