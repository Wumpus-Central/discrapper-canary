a.d(e, { A: () => m });
var i = a(858899),
    n = a(610056),
    l = a(485845),
    r = a(179771);
a(270544);
var s = a(384739),
    c = a(633075),
    o = a(958805),
    d = a(61881),
    u = a(735321),
    p = a(856383),
    E = a(998218),
    A = a(361504),
    f = a(316601),
    g = a(258576),
    I = a(792996);
let _ = new Set();
function m(t, e) {
    var a;
    let m,
        R =
            ((a = { onTurnedOn: e, showToast: i.P0 }),
            null == (m = f.A.getProject(t)?.id)
                ? null
                : {
                      clientId: t,
                      scopes: [r.F.IDENTIFY, r.F.APPLICATION_IDENTITIES_WRITE],
                      responseType: "code",
                      redirectUri: "https://127.0.0.1",
                      integrationType: l.b.GUILD_INSTALL,
                      callback: (e) => {
                          let { location: i } = e,
                              n = E.A.toURLSafe(i ?? "")?.searchParams.get("code");
                          return (
                              null != n &&
                                  (async function (t, e, a, i) {
                                      if (!_.has(e)) {
                                          _.add(e);
                                          try {
                                              await (async function (t, e, a, i) {
                                                  let { onTurnedOn: n, showToast: l } = i,
                                                      r = !1;
                                                  try {
                                                      (await (async function (t, e) {
                                                          let a,
                                                              i = await fetch(
                                                                  `${((a = (0, A.d)()), null != a ? a : (0, A.b)() ? "http://localhost:8787" : window.GLOBAL_ENV.RELEASE_CHANNEL.startsWith("staging") ? "https://conjure.town" : "https://conjure.city")}/agent/widget-consent`,
                                                                  {
                                                                      method: "POST",
                                                                      headers: { "content-type": "application/json" },
                                                                      body: JSON.stringify({ project_id: t, code: e }),
                                                                  },
                                                              );
                                                          if (!i.ok) throw Error(`widget consent failed (${i.status})`);
                                                      })(t, a),
                                                          (r = await (async function (t) {
                                                              let e = new c.R({ applicationId: t });
                                                              if (d.A.hasPendingChanges())
                                                                  return (
                                                                      !!(d.A.getPendingWidgets() ?? []).some(
                                                                          (t) => t.getUniqueKey() === e.getUniqueKey(),
                                                                      ) || (0, u.Y5)(e)
                                                                  );
                                                              {
                                                                  let t = (0, u.BF)().filter(
                                                                      (t) => t.getUniqueKey() !== e.getUniqueKey(),
                                                                  );
                                                                  return (
                                                                      !(0, u.eH)(t) &&
                                                                      (await o.A.savePendingWidgets([e, ...t]), !0)
                                                                  );
                                                              }
                                                          })(e)));
                                                  } catch {
                                                      l({ text: I.intl.string(g.default.to9Sp4), variant: "critical" });
                                                      return;
                                                  }
                                                  if (!r)
                                                      return void l({
                                                          text: I.intl.formatToPlainString(I.t.PnKwcR, {
                                                              maxWidgets: 10,
                                                          }),
                                                          variant: "critical",
                                                      });
                                                  try {
                                                      n?.();
                                                  } catch (t) {
                                                      p.A.captureException(t);
                                                  }
                                                  await (0, s.i)(e);
                                              })(t, e, a, i);
                                          } finally {
                                              _.delete(e);
                                          }
                                      }
                                  })(m, t, n, a),
                              !0
                          );
                      },
                  });
    null != R && (0, n.openOAuth2Modal)(R);
}
