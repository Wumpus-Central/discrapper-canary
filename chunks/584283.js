(n.d(t, { P0: () => eT, em: () => eC }), n(321073));
var i = n(477900),
    l = n(582128),
    a = n(503698),
    r = n.n(a),
    o = n(350835),
    s = n(855986),
    c = n(834730),
    d = n(138175),
    u = n(192308),
    m = n(456060),
    p = n(793574),
    g = n(688810),
    A = n(572211),
    I = n(354287),
    h = n(112150),
    f = n(616356),
    y = n(495867),
    x = n(486020),
    v = n(723702),
    E = n(485045),
    C = n(762644),
    T = n(221486),
    N = n(768349),
    S = n(542443),
    j = n(146587);
function b(e) {
    let { currentUserId: t, message: l, application: a, channel: r, analyticsLocations: o, onView: c } = e,
        { staticBannerSrc: d, videoBannerSrc: b, bannerAspectRatio: _ } = (0, h.f)(a),
        R = x.Ay.getApplicationIconURL({ id: a.id, icon: a.icon }),
        k = (0, T.i)(a),
        O = (0, s.bG)([f.A], () => f.A.getCurrentUserActiveStream()),
        L = (0, s.bG)([y.A], () => y.A.getChannelId()),
        P = (0, C.A)(l.id),
        M = (0, i.jsx)(i.Fragment, { children: (0, m.uk)(l, r, t) }),
        { analyticsLocations: U } = (0, g.Ay)(o, p.A.REQUEST_TO_STREAM_INVITE_EMBED),
        D = (0, E.W)({ location: "RequestToStreamInviteEmbed" }),
        G = D ? j.intl.string(S.default.K0spYL) : j.intl.string(S.default["5+172e"]),
        B = !1;
    return (
        P
            ? ((G = j.intl.string(S.default.u4QmWl)), (B = !0))
            : null != O
              ? ((G = j.intl.string(S.default.P0wwmM)), (B = !0))
              : L !== r.id
                ? ((G = j.intl.string(S.default.qRXats)), (B = !0))
                : null == k && ((G = j.intl.string(S.default["43zohO"])), (B = !0)),
        (0, i.jsx)(A.h, {
            header: j.intl.string(S.default.nAyuPp),
            title: a.name,
            staticBannerSrc: d,
            videoBannerSrc: b,
            bannerAspectRatio: _,
            iconSrc: R ?? void 0,
            info: M,
            actions:
                l.author.id === t
                    ? []
                    : [
                          {
                              label: G,
                              trackingArea: I.kY.STREAM,
                              disabled: B,
                              onClick: () => {
                                  null != k &&
                                      ((0, v.uF)() && !D
                                          ? (0, T.X)(k, U)
                                          : (0, u.mM)(async () => {
                                                let { default: e } = await Promise.all([
                                                    n.e(249169),
                                                    n.e(329391),
                                                    n.e(504026),
                                                    n.e(498552),
                                                    n.e(236946),
                                                    n.e(944801),
                                                    n.e(338601),
                                                    n.e(124916),
                                                    n.e(944727),
                                                    n.e(943371),
                                                    n.e(203955),
                                                    n.e(725241),
                                                    n.e(473610),
                                                    n.e(708616),
                                                    n.e(867930),
                                                    n.e(352435),
                                                    n.e(191782),
                                                    n.e(190088),
                                                ]).then(n.bind(n, 235233));
                                                return (t) =>
                                                    (0, i.jsx)(e, { ...t, sourcePID: k?.pid, analyticsLocations: U });
                                            }));
                              },
                          },
                      ],
            trackingConfig: {
                id: a.id,
                linkType: N.J.REQUEST_TO_STREAM,
                guildId: r.guild_id,
                channelId: r.id,
                messageId: l.id,
                onView: c,
                isDeadEnd: P,
                analyticsLocations: U,
            },
        })
    );
}
var _ = n(666176),
    R = n(46653),
    k = n(629016),
    O = n(491009),
    L = n(290863),
    P = n(894768),
    M = n(287809),
    U = n(454292),
    D = n(628289),
    G = n(125017),
    B = n(104171),
    V = n(414499),
    w = n(359800),
    J = n(660298),
    Y = n(574660),
    z = n(409626),
    H = n(692969),
    W = n(928550),
    F = n(913659),
    q = n(659051),
    $ = n(359549),
    X = n(835517),
    Z = n(73153),
    K = n(635377);
let Q = new (n.n(K)())({ max: 500 });
class ee extends s.Ay.Store {
    static displayName = "MessageActivityInviteCoverImageStore";
    getCoverImageURL(e) {
        let { messageId: t } = e;
        return Q.get(t);
    }
}
let et = new ee(Z.h, {
    SET_MESSAGE_ACTIVITY_INVITE_COVER_IMAGE_URL: function (e) {
        let { messageId: t, coverImageURL: n } = e;
        if (Q.get(t) === n) return !1;
        Q.set(t, n);
    },
});
var en = n(939249),
    ei = n(273626),
    el = n(823545),
    ea = n(596344),
    er = n(652215),
    eo = n(878831),
    es = n(657167);
function ec(e) {
    let { applicationName: t, iconSrc: n, viewAction: l, trackingConfig: a } = e,
        { primaryColor: r, secondaryColor: o } = (0, el.A)(n),
        s = `linear-gradient(45deg, ${r}, ${o})`,
        d = (0, I.DC)(a),
        u = (0, i.jsx)(c.E, { variant: "body-sm/semibold", color: "none", children: t }),
        m = null == l ? u : (0, i.jsx)(en.D, { onClick: l, className: es.Qi, children: u });
    return (0, i.jsxs)("div", {
        ref: d,
        className: es.Xy,
        style: { background: s },
        children: [
            (0, i.jsx)(c.E, {
                variant: "body-xs/semibold",
                color: "none",
                className: es.xn,
                children: j.intl.string(j.t.pkq6Vq),
            }),
            (0, i.jsxs)("div", {
                className: es.fi,
                children: [
                    null != n ? (0, i.jsx)("img", { className: es.V$, src: n, alt: "" }) : null,
                    (0, i.jsxs)("div", {
                        className: es.Cr,
                        children: [
                            m,
                            (0, i.jsx)(c.E, {
                                variant: "body-xs/normal",
                                color: "none",
                                className: es.Jl,
                                children: j.intl.string(j.t["Sq/E1I"]),
                            }),
                        ],
                    }),
                ],
            }),
        ],
    });
}
function ed(e) {
    let {
            message: t,
            application: n,
            applicationName: a,
            channel: r,
            header: o,
            currentUserId: d,
            launchableAppId: u,
            tryWithGdnAction: p,
            staticBannerSrc: g,
            hideBanner: h = !1,
            onClickContent: f,
            iconSrc: y,
            onView: x,
            presenceActivity: v,
            analyticsLocations: E,
        } = e,
        C = (0, s.bG)([ea.A], () => ea.A.getMessages(r.id)),
        T = l.useMemo(() => {
            var e, i;
            let l = [];
            return (null != u
                ? (l = [
                      {
                          label: j.intl.string(j.t["s+J8Dl"]),
                          trackingArea: I.kY.PLAY,
                          isDeadEnd: !0,
                          onClick: () => {
                              ei.A.launch({ applicationId: u });
                          },
                      },
                  ])
                : null != p && (l = [p]),
            l.length > 0 &&
                ((e = t.id),
                (i = n.id),
                C.hasAnyAfter(
                    e,
                    (e) =>
                        null != e.activity &&
                        e.application?.id === i &&
                        e.activity.type === er.xL.JOIN &&
                        !(0, q.A)(v, e, i),
                    25,
                )))
                ? []
                : l;
        }, [u, p, C, v, n.id, t.id]),
        S = T.some((e) => e.trackingArea === I.kY.CLOUD_PLAY);
    (0, eo.A)(S, E);
    let b = T.length > 0,
        _ = l.useMemo(
            () =>
                (0, i.jsx)(c.E, {
                    variant: "body-xs/medium",
                    className: es.h_,
                    color: "none",
                    lineClamp: 3,
                    children: (0, m.BE)(t, a, r, d, b),
                }),
            [t, a, r, d, b],
        ),
        R = {
            id: n.id,
            linkType: N.J.RICH_PRESENCE_INVITE,
            onView: x,
            referrerId: t.author.id,
            guildId: r.guild_id,
            channelId: t.channel_id,
            messageId: t.id,
            isDeadEnd: !0,
            appEmbedState: N.f.DEAD,
        };
    return 0 === T.length
        ? (0, i.jsx)(ec, { applicationName: a, iconSrc: y, viewAction: f, trackingConfig: R })
        : (0, i.jsx)(A.h, {
              header: o,
              title: a,
              staticBannerSrc: g,
              hideBanner: h,
              onClickBanner: f,
              bannerAspectRatio: A.u.ACTIVITY,
              iconSrc: y ?? void 0,
              info: _,
              actions: T,
              primaryActionFirst: !0,
              onClickContent: f,
              trackingConfig: R,
          });
}
var eu = n(915092);
function em(e) {
    var t, n;
    let a,
        {
            analyticsLocations: r,
            application: o,
            channel: c,
            currentUserId: d,
            currentUserPresenceActivity: u,
            hideParty: p,
            hideBanner: g,
            message: A,
            onView: h,
            partyStatusElement: f,
            presenceActivity: y,
        } = e,
        v = o.isEmbedded,
        { iconSrc: E, name: C } = (function (e, t) {
            let { bot: n } = t;
            return {
                iconSrc:
                    (e.activity?.icon_override != null ? (0, F.uD)(t.id, e.activity?.icon_override) : null) ??
                    x.Ay.getApplicationIconURL({ id: t.id, icon: t.icon, bot: n }),
                name: e.activity?.name_override ?? t.name,
            };
        })(A, o),
        T =
            ((e) => {
                let { messageId: t, presenceActivity: n, application: i } = e,
                    { cachedImageURL: a, imageURL: r } = (0, s.cf)(
                        [et],
                        () =>
                            (function (e) {
                                let { messageId: t, presenceActivity: n, application: i } = e,
                                    l = et.getCoverImageURL({ messageId: t });
                                if (null === l) return { cachedImageURL: null, imageURL: null };
                                let a = 600 * (0, X.A)(),
                                    r =
                                        (n?.assets?.invite_cover_image != null
                                            ? (0, F.uD)(n.application_id, n.assets.invite_cover_image, a)
                                            : null) ??
                                        l ??
                                        i.getCoverImageURL(a) ??
                                        null;
                                return { cachedImageURL: l, imageURL: r };
                            })({ messageId: t, presenceActivity: n, application: i }),
                        [t, n, i],
                    );
                return (
                    l.useEffect(() => {
                        a !== r &&
                            (function (e) {
                                let { messageId: t, coverImageURL: n } = e;
                                Z.h.dispatch({
                                    type: "SET_MESSAGE_ACTIVITY_INVITE_COVER_IMAGE_URL",
                                    messageId: t,
                                    coverImageURL: n,
                                });
                            })({ messageId: t, coverImageURL: r });
                    }, [a, r, t]),
                    r
                );
            })({ messageId: A.id, presenceActivity: y, application: o }) ?? void 0,
        { openGameProfileModal: N, launchableAppId: S } =
            ((t = o.id),
            (n = A.author.id),
            (a = (0, W.dB)(t)),
            {
                openGameProfileModal: (0, H.A)({
                    location: "Rich Presence Activity Invite Embed",
                    applicationId: t,
                    source: z.GameProfileSources.Embed,
                    trackEntryPointImpression: !0,
                    sourceUserId: n,
                }),
                launchableAppId: a,
            }),
        b = (0, $.Ay)({ application: o, analyticsLocations: r }),
        _ = l.useMemo(() => {
            if (null != b)
                return {
                    label: j.intl.string(j.t["jaYS/h"]),
                    icon: V.CloudIcon,
                    trackingArea: I.kY.CLOUD_PLAY,
                    onClick: b,
                };
        }, [b]),
        R = (0, Y.F)(o),
        k = l.useMemo(() => (null != N ? N : null != R && v ? R : void 0), [v, N, R]),
        { canStartAuthorization: O, hasAlreadyLinked: L, startAuthorization: P } = (0, J.RD)(o),
        M = (0, w.z)(P, L),
        U = !(0, q.A)(y, A, o.id),
        D = (0, m.n$)(C, A.activity?.type, U);
    return U
        ? (0, i.jsx)(ed, {
              message: A,
              application: o,
              applicationName: C,
              channel: c,
              header: D,
              currentUserId: d,
              launchableAppId: S,
              tryWithGdnAction: _,
              staticBannerSrc: T,
              hideBanner: g,
              onClickContent: k,
              iconSrc: E,
              onView: h,
              presenceActivity: y,
              analyticsLocations: r,
          })
        : (0, i.jsx)(eu.A, {
              message: A,
              application: o,
              applicationName: C,
              channel: c,
              header: D,
              currentUserId: d,
              isEmbeddedApplication: v,
              tryWithGdnAction: _,
              staticBannerSrc: T,
              hideBanner: g,
              onClickContent: k,
              iconSrc: E,
              onView: h,
              presenceActivity: y,
              currentUserPresenceActivity: u,
              hideParty: p,
              partyStatusElement: f,
              analyticsLocations: r,
              canPromptAuth: O && !L,
              startAuthorization: M,
          });
}
var ep = n(172710);
function eg(e) {
    let { application: t, message: n, header: a, onClickContent: r, onView: o, guildId: s } = e,
        d = l.useMemo(
            () =>
                (0, i.jsx)(c.E, {
                    variant: "body-xs/medium",
                    className: es.h_,
                    color: "none",
                    lineClamp: 1,
                    children: j.intl.string(j.t["84qx9r"]),
                }),
            [],
        );
    return (0, i.jsx)(A.h, {
        header: a,
        title: t.name,
        iconSrc: _.HT.getWhiteIconURL(),
        info: d,
        onClickContent: r,
        trackingConfig: {
            id: t.id,
            linkType: N.J.RICH_PRESENCE_INVITE,
            onView: o,
            referrerId: n.author.id,
            guildId: s,
            channelId: n.channel_id,
            messageId: n.id,
            isDeadEnd: !0,
        },
    });
}
var eA = n(432017),
    eI = n(693879),
    eh = n(353411);
n(487887);
var ef = n(206589);
function ey(e) {
    var t;
    let {
            application: n,
            message: a,
            header: r,
            presenceActivity: o,
            hideParty: s,
            partyStatusElement: d,
            currentUserPresenceActivity: u,
            onClickContent: m,
            onView: p,
            guildId: g,
        } = e,
        h = (0, ef.w)(u, o),
        f = (0, eh.Gq)(o, a.author, "Invite Embed"),
        y = l.useMemo(() => {
            let e = [];
            return (
                h ||
                    e.push({
                        label: f.label ?? j.intl.string(j.t.VJlc0S),
                        trackingArea: I.kY.SYNC,
                        onClick: () => {
                            f.onClick();
                        },
                        disabled: f.disabled,
                        disabledReason: f.disabled ? f.tooltip : void 0,
                    }),
                e
            );
        }, [h, f]),
        x =
            null != o && null != o.details && null != o.state
                ? j.intl.formatToPlainString(j.t.JCvHtx, { track: o.details, artist: o.state })
                : n.name,
        v = o?.timestamps?.start ?? o?.created_at,
        E = l.useMemo(
            () =>
                null != v
                    ? (0, i.jsxs)("div", {
                          className: es.Ym,
                          children: [
                              (0, i.jsx)(eA.MusicIcon, { size: "xxs", color: "currentColor" }),
                              (0, i.jsx)(eI.z, {
                                  entry: { start: v, end: o?.timestamps?.end },
                                  textColor: "currentColor",
                                  textTabularNumbers: !1,
                              }),
                          ],
                      })
                    : null,
            [v, o?.timestamps?.end],
        ),
        C = l.useMemo(
            () =>
                (0, i.jsxs)("div", {
                    className: es.pq,
                    children: [
                        (0, i.jsx)(c.E, {
                            variant: "body-xs/normal",
                            className: es.dS,
                            color: "none",
                            lineClamp: 1,
                            children: E,
                        }),
                        s ? null : d,
                    ],
                }),
            [E, s, d],
        );
    return (0, i.jsx)(A.h, {
        header: r,
        title: x,
        iconSrc:
            ((t = n.id),
            (null == o || null == o.assets || null == o.assets.large_image
                ? null
                : (0, F.uD)(t, o.assets.large_image, [160, 160])) ?? void 0),
        info: C,
        actions: y,
        onClickContent: m,
        trackingConfig: {
            id: n.id,
            linkType: N.J.RICH_PRESENCE_INVITE,
            onView: p,
            referrerId: a.author.id,
            guildId: g,
            channelId: a.channel_id,
            messageId: a.id,
        },
    });
}
function ex(e) {
    let {
            application: t,
            currentUserPresenceActivity: n,
            hideParty: a,
            message: r,
            onView: o,
            partyStatusElement: s,
            presenceActivity: c,
            guildId: d,
        } = e,
        u = !(0, q.A)(c, r, t.id),
        p = (0, m.n$)(t.name, r.activity?.type, u),
        g = l.useMemo(() => {
            if (null != c) return () => (0, ep.Mp)(c);
        }, [c]);
    return u
        ? (0, i.jsx)(eg, { application: t, message: r, header: p, onClickContent: g, onView: o, guildId: d })
        : (0, i.jsx)(ey, {
              application: t,
              message: r,
              header: p,
              presenceActivity: c,
              hideParty: a,
              partyStatusElement: s,
              currentUserPresenceActivity: n,
              onClickContent: g,
              onView: o,
              guildId: d,
          });
}
var ev = n(272984);
function eE(e) {
    let {
            partyMembers: t,
            partySize: n,
            maxPartySize: l,
            guildId: a,
            activityActionType: o,
            maxAvatars: s = 8,
            className: d,
            textLineClamp: u,
        } = e,
        p = Math.max(n, t.length),
        g = (0, m.SJ)({ maxPartySize: l, partySize: p, activityActionType: o }),
        A = [...t],
        I = s < 8;
    for (; A.length < n && (I || A.length < 8);) A.push(B.mt);
    for (; !I && A.length < l && A.length < 8;) A.push(null);
    return (0, i.jsxs)("div", {
        className: r()(es.UF, d),
        children: [
            A.length > 0 &&
                (0, i.jsx)(B.Ay, {
                    guildId: a,
                    users: A,
                    max: l > 0 ? Math.min(l, s) : s,
                    size: B.DN.SIZE_16,
                    dimEmptyUsers: !0,
                    avatarBackground: !0,
                }),
            (0, i.jsx)(c.E, { variant: "body-xs/medium", color: "none", lineClamp: u, children: g }),
        ],
    });
}
function eC(e) {
    let { presenceActivity: t, channel: n, activityActionType: a, maxAvatars: r, className: o, textLineClamp: c } = e,
        d = (0, s.yK)([k.A], () => (null == t || null == t.party ? [] : Array.from(k.A.getParty(t.party.id) ?? [])), [
            t,
        ]),
        { partySize: u, maxPartySize: m } = (0, G._)(t),
        p = l.useMemo(
            () =>
                d.map((e) => {
                    let t = M.default.getUser(e);
                    return null != t ? t : B.mt;
                }),
            [d],
        );
    return l.useMemo(
        () =>
            (0, i.jsx)(eE, {
                partyMembers: p,
                partySize: u,
                maxPartySize: m,
                guildId: n.guild_id,
                activityActionType: a,
                maxAvatars: r,
                className: o,
                textLineClamp: c,
            }),
        [p, u, m, n.guild_id, a, r, o, c],
    );
}
function eT(e) {
    let { analyticsLocations: t, app: n, channel: l, message: a, hideParty: r, hideBanner: c, onView: u } = e,
        m = (0, d.b)(n),
        p = (0, s.bG)([R.default], () => R.default.getId()),
        g = (0, s.bG)(
            [L.A],
            () => {
                if (null == a.application) return L.A.findActivity(a.author.id, (e) => e.type === o.$.LISTENING);
                {
                    let e = a.author.id;
                    return (
                        (0, D.v)(a) && (e = e === p && l.isPrivate() ? l.getRecipientId() : p),
                        L.A.getApplicationActivity(e, a.application.id)
                    );
                }
            },
            [a, l, p],
        ),
        A = (0, s.bG)([O.A, P.A], () => (0, U.A)(O.A, P.A, m.id), [m.id]),
        I = eC({ presenceActivity: g, channel: l, activityActionType: a.activity?.type });
    return (0, ev.pH)(g?.party?.id) || m.id === _.HT.id
        ? (0, i.jsx)(ex, {
              application: m,
              currentUserPresenceActivity: A,
              hideParty: r,
              message: a,
              onView: u,
              partyStatusElement: I,
              presenceActivity: g,
              guildId: l.guild_id,
          })
        : a.activity?.type === er.xL.STREAM_REQUEST
          ? (0, i.jsx)(b, { analyticsLocations: t, application: m, channel: l, currentUserId: p, message: a })
          : (0, i.jsx)(em, {
                analyticsLocations: t,
                application: m,
                channel: l,
                currentUserId: p,
                currentUserPresenceActivity: A,
                hideParty: r,
                hideBanner: c,
                message: a,
                onView: u,
                partyStatusElement: I,
                presenceActivity: g,
            });
}
