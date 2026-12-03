var l = n(477900);
n(582128);
var i = n(503698),
    a = n.n(i),
    r = n(350835),
    s = n(855986),
    o = n(866665),
    u = n(939249),
    c = n(534514),
    d = n(672979),
    m = n(90644),
    A = n(432166),
    p = n(587895),
    h = n(769015),
    f = n(202163),
    g = n(172710),
    x = n(763758),
    I = n(913659),
    v = n(486020),
    T = n(860447),
    S = n(792996),
    y = n(742782);
function N(e) {
    return (
        {
            [r.$.PLAYING]: S.intl.string(S.t.J4MQFX),
            [r.$.COMPETING]: S.intl.string(S.t.J4MQFX),
            [r.$.WATCHING]: S.intl.string(S.t.xeqvTg),
            [r.$.LISTENING]: S.intl.string(S.t.ep6av7),
        }[e] ?? S.intl.string(S.t["1+boPi"])
    );
}
n.d(
    t,
    {},
    {
        Gf: function (e, t, n) {
            let l;
            return null != t && (0, m.A)(t)
                ? {
                      isSpotify: !0,
                      name: t.details ?? t.name ?? "",
                      type: r.$.LISTENING,
                      assets: t.assets ?? void 0,
                      applicationId: t.application_id,
                      state: t.state ?? void 0,
                      syncId: t.sync_id ?? void 0,
                      timestamps: t.timestamps ?? void 0,
                      rawActivity: t,
                      userId: e,
                  }
                : null != n
                  ? ((l = t?.type === r.$.WATCHING ? r.$.WATCHING : r.$.PLAYING),
                    {
                        isSpotify: !1,
                        isEmbedded: !0,
                        isGame: !1,
                        name: n.application.name,
                        type: l,
                        applicationId: n.application.id,
                        embeddedIconUrl:
                            v.Ay.getApplicationIconURL({ id: n.application.id, icon: n.application.icon }) ?? void 0,
                        embeddedApplicationName: n.application.name,
                        assets: t?.assets ?? void 0,
                        details: t?.details ?? void 0,
                        state: t?.state ?? void 0,
                        timestamps: t?.timestamps ?? void 0,
                        userId: e,
                    })
                  : {
                        isSpotify: !1,
                        isEmbedded: !1,
                        isGame: (0, d.A)(t),
                        name: t?.name ?? "",
                        type: t?.type ?? r.$.PLAYING,
                        applicationId: t?.application_id,
                        embeddedIconUrl: void 0,
                        embeddedApplicationName: void 0,
                        assets: t?.assets ?? void 0,
                        details: t?.details ?? void 0,
                        state: t?.state ?? void 0,
                        timestamps: t?.timestamps ?? void 0,
                        userId: e,
                    };
        },
        Tf: function (e) {
            let { resolvedActivity: t } = e,
                n = (0, s.bG)([p.A], () => (null != t.applicationId ? p.A.getApplication(t.applicationId) : null), [
                    t.applicationId,
                ]),
                { gameRecord: i } = (0, f.Ay)(t.applicationId),
                { assets: a, isGame: r, isEmbedded: u } = t;
            if (null == a || (null == a.large_image && null == a.small_image))
                return u && null != t.embeddedIconUrl
                    ? (0, l.jsx)(o.m, {
                          text: t.embeddedApplicationName,
                          position: "top",
                          asContainer: !0,
                          children: (0, l.jsx)("img", {
                              alt: t.embeddedApplicationName,
                              src: t.embeddedIconUrl,
                              className: y.Sl,
                          }),
                      })
                    : r
                      ? (0, l.jsx)(h.A, { game: i ?? n, className: y.Sl })
                      : null;
            let c = a.large_image ?? a.small_image;
            return null != c
                ? (0, l.jsx)("img", {
                      alt: a.large_text ?? "",
                      src: (0, I.uD)(t.applicationId, c, [128, 128]),
                      className: y.Sl,
                  })
                : null;
        },
        _Q: N,
        vP: function (e) {
            let { resolvedActivity: t, showHeader: n = !0 } = e,
                {
                    assets: i,
                    applicationId: r,
                    name: s,
                    state: d,
                    syncId: m,
                    timestamps: p,
                    userId: h,
                    rawActivity: f,
                } = t,
                v = i?.large_image ?? i?.small_image;
            return (0, l.jsxs)("div", {
                className: y.ec,
                children: [
                    n ? (0, l.jsx)(T.A, { children: N(t.type) }) : null,
                    (0, l.jsxs)("div", {
                        className: y.Wh,
                        children: [
                            null != v
                                ? (0, l.jsx)(o.m, {
                                      text: i?.large_text ?? null,
                                      position: "top",
                                      children: (0, l.jsx)(u.D, {
                                          onClick: () => (0, g.QX)(f, h),
                                          className: y.nf,
                                          children: (0, l.jsx)("img", {
                                              alt: i?.large_text ?? "",
                                              src: (0, I.uD)(r, v, [128, 128]),
                                              className: y.Sl,
                                          }),
                                      }),
                                  })
                                : null,
                            (0, l.jsxs)("div", {
                                className: y.wt,
                                children: [
                                    null != s &&
                                        s.length > 0 &&
                                        (0, l.jsx)(c.D, {
                                            variant: "heading-xs/medium",
                                            color: "text-strong",
                                            lineClamp: 1,
                                            children:
                                                null != m
                                                    ? (0, l.jsx)(u.D, {
                                                          onClick: () => (0, g.Mp)(f),
                                                          className: y.nf,
                                                          children: s,
                                                      })
                                                    : s,
                                        }),
                                    null != d &&
                                        d.length > 0 &&
                                        (0, l.jsx)("div", {
                                            className: a()(y.QJ, y.p9, y.Mo),
                                            children: (0, l.jsx)(x.A, {
                                                artists: d,
                                                canOpen: null != m,
                                                linkClassName: y.QJ,
                                                onOpenSpotifyArtist: (e) => (0, g.mN)(f, h, e),
                                            }),
                                        }),
                                ],
                            }),
                        ],
                    }),
                    p?.start != null &&
                        p?.end != null &&
                        (0, l.jsx)(A.A, { start: p.start, end: p.end, className: y.Jq, themed: !0, singleLine: !0 }),
                ],
            });
        },
    },
);
