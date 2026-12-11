var i = n(477900);
n(582128);
var r = n(503698),
    a = n.n(r),
    s = n(350835),
    l = n(855986),
    o = n(866665),
    d = n(939249),
    c = n(534514),
    u = n(672979),
    _ = n(90644),
    E = n(432166),
    A = n(587895),
    f = n(769015),
    h = n(202163),
    I = n(172710),
    p = n(763758),
    m = n(913659),
    g = n(486020),
    T = n(860447),
    S = n(146587),
    N = n(742782);
function C(e) {
    return (
        {
            [s.$.PLAYING]: S.intl.string(S.t.J4MQFX),
            [s.$.COMPETING]: S.intl.string(S.t.J4MQFX),
            [s.$.WATCHING]: S.intl.string(S.t.xeqvTg),
            [s.$.LISTENING]: S.intl.string(S.t.ep6av7),
        }[e] ?? S.intl.string(S.t["1+boPi"])
    );
}
n.d(
    t,
    {},
    {
        Gf: function (e, t, n) {
            let i;
            return null != t && (0, _.A)(t)
                ? {
                      isSpotify: !0,
                      name: t.details ?? t.name ?? "",
                      type: s.$.LISTENING,
                      assets: t.assets ?? void 0,
                      applicationId: t.application_id,
                      state: t.state ?? void 0,
                      syncId: t.sync_id ?? void 0,
                      timestamps: t.timestamps ?? void 0,
                      rawActivity: t,
                      userId: e,
                  }
                : null != n
                  ? ((i = t?.type === s.$.WATCHING ? s.$.WATCHING : s.$.PLAYING),
                    {
                        isSpotify: !1,
                        isEmbedded: !0,
                        isGame: !1,
                        name: n.application.name,
                        type: i,
                        applicationId: n.application.id,
                        embeddedIconUrl:
                            g.Ay.getApplicationIconURL({ id: n.application.id, icon: n.application.icon }) ?? void 0,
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
                        isGame: (0, u.A)(t),
                        name: t?.name ?? "",
                        type: t?.type ?? s.$.PLAYING,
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
                n = (0, l.bG)([A.A], () => (null != t.applicationId ? A.A.getApplication(t.applicationId) : null), [
                    t.applicationId,
                ]),
                { gameRecord: r } = (0, h.Ay)(t.applicationId),
                { assets: a, isGame: s, isEmbedded: d } = t;
            if (null == a || (null == a.large_image && null == a.small_image))
                return d && null != t.embeddedIconUrl
                    ? (0, i.jsx)(o.m, {
                          text: t.embeddedApplicationName,
                          position: "top",
                          asContainer: !0,
                          children: (0, i.jsx)("img", {
                              alt: t.embeddedApplicationName,
                              src: t.embeddedIconUrl,
                              className: N.Sl,
                          }),
                      })
                    : s
                      ? (0, i.jsx)(f.A, { game: r ?? n, className: N.Sl })
                      : null;
            let c = a.large_image ?? a.small_image;
            return null != c
                ? (0, i.jsx)("img", {
                      alt: a.large_text ?? "",
                      src: (0, m.uD)(t.applicationId, c, [128, 128]),
                      className: N.Sl,
                  })
                : null;
        },
        _Q: C,
        vP: function (e) {
            let { resolvedActivity: t, showHeader: n = !0 } = e,
                {
                    assets: r,
                    applicationId: s,
                    name: l,
                    state: u,
                    syncId: _,
                    timestamps: A,
                    userId: f,
                    rawActivity: h,
                } = t,
                g = r?.large_image ?? r?.small_image;
            return (0, i.jsxs)("div", {
                className: N.ec,
                children: [
                    n ? (0, i.jsx)(T.A, { children: C(t.type) }) : null,
                    (0, i.jsxs)("div", {
                        className: N.Wh,
                        children: [
                            null != g
                                ? (0, i.jsx)(o.m, {
                                      text: r?.large_text ?? null,
                                      position: "top",
                                      children: (0, i.jsx)(d.D, {
                                          onClick: () => (0, I.QX)(h, f),
                                          className: N.nf,
                                          children: (0, i.jsx)("img", {
                                              alt: r?.large_text ?? "",
                                              src: (0, m.uD)(s, g, [128, 128]),
                                              className: N.Sl,
                                          }),
                                      }),
                                  })
                                : null,
                            (0, i.jsxs)("div", {
                                className: N.wt,
                                children: [
                                    null != l &&
                                        l.length > 0 &&
                                        (0, i.jsx)(c.D, {
                                            variant: "heading-xs/medium",
                                            color: "text-strong",
                                            lineClamp: 1,
                                            children:
                                                null != _
                                                    ? (0, i.jsx)(d.D, {
                                                          onClick: () => (0, I.Mp)(h),
                                                          className: N.nf,
                                                          children: l,
                                                      })
                                                    : l,
                                        }),
                                    null != u &&
                                        u.length > 0 &&
                                        (0, i.jsx)("div", {
                                            className: a()(N.QJ, N.p9, N.Mo),
                                            children: (0, i.jsx)(p.A, {
                                                artists: u,
                                                canOpen: null != _,
                                                linkClassName: N.QJ,
                                                onOpenSpotifyArtist: (e) => (0, I.mN)(h, f, e),
                                            }),
                                        }),
                                ],
                            }),
                        ],
                    }),
                    A?.start != null &&
                        A?.end != null &&
                        (0, i.jsx)(E.A, { start: A.start, end: A.end, className: N.Jq, themed: !0, singleLine: !0 }),
                ],
            });
        },
    },
);
