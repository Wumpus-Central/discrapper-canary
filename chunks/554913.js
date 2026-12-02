var n = l(158390),
    i = l(73153),
    a = l(627363),
    s = l(587895),
    r = l(233470),
    o = l(260498),
    c = l(714020),
    u = l(142050),
    d = l(729160),
    f = l(652215);
let y = null;
function p() {
    if (null != y) {
        for (let e of y.backoffs.values()) e.cancel();
        y = null;
    }
}
i.h.subscribe("LOGOUT", p);
function g(e, t) {
    i.h.dispatch({ type: "CONJURE_SHARED_PROJECT_STATUS", linkCode: e, status: t });
}
l.d(
    t,
    {},
    {
        default: function (e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
                l =
                    ((null != y && (0, r.a3)(y.session)) ||
                        (p(),
                        (y = {
                            session: (0, r.gg)(),
                            loading: new Map(),
                            backoffs: new Map(),
                            ticketOnlyProjectIds: new Set(),
                        })),
                    y);
            if (null == l.session.userId) return Promise.resolve();
            let i = (0, d.Pl)(e, t),
                A = l.loading.get(i);
            if (null != A) return A;
            if (l.backoffs.get(i)?.pending === !0) return Promise.resolve();
            let h = u.A.getStatus(e, t);
            return null != h && ("ready" !== h.type || null != o.Ay.getProject(h.projectId))
                ? Promise.resolve()
                : (async function e(t, l, i) {
                      let p = () => {};
                      t.loading.set(
                          (0, d.Pl)(l, i),
                          new Promise((e) => {
                              p = e;
                          }),
                      );
                      try {
                          await (async function (t, l, i) {
                              let p = (0, d.Pl)(l, i);
                              null == u.A.getStatus(l, i) && g(p, { type: "loading" });
                              let A = null;
                              try {
                                  A = await (async function (e, t, l) {
                                      s.A.isHydrated(e) || (await a.Ay.fetchApplications([e]));
                                      let n = s.A.getApplication(e)?.conjureProjectId;
                                      if (null == n) return { type: "unavailable" };
                                      let i = null != o.Ay.getProject(n) && !l.ticketOnlyProjectIds.has(n);
                                      if (null == t && i) return { type: "ready", projectId: n, ticketValid: !1 };
                                      if (
                                          (await (0, r.b8)(),
                                          o.Ay.getProjectLimitFailureCode() === f.t02.INVALID_ACCESS)
                                      )
                                          return { type: "info_only" };
                                      let u = !1;
                                      try {
                                          let e = await (0, r.U1)(n, void 0, l.session, t ?? void 0);
                                          u = null != t && !0 === e.body.share_ticket_valid;
                                      } catch (e) {
                                          switch ((0, c.A)(e)) {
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
                                              : u && !i && l.ticketOnlyProjectIds.add(n),
                                          { type: "ready", projectId: n, ticketValid: u }
                                      );
                                  })(l, i, t);
                              } catch {}
                              if ((t.loading.delete(p), t !== y || !(0, r.a3)(t.session))) {
                                  y?.loading.has(p) !== !0 && u.A.getStatus(l, i)?.type === "loading" && g(p, null);
                                  return;
                              }
                              let h = t.backoffs.get(p);
                              if (null == A) {
                                  (null == h && ((h = new n.A(5e3, 3e5)), t.backoffs.set(p, h)),
                                      h.fail(() => {
                                          t !== y || t.loading.has(p) || e(t, l, i);
                                      }));
                                  return;
                              }
                              (h?.succeed(), t.backoffs.delete(p), g(p, A));
                          })(t, l, i);
                      } finally {
                          p();
                      }
                  })(l, e, t);
        },
    },
);
