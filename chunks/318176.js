n.d(e, { iD: () => A, h8: () => E, mV: () => y });
var i = n(485845),
    a = n(179771);
n(270544);
var r = n(384739),
    c = n(633075),
    o = n(958805),
    s = n(61881),
    l = n(735321),
    d = n(856383),
    u = n(998218),
    h = n(361504),
    g = n(316601),
    p = n(258576),
    f = n(146587);
let w = new Set();
function y(t) {
    return w.has(t);
}
async function A(t) {
    let e = new c.R({ applicationId: t });
    if (s.A.hasPendingChanges())
        return !!(s.A.getPendingWidgets() ?? []).some((t) => t.getUniqueKey() === e.getUniqueKey()) || (0, l.Y5)(e);
    {
        let t = (0, l.BF)().filter((t) => t.getUniqueKey() !== e.getUniqueKey());
        return !(0, l.eH)(t) && (await o.A.savePendingWidgets([e, ...t]), !0);
    }
}
function E(t, e) {
    let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : g.A.getProject(t)?.id;
    return null == n
        ? null
        : {
              clientId: t,
              scopes: [a.F.IDENTIFY, a.F.APPLICATION_IDENTITIES_WRITE],
              responseType: "code",
              redirectUri: "https://127.0.0.1",
              integrationType: i.b.GUILD_INSTALL,
              callback: (i) => {
                  let { location: a } = i,
                      c = u.A.toURLSafe(a ?? "")?.searchParams.get("code");
                  return (
                      null != c &&
                          (async function (t, e, n, i) {
                              if (!w.has(e)) {
                                  w.add(e);
                                  try {
                                      await (async function (t, e, n, i) {
                                          let { onTurnedOn: a, showToast: c } = i,
                                              o = !1;
                                          try {
                                              (await (async function (t, e) {
                                                  let n,
                                                      i = await fetch(
                                                          `${((n = (0, h.d)()), null != n ? n : (0, h.b)() ? "http://localhost:8787" : window.GLOBAL_ENV.RELEASE_CHANNEL.startsWith("staging") ? "https://conjure.town" : "https://conjure.city")}/agent/widget-consent`,
                                                          {
                                                              method: "POST",
                                                              headers: { "content-type": "application/json" },
                                                              body: JSON.stringify({ project_id: t, code: e }),
                                                          },
                                                      );
                                                  if (!i.ok) throw Error(`widget consent failed (${i.status})`);
                                              })(t, n),
                                                  (o = await A(e)));
                                          } catch {
                                              c({ text: f.intl.string(p.default.to9Sp4), variant: "critical" });
                                              return;
                                          }
                                          if (!o)
                                              return void c({
                                                  text: f.intl.formatToPlainString(f.t.PnKwcR, { maxWidgets: 10 }),
                                                  variant: "critical",
                                              });
                                          try {
                                              a?.();
                                          } catch (t) {
                                              d.A.captureException(t);
                                          }
                                          await (0, r.i)(e);
                                      })(t, e, n, i);
                                  } finally {
                                      w.delete(e);
                                  }
                              }
                          })(n, t, c, e),
                      !0
                  );
              },
          };
}
