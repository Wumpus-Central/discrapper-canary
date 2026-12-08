var i = n(477900);
n(582128);
var r = n(621466),
    a = n(192308),
    s = n(734057),
    l = n(309010),
    o = n(967198),
    d = n(499466),
    c = n(260498),
    u = n(142050);
let _ = "openConjureProjectAbout",
    E = null,
    A = null;
function f(e, t) {
    if (!(0, d.zN)(_)) return !1;
    let n = u.A.getStatus(e, t);
    return null == n || "loading" === n.type || "ready" === n.type;
}
function h(e, t, r) {
    let l = u.A.getStatus(e, t);
    if (l?.type !== "ready" || null == c.Ay.getProject(l.projectId)) return !1;
    let d = null != r ? (s.A.getChannel(r)?.guild_id ?? null) : (o.A.getGuildId() ?? null);
    return (
        (0, a.mM)(async () => {
            let { default: r } = await Promise.all([
                n.e(884903),
                n.e(514595),
                n.e(63994),
                n.e(710911),
                n.e(243710),
                n.e(141049),
                n.e(177102),
                n.e(980925),
                n.e(83835),
                n.e(13974),
                n.e(996034),
                n.e(709657),
                n.e(505064),
                n.e(929792),
                n.e(24922),
                n.e(356675),
                n.e(451778),
                n.e(800916),
                n.e(308651),
                n.e(277016),
                n.e(608457),
                n.e(655257),
                n.e(886542),
                n.e(893496),
            ]).then(n.bind(n, 354155));
            return (n) => (0, i.jsx)(r, { ...n, applicationId: e, guildId: d, ticket: t });
        }),
        !0
    );
}
n.d(
    t,
    {},
    {
        canConjureProjectAboutOpen: f,
        default: function (e, t, i, a) {
            let s = (0, r.vq)(e, HTMLElement) ? e : null;
            return (
                (null == s || (s.ownerDocument === document && s !== A)) &&
                !!(0, d.zN)(_) &&
                (h(t, i, a)
                    ? ((E = null), !0)
                    : !!f(t, i) &&
                      ((null == s || s !== E) &&
                          (async function (e, t, i, r) {
                              let a = e ?? {};
                              E = a;
                              let s = l.Ay.getChannelId();
                              try {
                                  let { default: e } = await n.e(13974).then(n.bind(n, 76341));
                                  await e(t, i);
                              } catch {}
                              if (E === a) {
                                  if (
                                      ((E = null),
                                      !(e?.isConnected === !1 || l.Ay.getChannelId() !== s || h(t, i, r))) &&
                                      null != e
                                  ) {
                                      A = e;
                                      try {
                                          e.click();
                                      } finally {
                                          A = null;
                                      }
                                  }
                              }
                          })(s, t, i, a),
                      !0))
            );
        },
    },
);
