n.d(e, { iD: () => S, h8: () => T, mV: () => _ });
var i = n(485845),
    r = n(179771);
n(270544);
var a = n(384739),
    c = n(633075),
    o = n(958805),
    s = n(61881),
    l = n(735321),
    u = n(856383),
    d = n(998218),
    p = n(361504),
    E = n(316601),
    g = n(258576),
    h = n(792996);
let f = new Set();
function _(t) {
    return f.has(t);
}
async function S(t) {
    let e = new c.R({ applicationId: t });
    if (s.A.hasPendingChanges())
        return !!(s.A.getPendingWidgets() ?? []).some((t) => t.getUniqueKey() === e.getUniqueKey()) || (0, l.Y5)(e);
    {
        let t = (0, l.BF)().filter((t) => t.getUniqueKey() !== e.getUniqueKey());
        return !(0, l.eH)(t) && (await o.A.savePendingWidgets([e, ...t]), !0);
    }
}
function T(t, e) {
    let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : E.A.getProject(t)?.id;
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
                      c = d.A.toURLSafe(r ?? "")?.searchParams.get("code");
                  return (
                      null != c &&
                          (async function (t, e, n, i) {
                              if (!f.has(e)) {
                                  f.add(e);
                                  try {
                                      await (async function (t, e, n, i) {
                                          let { onTurnedOn: r, showToast: c } = i,
                                              o = !1;
                                          try {
                                              (await (async function (t, e) {
                                                  let n,
                                                      i = await fetch(
                                                          `${((n = (0, p.d)()), null != n ? n : (0, p.b)() ? "http://localhost:8787" : window.GLOBAL_ENV.RELEASE_CHANNEL.startsWith("staging") ? "https://conjure.town" : "https://conjure.city")}/agent/widget-consent`,
                                                          {
                                                              method: "POST",
                                                              headers: { "content-type": "application/json" },
                                                              body: JSON.stringify({ project_id: t, code: e }),
                                                          },
                                                      );
                                                  if (!i.ok) throw Error(`widget consent failed (${i.status})`);
                                              })(t, n),
                                                  (o = await S(e)));
                                          } catch {
                                              c({ text: h.intl.string(g.default.to9Sp4), variant: "critical" });
                                              return;
                                          }
                                          if (!o)
                                              return void c({
                                                  text: h.intl.formatToPlainString(h.t.PnKwcR, { maxWidgets: 10 }),
                                                  variant: "critical",
                                              });
                                          try {
                                              r?.();
                                          } catch (t) {
                                              u.A.captureException(t);
                                          }
                                          await (0, a.i)(e);
                                      })(t, e, n, i);
                                  } finally {
                                      f.delete(e);
                                  }
                              }
                          })(n, t, c, e),
                      !0
                  );
              },
          };
}
