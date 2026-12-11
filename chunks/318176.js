n.d(e, { Gr: () => S, h8: () => v, zj: () => P, mV: () => E });
var i = n(485845),
    r = n(179771);
n(270544);
var a = n(384739),
    o = n(633075),
    c = n(851767),
    l = n(958805),
    s = n(61881),
    u = n(735321),
    d = n(287809),
    h = n(856383),
    f = n(998218),
    g = n(361504),
    p = n(316601),
    w = n(258576),
    y = n(146587);
let A = new Set();
function E(t) {
    return A.has(t);
}
function P(t) {
    return null != t && null == t.fetchError;
}
async function T(t) {
    let e = new o.R({ applicationId: t });
    if (s.A.hasPendingChanges())
        return !!(s.A.getPendingWidgets() ?? []).some((t) => t.getUniqueKey() === e.getUniqueKey()) || (0, u.Y5)(e);
    {
        let t;
        if (!(null != (t = d.default.getCurrentUser()?.id) && P(c.A.getUserProfile(t))))
            throw Error("The profile has not loaded");
        let n = (0, u.BF)().filter((t) => t.getUniqueKey() !== e.getUniqueKey());
        return !(0, u.eH)(n) && (await l.A.savePendingWidgets([e, ...n]), !0);
    }
}
function I(t) {
    t({ text: y.intl.formatToPlainString(y.t.PnKwcR, { maxWidgets: 10 }), variant: "critical" });
}
async function S(t, e) {
    let n = !1;
    try {
        n = await T(t);
    } catch {
        return (e({ text: y.intl.string(w.default.to9Sp4), variant: "critical" }), !1);
    }
    return (n || I(e), n);
}
function v(t, e) {
    let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : p.A.getProject(t)?.id;
    return null == n
        ? null
        : {
              clientId: t,
              scopes: [r.F.IDENTIFY, r.F.APPLICATION_IDENTITIES_WRITE],
              responseType: "code",
              redirectUri: "https://127.0.0.1",
              integrationType: i.b.GUILD_INSTALL,
              callback: (i) => {
                  let { location: r } = i,
                      o = f.A.toURLSafe(r ?? "")?.searchParams.get("code");
                  return (
                      null != o &&
                          (async function (t, e, n, i) {
                              if (!A.has(e)) {
                                  A.add(e);
                                  try {
                                      await (async function (t, e, n, i) {
                                          let { onTurnedOn: r, showToast: o } = i,
                                              c = !1;
                                          try {
                                              (await (async function (t, e) {
                                                  let n,
                                                      i = await fetch(
                                                          `${((n = (0, g.d)()), null != n ? n : (0, g.b)() ? "http://localhost:8787" : window.GLOBAL_ENV.RELEASE_CHANNEL.startsWith("staging") ? "https://conjure.town" : "https://conjure.city")}/agent/widget-consent`,
                                                          {
                                                              method: "POST",
                                                              headers: { "content-type": "application/json" },
                                                              body: JSON.stringify({ project_id: t, code: e }),
                                                          },
                                                      );
                                                  if (!i.ok) throw Error(`widget consent failed (${i.status})`);
                                              })(t, n),
                                                  (c = await T(e)));
                                          } catch {
                                              o({ text: y.intl.string(w.default.to9Sp4), variant: "critical" });
                                              return;
                                          }
                                          if (!c) return void I(o);
                                          try {
                                              r?.();
                                          } catch (t) {
                                              h.A.captureException(t);
                                          }
                                          await (0, a.i)(e);
                                      })(t, e, n, i);
                                  } finally {
                                      A.delete(e);
                                  }
                              }
                          })(n, t, o, e),
                      !0
                  );
              },
          };
}
