var i = n(477900);
n(582128);
var r = n(621466),
    a = n(192308),
    s = n(587895),
    l = n(734057),
    o = n(309010),
    d = n(967198),
    u = n(499466),
    c = n(260498),
    _ = n(142050),
    E = n(32999);
let f = "openConjureProjectAbout",
    A = null,
    h = null;
function I(e, t) {
    if (!(0, u.zN)(f)) return !1;
    let n = _.A.getStatus(e, t);
    return null == n || "loading" === n.type || "ready" === n.type;
}
function p(e, t, r) {
    let o = _.A.getStatus(e, t),
        u = o?.type === "ready" ? c.Ay.getProject(o.projectId) : null;
    if (null == u) return !1;
    let f = null != r ? (l.A.getChannel(r)?.guild_id ?? null) : (d.A.getGuildId() ?? null),
        A = s.A.getApplication(e);
    return (
        !!(null != A && (0, E.q8)(u, A, { guildId: f, channelId: r ?? null })) ||
        ((0, a.mM)(async () => {
            let { default: a } = await Promise.all([
                n.e(255439),
                n.e(63994),
                n.e(399082),
                n.e(356675),
                n.e(41250),
                n.e(177102),
                n.e(13974),
                n.e(908834),
                n.e(194667),
                n.e(752516),
                n.e(895855),
                n.e(509468),
                n.e(276389),
                n.e(90085),
                n.e(141049),
                n.e(800916),
                n.e(311137),
                n.e(788064),
                n.e(966021),
                n.e(791235),
                n.e(459506),
                n.e(237584),
                n.e(84652),
            ]).then(n.bind(n, 706983));
            return (n) => (0, i.jsx)(a, { ...n, applicationId: e, guildId: f, channelId: r, ticket: t });
        }),
        !0)
    );
}
n.d(
    t,
    {},
    {
        canConjureProjectAboutOpen: I,
        default: function (e, t, i, a) {
            let s = (0, r.vq)(e, HTMLElement) ? e : null;
            return (
                (null == s || (s.ownerDocument === document && s !== h)) &&
                !!(0, u.zN)(f) &&
                (p(t, i, a)
                    ? ((A = null), !0)
                    : !!I(t, i) &&
                      ((null == s || s !== A) &&
                          (async function (e, t, i, r) {
                              let a = e ?? {};
                              A = a;
                              let s = o.Ay.getChannelId();
                              try {
                                  let { default: e } = await n.e(13974).then(n.bind(n, 76341));
                                  await e(t, i);
                              } catch {}
                              if (A === a) {
                                  if (
                                      ((A = null),
                                      !(e?.isConnected === !1 || o.Ay.getChannelId() !== s || p(t, i, r))) &&
                                      null != e
                                  ) {
                                      h = e;
                                      try {
                                          e.click();
                                      } finally {
                                          h = null;
                                      }
                                  }
                              }
                          })(s, t, i, a),
                      !0))
            );
        },
    },
);
