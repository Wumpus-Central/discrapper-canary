var i = n(477900);
n(582128);
var r = n(621466),
    a = n(192308),
    s = n(734057),
    l = n(309010),
    o = n(967198),
    d = n(260498),
    c = n(142050);
let u = null,
    _ = null;
function E(e, t) {
    let n = c.A.getStatus(e, t);
    return null == n || "loading" === n.type || "ready" === n.type;
}
function A(e, t, r) {
    let l = c.A.getStatus(e, t);
    if (l?.type !== "ready" || null == d.Ay.getProject(l.projectId)) return !1;
    let u = null != r ? (s.A.getChannel(r)?.guild_id ?? null) : (o.A.getGuildId() ?? null);
    return (
        (0, a.mM)(async () => {
            let { default: r } = await Promise.all([
                n.e(101013),
                n.e(884903),
                n.e(63994),
                n.e(710911),
                n.e(783988),
                n.e(243710),
                n.e(177102),
                n.e(141049),
                n.e(980925),
                n.e(862490),
                n.e(83835),
                n.e(296244),
                n.e(709657),
                n.e(929792),
                n.e(356675),
                n.e(451778),
                n.e(800916),
                n.e(752516),
                n.e(277016),
                n.e(308651),
                n.e(337389),
                n.e(886542),
                n.e(893496),
            ]).then(n.bind(n, 354155));
            return (n) => (0, i.jsx)(r, { ...n, applicationId: e, guildId: u, ticket: t });
        }),
        !0
    );
}
n.d(
    t,
    {},
    {
        canConjureProjectAboutOpen: E,
        default: function (e, t, i, a) {
            let s = (0, r.vq)(e, HTMLElement) ? e : null;
            return (
                (null == s || (s.ownerDocument === document && s !== _)) &&
                (A(t, i, a)
                    ? ((u = null), !0)
                    : !!E(t, i) &&
                      ((null == s || s !== u) &&
                          (async function (e, t, i, r) {
                              let a = e ?? {};
                              u = a;
                              let s = l.Ay.getChannelId();
                              try {
                                  let { default: e } = await n.e(862490).then(n.bind(n, 554913));
                                  await e(t, i);
                              } catch {}
                              if (u === a) {
                                  if (
                                      ((u = null),
                                      !(e?.isConnected === !1 || l.Ay.getChannelId() !== s || A(t, i, r))) &&
                                      null != e
                                  ) {
                                      _ = e;
                                      try {
                                          e.click();
                                      } finally {
                                          _ = null;
                                      }
                                  }
                              }
                          })(s, t, i, a),
                      !0))
            );
        },
    },
);
