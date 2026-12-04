l.d(t, { default: () => h });
var n = l(158390),
    i = l(73153),
    a = l(627363),
    r = l(587895),
    o = l(499466),
    s = l(233470),
    u = l(260498),
    c = l(142050),
    d = l(729160),
    f = l(652215);
let y = "loadConjureSharedProject",
    p = null;
function g() {
    if (null != p) {
        for (let e of p.backoffs.values()) e.cancel();
        p = null;
    }
}
function h(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        l =
            ((null != p && (0, s.a3)(p.session)) ||
                (g(),
                (p = {
                    session: (0, s.gg)(),
                    loading: new Map(),
                    backoffs: new Map(),
                    ticketOnlyProjectIds: new Set(),
                })),
            p);
    if (null == l.session.userId) return Promise.resolve();
    let i = (0, d.Pl)(e, t),
        h = l.loading.get(i);
    if (null != h) return h;
    if (l.backoffs.get(i)?.pending === !0) return Promise.resolve();
    let k = c.A.getStatus(e, t),
        b = k?.type === "info_only" && (0, o.zN)(y);
    return null == k || b || ("ready" === k.type && null == u.Ay.getProject(k.projectId))
        ? (async function e(t, l, i) {
              let g = () => {};
              t.loading.set(
                  (0, d.Pl)(l, i),
                  new Promise((e) => {
                      g = e;
                  }),
              );
              try {
                  await (async function (t, l, i) {
                      let g = (0, d.Pl)(l, i);
                      null == c.A.getStatus(l, i) && P(g, { type: "loading" });
                      let h = null;
                      try {
                          h = await (async function (e, t, l) {
                              r.A.isHydrated(e) || (await a.Ay.fetchApplications([e]));
                              let n = r.A.getApplication(e)?.conjureProjectId;
                              if (null == n) return { type: "unavailable" };
                              let i = null != u.Ay.getProject(n) && !l.ticketOnlyProjectIds.has(n);
                              if (null == t && i) return { type: "ready", projectId: n, ticketValid: !1 };
                              if (!(0, o.zN)(y)) return { type: "info_only" };
                              let c = !1;
                              try {
                                  let e = await (0, s.U1)(n, void 0, l.session, t ?? void 0);
                                  c = null != t && !0 === e.body.share_ticket_valid;
                              } catch (e) {
                                  switch (
                                      (function (e) {
                                          let t = e?.body?.code;
                                          if ("number" == typeof t) return t;
                                          let l = e?.status;
                                          return "number" == typeof l && 0 !== l ? l : null;
                                      })(e)
                                  ) {
                                      case f.t02.INVALID_ACCESS:
                                      case f.t02.UNKNOWN_CONJURE_PROJECT:
                                          return null != t && (0, d.BL)(t)
                                              ? { type: "expired" }
                                              : { type: "no_access" };
                                      default:
                                          throw e;
                                  }
                              }
                              return (
                                  null == t
                                      ? l.ticketOnlyProjectIds.delete(n)
                                      : c && !i && l.ticketOnlyProjectIds.add(n),
                                  { type: "ready", projectId: n, ticketValid: c }
                              );
                          })(l, i, t);
                      } catch {}
                      if ((t.loading.delete(g), t !== p || !(0, s.a3)(t.session))) {
                          p?.loading.has(g) !== !0 && c.A.getStatus(l, i)?.type === "loading" && P(g, null);
                          return;
                      }
                      let k = t.backoffs.get(g);
                      if (null == h) {
                          (null == k && ((k = new n.A(5e3, 3e5)), t.backoffs.set(g, k)),
                              k.fail(() => {
                                  t !== p || t.loading.has(g) || e(t, l, i);
                              }));
                          return;
                      }
                      (k?.succeed(), t.backoffs.delete(g), P(g, h));
                  })(t, l, i);
              } finally {
                  g();
              }
          })(l, e, t)
        : Promise.resolve();
}
function P(e, t) {
    i.h.dispatch({ type: "CONJURE_SHARED_PROJECT_STATUS", linkCode: e, status: t });
}
i.h.subscribe("LOGOUT", g);
