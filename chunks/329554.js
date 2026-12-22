var i = n(477900);
n(582128);
var r = n(855986),
    a = n(939249),
    s = n(534514),
    l = n(834730),
    o = n(302959),
    d = n(765379),
    u = n(961272),
    c = n(506326),
    _ = n(409626),
    E = n(692969),
    f = n(301252),
    A = n(287809),
    h = n(860447),
    I = n(804630),
    p = n(742782);
function m(e) {
    let { resolvedActivity: t, presenceActivity: n, showHeader: r = !0 } = e,
        o = (0, E.A)({
            location: "UserActivityRow",
            applicationId: t.applicationId,
            source: _.GameProfileSources.UserProfile,
            sourceUserId: t.userId,
            trackEntryPointImpression: !0,
        }),
        u = null != n && !(0, d.A)(n) && null != n.party,
        A = null != t.state && t.state.length > 0 && !u;
    return (0, i.jsxs)("div", {
        className: p.ec,
        children: [
            r ? (0, i.jsx)(h.A, { children: (0, I._Q)(t.type) }) : null,
            (0, i.jsxs)("div", {
                className: p.Wh,
                children: [
                    null != o
                        ? (0, i.jsx)(a.D, {
                              className: p.XA,
                              onClick: o,
                              "aria-label": t.name,
                              children: (0, i.jsx)(I.Tf, { resolvedActivity: t }),
                          })
                        : (0, i.jsx)(I.Tf, { resolvedActivity: t }),
                    (0, i.jsx)("div", {
                        className: p.wt,
                        children: (0, i.jsxs)(a.D, {
                            className: null != o ? p.wv : void 0,
                            onClick: o,
                            children: [
                                (0, i.jsx)(s.D, {
                                    variant: "heading-xs/medium",
                                    color: "text-strong",
                                    className: p.DD,
                                    lineClamp: 1,
                                    children: t.name,
                                }),
                                null != t.details
                                    ? (0, i.jsx)(l.E, {
                                          variant: "body-xs/normal",
                                          color: "text-muted",
                                          lineClamp: 1,
                                          children: t.details,
                                      })
                                    : null,
                                A
                                    ? (0, i.jsx)(l.E, {
                                          variant: "body-xs/normal",
                                          color: "text-muted",
                                          lineClamp: 1,
                                          children: t.state,
                                      })
                                    : null,
                                null != n
                                    ? (0, i.jsxs)(c.mG, {
                                          location: c.N5.VOICE_USER_POPOUT,
                                          children: [
                                              (0, i.jsx)(f.QA, { activity: n }),
                                              (0, i.jsx)(f.cy, { activity: n }),
                                              (0, i.jsx)(f.Rq, { activity: n }),
                                          ],
                                      })
                                    : null,
                            ],
                        }),
                    }),
                ],
            }),
        ],
    });
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let {
                    channel: t,
                    presenceActivity: n,
                    userId: a,
                    embeddedApp: s,
                    applicationStream: l,
                    onAction: d,
                    showHeader: c = !0,
                    buttonVariant: _ = "primary",
                } = e,
                E = (0, r.bG)([A.default], () => (null != a ? A.default.getUser(a) : null), [a]);
            if (null == E) return null;
            let f = (0, I.Gf)(E.id, n, s);
            return (0, i.jsxs)("div", {
                children: [
                    f.isSpotify
                        ? (0, i.jsx)(I.vP, { resolvedActivity: f, showHeader: c })
                        : (0, i.jsx)(m, { resolvedActivity: f, presenceActivity: n, showHeader: c }),
                    (0, i.jsx)(u.A, {
                        type: null != l ? o.M.STREAM_PREVIEW : o.M.VOICE_CHANNEL,
                        activity: n,
                        embeddedActivity: s?.embeddedActivity,
                        applicationStream: l,
                        user: E,
                        guildId: t?.guild_id,
                        channelId: t?.id,
                        buttonVariant: _,
                        onAction: d,
                    }),
                ],
            });
        },
    },
);
