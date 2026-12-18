var i = n(477900);
n(582128);
var r = n(621466),
    a = n(192308),
    s = n(734057),
    l = n(309010),
    o = n(967198),
    d = n(499466),
    u = n(260498),
    c = n(142050);
let _ = "openConjureProjectAbout",
    E = null,
    f = null;
function A(e, t) {
    if (!(0, d.zN)(_)) return !1;
    let n = c.A.getStatus(e, t);
    return null == n || "loading" === n.type || "ready" === n.type;
}
function h(e, t, r) {
    let l = c.A.getStatus(e, t);
    if (l?.type !== "ready" || null == u.Ay.getProject(l.projectId)) return !1;
    let d = null != r ? (s.A.getChannel(r)?.guild_id ?? null) : (o.A.getGuildId() ?? null);
    return (
        (0, a.mM)(async () => {
            let { default: a } = await Promise.all([
                n.e(593932),
                n.e(63994),
                n.e(929792),
                n.e(41250),
                n.e(177102),
                n.e(415266),
                n.e(651614),
                n.e(13974),
                n.e(908834),
                n.e(441602),
                n.e(277016),
                n.e(209561),
                n.e(788064),
                n.e(459506),
                n.e(966021),
                n.e(791235),
                n.e(237584),
                n.e(591975),
            ]).then(n.bind(n, 762714));
            return (n) => (0, i.jsx)(a, { ...n, applicationId: e, guildId: d, channelId: r, ticket: t });
        }),
        !0
    );
}
n.d(
    t,
    {},
    {
        canConjureProjectAboutOpen: A,
        default: function (e, t, i, a) {
            let s = (0, r.vq)(e, HTMLElement) ? e : null;
            return (
                (null == s || (s.ownerDocument === document && s !== f)) &&
                !!(0, d.zN)(_) &&
                (h(t, i, a)
                    ? ((E = null), !0)
                    : !!A(t, i) &&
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
                                      f = e;
                                      try {
                                          e.click();
                                      } finally {
                                          f = null;
                                      }
                                  }
                              }
                          })(s, t, i, a),
                      !0))
            );
        },
    },
);
