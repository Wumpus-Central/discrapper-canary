n.d(e, { Gr: () => v, h8: () => L, zj: () => I, mV: () => E });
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
    p = n(519325),
    w = n(316601),
    y = n(215380),
    A = n(146587);
let T = new Set();
function E(t) {
    return T.has(t);
}
function I(t) {
    return null != t && null == t.fetchError;
}
async function P(t) {
    let e = new o.R({ applicationId: t });
    if (s.A.hasPendingChanges())
        return !!(s.A.getPendingWidgets() ?? []).some((t) => t.getUniqueKey() === e.getUniqueKey()) || (0, u.Y5)(e);
    {
        let t;
        if (!(null != (t = d.default.getCurrentUser()?.id) && I(c.A.getUserProfile(t))))
            throw Error("The profile has not loaded");
        let n = (0, u.BF)().filter((t) => t.getUniqueKey() !== e.getUniqueKey());
        return !(0, u.eH)(n) && (await l.A.savePendingWidgets([e, ...n]), !0);
    }
}
function S() {
    p.A.showToast({ text: A.intl.formatToPlainString(A.t.PnKwcR, { maxWidgets: 10 }), variant: "critical" });
}
async function v(t) {
    let e = !1;
    try {
        e = await P(t);
    } catch {
        return (p.A.showToast({ text: A.intl.string(y.default.to9Sp4), variant: "critical" }), !1);
    }
    return (e || S(), e);
}
function L(t, e) {
    let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : w.A.getProject(t)?.id;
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
                              if (!T.has(e)) {
                                  T.add(e);
                                  try {
                                      await (async function (t, e, n, i) {
                                          let r = !1;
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
                                                  (r = await P(e)));
                                          } catch {
                                              p.A.showToast({
                                                  text: A.intl.string(y.default.to9Sp4),
                                                  variant: "critical",
                                              });
                                              return;
                                          }
                                          if (!r) return void S();
                                          try {
                                              i?.();
                                          } catch (t) {
                                              h.A.captureException(t);
                                          }
                                          await (0, a.i)(e);
                                      })(t, e, n, i);
                                  } finally {
                                      T.delete(e);
                                  }
                              }
                          })(n, t, o, e),
                      !0
                  );
              },
          };
}
