(n.d(t, { P0: () => eC, em: () => ev }), n(321073));
var i = n(477900),
    l = n(582128),
    s = n(350835),
    r = n(855986),
    a = n(834730),
    o = n(138175),
    d = n(192308),
    c = n(456060),
    u = n(793574),
    m = n(688810),
    h = n(572211),
    g = n(354287),
    p = n(112150),
    A = n(616356),
    x = n(495867),
    f = n(486020),
    I = n(723702),
    E = n(485045),
    v = n(762644),
    C = n(221486),
    _ = n(768349),
    j = n(902435),
    N = n(146587);
function y(e) {
    let { currentUserId: t, message: l, application: s, channel: a, analyticsLocations: o, onView: y } = e,
        { staticBannerSrc: b, videoBannerSrc: T, bannerAspectRatio: S } = (0, p.f)(s),
        k = f.Ay.getApplicationIconURL({ id: s.id, icon: s.icon }),
        R = (0, C.i)(s),
        M = (0, r.bG)([A.A], () => A.A.getCurrentUserActiveStream()),
        L = (0, r.bG)([x.A], () => x.A.getChannelId()),
        P = (0, v.A)(l.id),
        O = (0, i.jsx)(i.Fragment, { children: (0, c.uk)(l, a, t) }),
        { analyticsLocations: D } = (0, m.Ay)(o, u.A.REQUEST_TO_STREAM_INVITE_EMBED),
        G = (0, E.W)({ location: "RequestToStreamInviteEmbed" }),
        U = G ? N.intl.string(j.default.K0spYL) : N.intl.string(j.default["5+172e"]),
        w = !1;
    return (
        P
            ? ((U = N.intl.string(j.default.u4QmWl)), (w = !0))
            : null != M
              ? ((U = N.intl.string(j.default.P0wwmM)), (w = !0))
              : L !== a.id
                ? ((U = N.intl.string(j.default.qRXats)), (w = !0))
                : null == R && ((U = N.intl.string(j.default["43zohO"])), (w = !0)),
        (0, i.jsx)(h.h, {
            header: N.intl.string(j.default.nAyuPp),
            title: s.name,
            staticBannerSrc: b,
            videoBannerSrc: T,
            bannerAspectRatio: S,
            iconSrc: k ?? void 0,
            info: O,
            actions:
                l.author.id === t
                    ? []
                    : [
                          {
                              label: U,
                              trackingArea: g.kY.STREAM,
                              disabled: w,
                              onClick: () => {
                                  null != R &&
                                      ((0, I.uF)() && !G
                                          ? (0, C.X)(R, D)
                                          : (0, d.mM)(async () => {
                                                let { default: e } = await Promise.all([
                                                    n.e(249169),
                                                    n.e(329391),
                                                    n.e(218544),
                                                    n.e(130662),
                                                    n.e(498552),
                                                    n.e(944801),
                                                    n.e(236946),
                                                    n.e(338601),
                                                    n.e(124916),
                                                    n.e(944727),
                                                    n.e(943371),
                                                    n.e(54219),
                                                    n.e(725241),
                                                    n.e(235426),
                                                    n.e(343168),
                                                    n.e(867930),
                                                    n.e(352435),
                                                    n.e(191782),
                                                    n.e(190088),
                                                ]).then(n.bind(n, 235233));
                                                return (t) =>
                                                    (0, i.jsx)(e, { ...t, sourcePID: R?.pid, analyticsLocations: D });
                                            }));
                              },
                          },
                      ],
            trackingConfig: {
                id: s.id,
                linkType: _.J.REQUEST_TO_STREAM,
                guildId: a.guild_id,
                channelId: a.id,
                messageId: l.id,
                onView: y,
                isDeadEnd: P,
                analyticsLocations: D,
            },
        })
    );
}
var b = n(666176),
    T = n(46653),
    S = n(629016),
    k = n(491009),
    R = n(290863),
    M = n(894768),
    L = n(287809),
    P = n(454292),
    O = n(628289),
    D = n(125017),
    G = n(104171),
    U = n(414499),
    w = n(359800),
    B = n(660298),
    H = n(574660),
    V = n(409626),
    F = n(692969),
    Y = n(928550),
    z = n(913659),
    K = n(659051),
    W = n(359549),
    J = n(835517),
    Z = n(73153),
    X = n(635377);
let q = new (n.n(X)())({ max: 500 });
class $ extends r.Ay.Store {
    static displayName = "MessageActivityInviteCoverImageStore";
    getCoverImageURL(e) {
        let { messageId: t } = e;
        return q.get(t);
    }
}
let Q = new $(Z.h, {
    SET_MESSAGE_ACTIVITY_INVITE_COVER_IMAGE_URL: function (e) {
        let { messageId: t, coverImageURL: n } = e;
        if (q.get(t) === n) return !1;
        q.set(t, n);
    },
});
var ee = n(939249),
    et = n(273626),
    en = n(823545),
    ei = n(596344),
    el = n(652215),
    es = n(878831),
    er = n(657167);
function ea(e) {
    let { applicationName: t, iconSrc: n, viewAction: l, trackingConfig: s } = e,
        { primaryColor: r, secondaryColor: o } = (0, en.A)(n),
        d = `linear-gradient(45deg, ${r}, ${o})`,
        c = (0, g.DC)(s),
        u = (0, i.jsx)(a.E, { variant: "body-sm/semibold", color: "none", children: t }),
        m = null == l ? u : (0, i.jsx)(ee.D, { onClick: l, className: er.Qi, children: u });
    return (0, i.jsxs)("div", {
        ref: c,
        className: er.Xy,
        style: { background: d },
        children: [
            (0, i.jsx)(a.E, {
                variant: "body-xs/semibold",
                color: "none",
                className: er.xn,
                children: N.intl.string(N.t.pkq6Vq),
            }),
            (0, i.jsxs)("div", {
                className: er.fi,
                children: [
                    null != n ? (0, i.jsx)("img", { className: er.V$, src: n, alt: "" }) : null,
                    (0, i.jsxs)("div", {
                        className: er.Cr,
                        children: [
                            m,
                            (0, i.jsx)(a.E, {
                                variant: "body-xs/normal",
                                color: "none",
                                className: er.Jl,
                                children: N.intl.string(N.t["Sq/E1I"]),
                            }),
                        ],
                    }),
                ],
            }),
        ],
    });
}
function eo(e) {
    let {
            message: t,
            application: n,
            applicationName: s,
            channel: o,
            header: d,
            currentUserId: u,
            launchableAppId: m,
            tryWithGdnAction: p,
            staticBannerSrc: A,
            hideBanner: x = !1,
            onClickContent: f,
            iconSrc: I,
            onView: E,
            presenceActivity: v,
            analyticsLocations: C,
        } = e,
        j = (0, r.bG)([ei.A], () => ei.A.getMessages(o.id)),
        y = l.useMemo(() => {
            var e, i;
            let l = [];
            return (null != m
                ? (l = [
                      {
                          label: N.intl.string(N.t["s+J8Dl"]),
                          trackingArea: g.kY.PLAY,
                          isDeadEnd: !0,
                          onClick: () => {
                              et.A.launch({ applicationId: m });
                          },
                      },
                  ])
                : null != p && (l = [p]),
            l.length > 0 &&
                ((e = t.id),
                (i = n.id),
                j.hasAnyAfter(
                    e,
                    (e) =>
                        null != e.activity &&
                        e.application?.id === i &&
                        e.activity.type === el.xL.JOIN &&
                        !(0, K.A)(v, e, i),
                    25,
                )))
                ? []
                : l;
        }, [m, p, j, v, n.id, t.id]),
        b = y.some((e) => e.trackingArea === g.kY.CLOUD_PLAY);
    (0, es.A)(b, C);
    let T = y.length > 0,
        S = l.useMemo(
            () =>
                (0, i.jsx)(a.E, {
                    variant: "body-xs/medium",
                    className: er.h_,
                    color: "none",
                    lineClamp: 3,
                    children: (0, c.BE)(t, s, o, u, T),
                }),
            [t, s, o, u, T],
        ),
        k = {
            id: n.id,
            linkType: _.J.RICH_PRESENCE_INVITE,
            onView: E,
            referrerId: t.author.id,
            guildId: o.guild_id,
            channelId: t.channel_id,
            messageId: t.id,
            isDeadEnd: !0,
            appEmbedState: _.f.DEAD,
        };
    return 0 === y.length
        ? (0, i.jsx)(ea, { applicationName: s, iconSrc: I, viewAction: f, trackingConfig: k })
        : (0, i.jsx)(h.h, {
              header: d,
              title: s,
              staticBannerSrc: A,
              hideBanner: x,
              onClickBanner: f,
              bannerAspectRatio: h.u.ACTIVITY,
              iconSrc: I ?? void 0,
              info: S,
              actions: y,
              primaryActionFirst: !0,
              onClickContent: f,
              trackingConfig: k,
          });
}
var ed = n(915092);
function ec(e) {
    var t, n;
    let s,
        {
            analyticsLocations: a,
            application: o,
            channel: d,
            currentUserId: u,
            currentUserPresenceActivity: m,
            hideParty: h,
            hideBanner: p,
            message: A,
            onView: x,
            partyStatusElement: I,
            presenceActivity: E,
        } = e,
        v = o.isEmbedded,
        { iconSrc: C, name: _ } = (function (e, t) {
            let { bot: n } = t;
            return {
                iconSrc:
                    (e.activity?.icon_override != null ? (0, z.uD)(t.id, e.activity?.icon_override) : null) ??
                    f.Ay.getApplicationIconURL({ id: t.id, icon: t.icon, bot: n }),
                name: e.activity?.name_override ?? t.name,
            };
        })(A, o),
        j =
            ((e) => {
                let { messageId: t, presenceActivity: n, application: i } = e,
                    { cachedImageURL: s, imageURL: a } = (0, r.cf)(
                        [Q],
                        () =>
                            (function (e) {
                                let { messageId: t, presenceActivity: n, application: i } = e,
                                    l = Q.getCoverImageURL({ messageId: t });
                                if (null === l) return { cachedImageURL: null, imageURL: null };
                                let s = 600 * (0, J.A)(),
                                    r =
                                        (n?.assets?.invite_cover_image != null
                                            ? (0, z.uD)(n.application_id, n.assets.invite_cover_image, s)
                                            : null) ??
                                        l ??
                                        i.getCoverImageURL(s) ??
                                        null;
                                return { cachedImageURL: l, imageURL: r };
                            })({ messageId: t, presenceActivity: n, application: i }),
                        [t, n, i],
                    );
                return (
                    l.useEffect(() => {
                        s !== a &&
                            (function (e) {
                                let { messageId: t, coverImageURL: n } = e;
                                Z.h.dispatch({
                                    type: "SET_MESSAGE_ACTIVITY_INVITE_COVER_IMAGE_URL",
                                    messageId: t,
                                    coverImageURL: n,
                                });
                            })({ messageId: t, coverImageURL: a });
                    }, [s, a, t]),
                    a
                );
            })({ messageId: A.id, presenceActivity: E, application: o }) ?? void 0,
        { openGameProfileModal: y, launchableAppId: b } =
            ((t = o.id),
            (n = A.author.id),
            (s = (0, Y.dB)(t)),
            {
                openGameProfileModal: (0, F.A)({
                    location: "Rich Presence Activity Invite Embed",
                    applicationId: t,
                    source: V.GameProfileSources.Embed,
                    trackEntryPointImpression: !0,
                    sourceUserId: n,
                }),
                launchableAppId: s,
            }),
        T = (0, W.Ay)({ application: o, analyticsLocations: a }),
        S = l.useMemo(() => {
            if (null != T)
                return {
                    label: N.intl.string(N.t["jaYS/h"]),
                    icon: U.CloudIcon,
                    trackingArea: g.kY.CLOUD_PLAY,
                    onClick: T,
                };
        }, [T]),
        k = (0, H.F)(o),
        R = l.useMemo(() => (null != y ? y : null != k && v ? k : void 0), [v, y, k]),
        { canStartAuthorization: M, hasAlreadyLinked: L, startAuthorization: P } = (0, B.RD)(o),
        O = (0, w.z)(P, L),
        D = !(0, K.A)(E, A, o.id),
        G = (0, c.n$)(_, A.activity?.type, D);
    return D
        ? (0, i.jsx)(eo, {
              message: A,
              application: o,
              applicationName: _,
              channel: d,
              header: G,
              currentUserId: u,
              launchableAppId: b,
              tryWithGdnAction: S,
              staticBannerSrc: j,
              hideBanner: p,
              onClickContent: R,
              iconSrc: C,
              onView: x,
              presenceActivity: E,
              analyticsLocations: a,
          })
        : (0, i.jsx)(ed.A, {
              message: A,
              application: o,
              applicationName: _,
              channel: d,
              header: G,
              currentUserId: u,
              isEmbeddedApplication: v,
              tryWithGdnAction: S,
              staticBannerSrc: j,
              hideBanner: p,
              onClickContent: R,
              iconSrc: C,
              onView: x,
              presenceActivity: E,
              currentUserPresenceActivity: m,
              hideParty: h,
              partyStatusElement: I,
              analyticsLocations: a,
              canPromptAuth: M && !L,
              startAuthorization: O,
          });
}
var eu = n(172710);
function em(e) {
    let { application: t, message: n, header: s, onClickContent: r, onView: o, guildId: d } = e,
        c = l.useMemo(
            () =>
                (0, i.jsx)(a.E, {
                    variant: "body-xs/medium",
                    className: er.h_,
                    color: "none",
                    lineClamp: 1,
                    children: N.intl.string(N.t["84qx9r"]),
                }),
            [],
        );
    return (0, i.jsx)(h.h, {
        header: s,
        title: t.name,
        iconSrc: b.HT.getWhiteIconURL(),
        info: c,
        onClickContent: r,
        trackingConfig: {
            id: t.id,
            linkType: _.J.RICH_PRESENCE_INVITE,
            onView: o,
            referrerId: n.author.id,
            guildId: d,
            channelId: n.channel_id,
            messageId: n.id,
            isDeadEnd: !0,
        },
    });
}
var eh = n(432017),
    eg = n(693879),
    ep = n(353411);
n(487887);
var eA = n(206589);
function ex(e) {
    var t;
    let {
            application: n,
            message: s,
            header: r,
            presenceActivity: o,
            hideParty: d,
            partyStatusElement: c,
            currentUserPresenceActivity: u,
            onClickContent: m,
            onView: p,
            guildId: A,
        } = e,
        x = (0, eA.w)(u, o),
        f = (0, ep.Gq)(o, s.author, "Invite Embed"),
        I = l.useMemo(() => {
            let e = [];
            return (
                x ||
                    e.push({
                        label: f.label ?? N.intl.string(N.t.VJlc0S),
                        trackingArea: g.kY.SYNC,
                        onClick: () => {
                            f.onClick();
                        },
                        disabled: f.disabled,
                        disabledReason: f.disabled ? f.tooltip : void 0,
                    }),
                e
            );
        }, [x, f]),
        E =
            null != o && null != o.details && null != o.state
                ? N.intl.formatToPlainString(N.t.JCvHtx, { track: o.details, artist: o.state })
                : n.name,
        v = o?.timestamps?.start ?? o?.created_at,
        C = l.useMemo(
            () =>
                null != v
                    ? (0, i.jsxs)("div", {
                          className: er.Ym,
                          children: [
                              (0, i.jsx)(eh.MusicIcon, { size: "xxs", color: "currentColor" }),
                              (0, i.jsx)(eg.z, {
                                  entry: { start: v, end: o?.timestamps?.end },
                                  textColor: "currentColor",
                                  textTabularNumbers: !1,
                              }),
                          ],
                      })
                    : null,
            [v, o?.timestamps?.end],
        ),
        j = l.useMemo(
            () =>
                (0, i.jsxs)("div", {
                    className: er.pq,
                    children: [
                        (0, i.jsx)(a.E, {
                            variant: "body-xs/normal",
                            className: er.dS,
                            color: "none",
                            lineClamp: 1,
                            children: C,
                        }),
                        d ? null : c,
                    ],
                }),
            [C, d, c],
        );
    return (0, i.jsx)(h.h, {
        header: r,
        title: E,
        iconSrc:
            ((t = n.id),
            (null == o || null == o.assets || null == o.assets.large_image
                ? null
                : (0, z.uD)(t, o.assets.large_image, [160, 160])) ?? void 0),
        info: j,
        actions: I,
        onClickContent: m,
        trackingConfig: {
            id: n.id,
            linkType: _.J.RICH_PRESENCE_INVITE,
            onView: p,
            referrerId: s.author.id,
            guildId: A,
            channelId: s.channel_id,
            messageId: s.id,
        },
    });
}
function ef(e) {
    let {
            application: t,
            currentUserPresenceActivity: n,
            hideParty: s,
            message: r,
            onView: a,
            partyStatusElement: o,
            presenceActivity: d,
            guildId: u,
        } = e,
        m = !(0, K.A)(d, r, t.id),
        h = (0, c.n$)(t.name, r.activity?.type, m),
        g = l.useMemo(() => {
            if (null != d) return () => (0, eu.Mp)(d);
        }, [d]);
    return m
        ? (0, i.jsx)(em, { application: t, message: r, header: h, onClickContent: g, onView: a, guildId: u })
        : (0, i.jsx)(ex, {
              application: t,
              message: r,
              header: h,
              presenceActivity: d,
              hideParty: s,
              partyStatusElement: o,
              currentUserPresenceActivity: n,
              onClickContent: g,
              onView: a,
              guildId: u,
          });
}
var eI = n(272984);
function eE(e) {
    let { partyMembers: t, partySize: n, maxPartySize: l, guildId: s, activityActionType: r } = e,
        o = Math.max(n, t.length),
        d = (0, c.SJ)({ maxPartySize: l, partySize: o, activityActionType: r }),
        u = [...t];
    for (; u.length < n && u.length < 8;) u.push(G.mt);
    for (; u.length < l && u.length < 8;) u.push(null);
    return (0, i.jsxs)("div", {
        className: er.UF,
        children: [
            u.length > 0 &&
                (0, i.jsx)(G.Ay, {
                    guildId: s,
                    users: u,
                    max: l > 0 ? Math.min(l, 8) : 8,
                    size: G.DN.SIZE_16,
                    dimEmptyUsers: !0,
                    avatarBackground: !0,
                }),
            (0, i.jsx)(a.E, { variant: "body-xs/medium", color: "none", children: d }),
        ],
    });
}
function ev(e) {
    let { presenceActivity: t, channel: n, activityActionType: s } = e,
        a = (0, r.yK)([S.A], () => (null == t || null == t.party ? [] : Array.from(S.A.getParty(t.party.id) ?? [])), [
            t,
        ]),
        { partySize: o, maxPartySize: d } = (0, D._)(t),
        c = l.useMemo(
            () =>
                a.map((e) => {
                    let t = L.default.getUser(e);
                    return null != t ? t : G.mt;
                }),
            [a],
        );
    return l.useMemo(
        () =>
            (0, i.jsx)(eE, {
                partyMembers: c,
                partySize: o,
                maxPartySize: d,
                guildId: n.guild_id,
                activityActionType: s,
            }),
        [c, o, d, n.guild_id, s],
    );
}
function eC(e) {
    let { analyticsLocations: t, app: n, channel: l, message: a, hideParty: d, hideBanner: c, onView: u } = e,
        m = (0, o.b)(n),
        h = (0, r.bG)([T.default], () => T.default.getId()),
        g = (0, r.bG)(
            [R.A],
            () => {
                if (null == a.application) return R.A.findActivity(a.author.id, (e) => e.type === s.$.LISTENING);
                {
                    let e = a.author.id;
                    return (
                        (0, O.v)(a) && (e = e === h && l.isPrivate() ? l.getRecipientId() : h),
                        R.A.getApplicationActivity(e, a.application.id)
                    );
                }
            },
            [a, l, h],
        ),
        p = (0, r.bG)([k.A, M.A], () => (0, P.A)(k.A, M.A, m.id), [m.id]),
        A = ev({ presenceActivity: g, channel: l, activityActionType: a.activity?.type });
    return (0, eI.pH)(g?.party?.id) || m.id === b.HT.id
        ? (0, i.jsx)(ef, {
              application: m,
              currentUserPresenceActivity: p,
              hideParty: d,
              message: a,
              onView: u,
              partyStatusElement: A,
              presenceActivity: g,
              guildId: l.guild_id,
          })
        : a.activity?.type === el.xL.STREAM_REQUEST
          ? (0, i.jsx)(y, { analyticsLocations: t, application: m, channel: l, currentUserId: h, message: a })
          : (0, i.jsx)(ec, {
                analyticsLocations: t,
                application: m,
                channel: l,
                currentUserId: h,
                currentUserPresenceActivity: p,
                hideParty: d,
                hideBanner: c,
                message: a,
                onView: u,
                partyStatusElement: A,
                presenceActivity: g,
            });
}
