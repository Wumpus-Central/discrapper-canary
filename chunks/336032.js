(n.d(t, { iV: () => c6, OC: () => c9, Ay: () => c4 }), n(938796));
var i,
    l,
    s = n(477900),
    r = n(582128),
    a = n(503698),
    o = n.n(a),
    d = n(448761),
    c = n(665260),
    u = n(855986),
    m = n(52133),
    h = n(192308),
    g = n(640238),
    p = n(834730),
    A = n(966608),
    f = n(793574),
    x = n(688810),
    I = n(735991);
(n(321073), n(134528), n(947204));
var E = n(485845),
    v = n(379834),
    C = n(836480),
    _ = n(825860),
    j = n(950305),
    N = n(273626),
    y = n(361926),
    b = n(583846),
    T = n(366430),
    S = n(205184),
    R = n(773669),
    k = n(46653),
    L = n(734057),
    M = n(994500),
    P = n(967198),
    D = n(287809),
    O = n(486020),
    G = n(48726),
    U = n(725606),
    w = n(572211),
    B = n(350835),
    H = n(500060),
    F = n(432017),
    V = n(687966),
    K = n(104171),
    z = n(146587),
    W = n(852575);
function Y(e) {
    let { activityUsers: t, guildId: n, activityText: i } = e;
    return (0, s.jsxs)("div", {
        className: W.i,
        children: [
            (0, s.jsx)(K.Ay, { guildId: n, users: t, max: 6, size: K.DN.SIZE_16 }),
            (0, s.jsx)(p.E, { variant: "body-xs/normal", color: "none", children: i }),
        ],
    });
}
var Z = n(354287),
    X = n(138175),
    q = n(112150),
    J = n(574660),
    $ = n(768349),
    Q = n(113732);
function ee(e) {
    let {
            app: t,
            linkType: n,
            activityCustomId: i,
            activityReferrerId: l,
            activityChannelId: a,
            message: o,
            onView: d,
        } = e,
        { name: c, bot: m } = (t = (0, X.b)(t)),
        h = m?.id,
        g = (0, I.Z$)(t),
        p = O.Ay.getApplicationIconURL({ id: t.id, icon: t.icon, bot: m }),
        { staticBannerSrc: A, videoBannerSrc: E, bannerAspectRatio: v } = (0, q.f)(t),
        C = (0, u.bG)([k.default], () => l ?? k.default.getId(), [l]),
        { analyticsLocations: _ } = (0, x.Ay)(f.A.APP_MESSAGE_EMBED),
        { currentChannelId: j, instanceId: b, isCurrentlyInInstance: S, canLaunchInChannel: R } = (0, U.w)(t.id),
        M = (0, y.Vr)({ context: { type: "contextless" }, applicationId: t.id, botUserId: m?.id }),
        P = null != h && g && M,
        D = R && g,
        G = (0, T.U4)(t),
        B = (0, J.F)(t),
        H = (0, J.t)(t),
        F = r.useMemo(() => {
            let e = [];
            function n(e) {
                N.A.launch({
                    applicationId: t.id,
                    channelId: e,
                    fromLink: !0,
                    linkChannelId: a,
                    customId: i,
                    referrerId: C,
                    analyticsLocations: _,
                });
            }
            return (
                g || G
                    ? G
                        ? e.push({
                              label: z.intl.string(z.t.RscU7I),
                              trackingArea: Z.kY.PLAY,
                              onClick() {
                                  n(null);
                              },
                          })
                        : (D &&
                              e.push({
                                  label:
                                      null == b
                                          ? z.intl.string(z.t.RscU7I)
                                          : S
                                            ? z.intl.string(z.t.DPfdsq)
                                            : z.intl.string(z.t.sqe0hj),
                                  trackingArea: Z.kY.PLAY,
                                  onClick() {
                                      n(j);
                                  },
                                  disabled: S,
                              }),
                          !D &&
                              P &&
                              e.push({
                                  label: z.intl.string(z.t.JeK1Wg),
                                  trackingArea: Z.kY.PLAY,
                                  onClick() {
                                      n(null);
                                  },
                              }))
                    : null != H && e.push(H),
                e
            );
        }, [g, H, G, t, D, P, b, S, j, i, a, C, _]),
        V = g ? (0, s.jsx)(en, { app: t }) : (0, s.jsx)(et, { app: t });
    return (0, s.jsx)(w.h, {
        title: c,
        staticBannerSrc: A,
        videoBannerSrc: E,
        onClickBanner: B,
        bannerAspectRatio: v,
        iconSrc: p,
        info: V,
        actions: F,
        onClickContent: B,
        trackingConfig: {
            id: t.id,
            linkType: n,
            referrerId: C,
            activityCustomId: i,
            onView: d,
            guildId: L.A.getChannel(o.channel_id)?.guild_id,
            channelId: o.channel_id,
            messageId: o.id,
        },
    });
}
function et(e) {
    let { app: t } = e,
        n = (0, G.A)(t) && null != t.integrationTypesConfig && E.b.GUILD_INSTALL in t.integrationTypesConfig,
        i = (0, u.bG)([R.default], () => R.default.locale, []),
        l = r.useMemo(() => {
            if (!n) return null;
            let e = new Intl.NumberFormat(i, { notation: "compact", compactDisplay: "short" }),
                l = t.directoryEntry?.guild_count ?? 0;
            return 0 === l ? null : z.intl.format(z.t["6IW6Wi"], { guildCount: e.format(l) });
        }, [t.directoryEntry?.guild_count, n, i]),
        a = t.categories?.at(0)?.name;
    return (0, s.jsxs)(s.Fragment, {
        children: [
            null != a && (0, s.jsx)(p.E, { variant: "body-xs/medium", className: Q.h_, color: "none", children: a }),
            null != l &&
                (0, s.jsxs)(p.E, {
                    variant: "body-xs/normal",
                    className: Q.dS,
                    color: "none",
                    lineClamp: 1,
                    children: [(0, s.jsx)(C.CompassIcon, { size: "xxs", color: "currentColor" }), l],
                }),
        ],
    });
}
function en(e) {
    let { app: t } = e,
        { tags: n, maxParticipants: i = 0 } = t,
        l = (0, u.bG)([P.A], () => P.A.getGuildId() ?? void 0, []),
        a = (0, S.s)(t.id),
        o = (0, u.yK)(
            [D.default, M.A],
            () => {
                let e = [];
                for (let [t, n] of a.entries()) {
                    if (t >= 5) break;
                    let i = D.default.getUser(n.author_id),
                        l = M.A.isFriend(n.author_id);
                    null != i && l && e.push(i);
                }
                return e;
            },
            [a],
        ),
        d = r.useMemo(() => {
            if (o.length > 0)
                return (0, s.jsx)(Y, {
                    activityUsers: o,
                    guildId: l,
                    activityText: z.intl.formatToPlainString(z.t["IJa+46"], { count: o.length }),
                });
            if (a.some((e) => (0, b.CZ)(e) === v.m.GLOBAL))
                return (0, s.jsxs)(s.Fragment, {
                    children: [
                        (0, s.jsx)(_.FireIcon, { size: "xxs", color: "currentColor" }),
                        z.intl.string(z.t.TsWCdW),
                    ],
                });
            let e = i > 0 ? z.intl.format(z.t.z8EAJW, { count: i }) : z.intl.string(z.t.RjceQU);
            return (0, s.jsxs)(s.Fragment, {
                children: [(0, s.jsx)(j.UserIcon, { size: "xxs", color: "currentColor" }), e],
            });
        }, [a, o, l, i]);
    return (0, s.jsxs)(s.Fragment, {
        children: [
            n.length > 0 &&
                (0, s.jsx)(p.E, {
                    variant: "body-xs/medium",
                    className: Q.h_,
                    color: "none",
                    lineClamp: 1,
                    children: n.map((e, t) => (0, s.jsx)("span", { className: Q.Tc, children: e }, t)),
                }),
            (0, s.jsx)(p.E, { variant: "body-xs/normal", className: Q.dS, color: "none", lineClamp: 1, children: d }),
        ],
    });
}
var ei = n(281581),
    el = n(257269),
    es = n(652215);
let er = (0, u.UT)(ei.A, {
    getQueryId: (e, t) => {
        let n = es.fic.CUSTOM_ACTIVITY_LINK(e, t);
        return null != n ? `${n}:${(0, el.pv)()}` : null;
    },
    get: (e, t) => (null == e || null == t ? null : ei.A.getOne(e, t)),
    load: (e, t) => (0, el.Py)(e, t),
    retryConfig: { maxRetries: 0 },
});
var ea = n(309010),
    eo = n(933958),
    ed = n(782091);
function ec(e) {
    let { application: t, customId: n, channelId: i, customLink: l, referrerId: r, message: a } = e,
        o = t?.bot?.id,
        d = (0, y.Vr)({ context: { type: "contextless" }, applicationId: t.id, botUserId: t?.bot?.id }),
        c = null != t && (0, I.Z$)(t),
        { analyticsLocations: m } = (0, x.Ay)(f.A.ACTIVITY_CUSTOM_LINK),
        h = (0, u.bG)([ea.Ay], () => ea.Ay.getChannelId()),
        g = (0, ed.et)(h),
        p = (0, u.bG)([eo.Ay], () => {
            if (null == h) return;
            let e = eo.Ay.getEmbeddedActivitiesForChannel(h).filter((e) => e.applicationId === t.id);
            return e.length > 0 ? e[0].compositeInstanceId : void 0;
        }),
        A = (0, u.bG)([eo.Ay], () => eo.Ay.getCurrentEmbeddedActivity()),
        E = g === ed.xy.CAN_LAUNCH,
        v = null != p && A?.compositeInstanceId === p,
        C = null != n ? n : l.customId;
    function _(e) {
        N.A.launch({
            applicationId: t.id,
            channelId: e,
            fromLink: !0,
            linkChannelId: i,
            customId: C,
            referrerId: r,
            analyticsLocations: m,
        });
    }
    let j = [];
    (0, T.U4)(t)
        ? j.push({
              label: z.intl.string(z.t.RscU7I),
              trackingArea: Z.kY.PLAY,
              onClick() {
                  _(h);
              },
          })
        : (E &&
              j.push({
                  label:
                      null == p ? z.intl.string(z.t.RscU7I) : v ? z.intl.string(z.t.DPfdsq) : z.intl.string(z.t.sqe0hj),
                  trackingArea: Z.kY.PLAY,
                  onClick() {
                      _(h);
                  },
                  disabled: v,
              }),
          null != o &&
              c &&
              d &&
              !E &&
              j.push({
                  label: z.intl.string(z.t.JeK1Wg),
                  trackingArea: Z.kY.PLAY,
                  onClick() {
                      _(null);
                  },
              }));
    let b = (0, J.F)(t);
    return (0, s.jsx)(w.h, {
        actions: j,
        onClickContent: b,
        header: t.name,
        iconSrc: O.Ay.getApplicationIconURL({ id: t.id, icon: t.icon, bot: t.bot }),
        info: (0, s.jsx)("div", { children: l.description }),
        staticBannerSrc: l.getAssetURL(),
        title: l.title,
        trackingConfig: {
            id: t.id,
            linkType: $.J.CUSTOM_ACTIVITY_LINK,
            referrerId: r,
            activityCustomId: C,
            guildId: L.A.getChannel(a.channel_id)?.guild_id,
            channelId: a.channel_id,
            messageId: a.id,
        },
    });
}
function eu(e) {
    let { application: t, message: n, params: i } = e,
        { referrerId: l = n.author.id, linkId: r, customId: a, channelId: o } = i,
        { analyticsLocations: d } = (0, x.Ay)(f.A.ACTIVITY_BOOKMARK),
        { data: c, error: u } = er(t.id, r);
    return (0, I.Z$)(t)
        ? null != r && null == u && null != c
            ? (0, s.jsx)(x.f5, {
                  value: d,
                  children: (0, s.jsx)(ec, {
                      application: t,
                      customId: a,
                      channelId: o,
                      customLink: c,
                      referrerId: l,
                      message: n,
                  }),
              })
            : (0, s.jsx)(x.f5, {
                  value: d,
                  children: (0, s.jsx)(ee, {
                      app: t,
                      linkType: $.J.ACTIVITY,
                      activityCustomId: a,
                      activityReferrerId: l,
                      activityChannelId: o,
                      message: n,
                  }),
              })
        : null;
}
var em = n(424743),
    eh = n(43990),
    eg = n(478835),
    ep = n(171576),
    eA = n(36149);
function ef(e) {
    let { channelId: t, messageId: n } = e,
        i = (0, eA.n2)(),
        l = r.useCallback(() => {
            (eg.A.showAgeVerificationGetStartedModal({ entryPoint: ep.q1.SYSTEM_DM_RETRY_BUTTON }),
                (0, ep.UT)(ep.Im.RETRY, t));
        }, [t]);
    return (0, s.jsx)(eh.$, {
        variant: "primary",
        text: z.intl.string((0, em.FQ)(t, n) ? z.t.DVywUB : z.t["/nicWo"]),
        onClick: l,
        disabled: !i,
    });
}
var ex = n(107766),
    eI = n(780964),
    eE = n(766075);
function ev(e) {
    let { channelId: t } = e,
        n = r.useCallback(() => {
            ((0, ex.nk)() || (0, eE.openUserSettings)(eI.WebUserSettings.FAMILY_CENTER_PANEL),
                (0, ep.UT)(ep.Im.CONNECT_TO_TEEN, t));
        }, [t]);
    return (0, s.jsx)(eh.$, { variant: "primary", text: z.intl.string(z.t.n8a49k), onClick: n });
}
var eC = n(277861),
    e_ = n(557270);
function ej(e) {
    let { channelId: t } = e,
        n = (0, eA.n2)(),
        i = r.useCallback(() => {
            ((0, eC.Vq)(), (0, ep.UT)(ep.Im.MANUAL_REVIEW, t));
        }, [t]);
    return (0, s.jsx)(eh.$, { variant: "secondary", text: z.intl.string(e_.default.Z61nkt), onClick: i, disabled: !n });
}
var eN = n(284009),
    ey = n.n(eN),
    eb = n(664121),
    eT = n(34188),
    eS = n(408278),
    eR = n(173936),
    ek = n(858899),
    eL = n(939249),
    eM = n(996759),
    eP = n(800342),
    eD = n(163437),
    eO = n(185438),
    eG = n(97352),
    eU = n(791878),
    ew = n(67480),
    eB = n(328968),
    eH = n(129230),
    eF = n(957565),
    eV = n(943775),
    eK = n(997997),
    ez = n(658575),
    eW = n(376374),
    eY = n(435220),
    eZ = n(140046);
let eX = (0, u.UT)([ew.A, eB.A, eG.A], {
        getQueryId: es.fic.SKU,
        get: (e) => {
            if (null == e) return;
            let t = ew.A.get(e),
                n = eB.A.getForSKU(e);
            if (null == t || null == n) return;
            let i = eG.A.getForSKU(e);
            return { sku: t, storeListing: n, subscriptionPlan: null != i ? i[0] : void 0 };
        },
        load: async (e) => {
            (ey()(null != e, "skuId is null"), await (0, eP.QB)(e));
        },
    }),
    eq = (0, u.UT)([ew.A], {
        getQueryId: es.fic.__DO_NOT_USE__STOREFRONT_MESSAGE_EMBED_PARENT_SKU,
        get: (e) => (null == e ? null : (ew.A.getParentSKU(e) ?? null)),
        load: async (e, t) => {
            (ey()(null != e && null != t, "appId is null"), await (0, eP.JI)(t));
        },
    });
function eJ(e) {
    let { application: t, message: i } = e,
        l = t.id,
        a = (0, ez.G)(l),
        [o, d, c, m] = (0, u.yK)(
            [eU.A, L.A],
            () => {
                let e = (0, eV.A)(t, 45),
                    n = L.A.getBasicChannel(i.channel_id)?.guild_id;
                return [eU.A.getStoreLayout(l), eU.A.getFetchStatus(l), n, e];
            },
            [t, l, i.channel_id],
        );
    r.useEffect(() => {
        d === eU.N.NONE && (0, eM.V)(l);
    }, [l, d]);
    let g = o.subscriptions.length,
        p = o.otps.length,
        A = r.useMemo(
            () =>
                g > 0 && p > 0
                    ? z.intl.formatToPlainString(z.t["jA648+"], { subCount: g, itemCount: p })
                    : g > 0
                      ? z.intl.formatToPlainString(z.t.GSfibA, { count: g })
                      : p > 0
                        ? z.intl.formatToPlainString(z.t.j7Go5A, { count: p })
                        : z.intl.string(z.t.rMA98g),
            [p, g],
        );
    if (!a) return null;
    function f() {
        (0, h.mM)(async () => {
            let { default: e } = await Promise.all([
                n.e(538855),
                n.e(406322),
                n.e(309702),
                n.e(168031),
                n.e(99534),
                n.e(320428),
            ]).then(n.bind(n, 719847));
            return (t) =>
                (0, s.jsx)(e, { transitionState: t.transitionState, onClose: t.onClose, appId: l, guildId: c });
        });
    }
    return (0, s.jsx)(eQ, {
        appName: t.name,
        title: z.intl.formatToPlainString(z.t.XDRjs5, { appName: t.name }),
        description: A,
        link: `${location.protocol}//${location.host}${es.BVt.GLOBAL_DISCOVERY_APPS_PROFILE_SECTION(t.id, eY.GlobalDiscoveryAppsSections.STORE)}`,
        onLinkCopy: function () {
            (0, eK.K)(l, eK.C.STORE_EMBED);
        },
        iconSrc: m,
        onIconClick: function () {
            (f(),
                eH.default.track(es.HAw.STOREFRONT_STORE_MESSAGE_EMBED_CLICKED, {
                    application_id: l,
                    area: "app_icon",
                }));
        },
        children: (0, s.jsx)("div", {
            className: eZ.mZ,
            children: (0, s.jsx)(eh.$, {
                onClick: function () {
                    (f(),
                        eH.default.track(es.HAw.STOREFRONT_STORE_MESSAGE_EMBED_CLICKED, {
                            application_id: l,
                            area: "open_store_button",
                        }));
                },
                text: z.intl.string(z.t.kRvlKJ),
            }),
        }),
    });
}
function e$(e) {
    let { application: t, skuId: i, message: l } = e,
        {
            parentSku: a,
            sku: o,
            subscriptionPlan: d,
            storeListing: c,
        } = (function (e, t) {
            let { data: n } = eX(e),
                i = n?.sku,
                l = n?.subscriptionPlan,
                s = n?.storeListing,
                { data: r } = eq(e, i?.application?.id ?? i?.applicationId);
            return { parentSku: r, sku: i?.applicationId === t ? i : null, storeListing: s, subscriptionPlan: l };
        })(i, t.id),
        m = (0, u.bG)([L.A], () => L.A.getBasicChannel(l.channel_id)?.guild_id, [l]),
        g = r.useMemo(() => (0, eV.A)(t, 45), [t]),
        p = (0, ez.G)(t.id),
        { openModal: A, subscriptionPurchaseButtonState: f } = (0, eO.A)({ skuId: i, initialSubscribeForGuild: m });
    if (!p || null == o) return null;
    let x = o.type === es.Puh.SUBSCRIPTION,
        I = !!x && (0, eD.bg)(o.flags);
    function E() {
        (0, h.mM)(async () => {
            let { default: e } = await Promise.all([
                n.e(538855),
                n.e(406322),
                n.e(309702),
                n.e(168031),
                n.e(99534),
                n.e(320428),
            ]).then(n.bind(n, 719847));
            return (n) =>
                (0, s.jsx)(e, { transitionState: n.transitionState, onClose: n.onClose, appId: t.id, guildId: m });
        });
    }
    let v = () => {
            (0, h.mM)(async () => {
                let e = x ? (await Promise.resolve().then(n.bind(n, 168393))).SubscriptionDetailsModal : null,
                    l = x ? null : (await Promise.resolve().then(n.bind(n, 963179))).ItemDetailsModal;
                return (n) => {
                    function r() {
                        (n.onClose(), E());
                    }
                    return null != e && null != a
                        ? (0, s.jsx)(e, {
                              transitionState: n.transitionState,
                              appId: t.id,
                              skuId: o.id,
                              guildId: m,
                              subscriptionType: I ? "user" : "guild",
                              onClose: n.onClose,
                              onHeaderTitleClick: r,
                          })
                        : null != l
                          ? (0, s.jsx)(l, {
                                transitionState: n.transitionState,
                                appId: t.id,
                                skuId: i,
                                onClose: n.onClose,
                                onHeaderTitleClick: r,
                            })
                          : null;
                };
            });
        },
        C = x
            ? I
                ? (0, s.jsxs)(s.Fragment, {
                      children: [
                          (0, s.jsx)(j.UserIcon, { size: "custom", width: 12, height: 12 }),
                          " ",
                          z.intl.string(z.t.wnifjC),
                      ],
                  })
                : (0, s.jsxs)(s.Fragment, {
                      children: [
                          (0, s.jsx)(eb.ServerIcon, { size: "custom", width: 12, height: 12 }),
                          " ",
                          z.intl.string(z.t.NRC3ar),
                      ],
                  })
            : c?.description?.trim();
    function _() {
        null != o &&
            eH.default.track(es.HAw.STOREFRONT_SKU_MESSAGE_EMBED_CLICKED, {
                application_id: t.id,
                sku_id: o.id,
                area: "purchase_button",
            });
    }
    return (
        "" === C && (C = void 0),
        (0, s.jsx)(eQ, {
            appName: t.name,
            title: o.name,
            description: C,
            link: `${location.protocol}//${location.host}${es.BVt.GLOBAL_DISCOVERY_APPS_PROFILE_SECTION(t.id, eY.GlobalDiscoveryAppsSections.STORE)}`,
            onLinkCopy: function () {
                (0, eK.K)(t.id, eK.C.SKU_EMBED, i);
            },
            iconSrc: g,
            onIconClick: function () {
                null != o &&
                    (E(),
                    eH.default.track(es.HAw.STOREFRONT_SKU_MESSAGE_EMBED_CLICKED, {
                        application_id: t.id,
                        sku_id: o.id,
                        area: "app_icon",
                    }));
            },
            children: (0, s.jsxs)("div", {
                className: eZ.w,
                children: [
                    (0, s.jsx)(eh.$, {
                        variant: "secondary",
                        onClick: function () {
                            null != o &&
                                (v(),
                                eH.default.track(es.HAw.STOREFRONT_SKU_MESSAGE_EMBED_CLICKED, {
                                    application_id: t.id,
                                    sku_id: o.id,
                                    area: "view_details",
                                }));
                        },
                        text: z.intl.string(z.t.DXYfjO),
                    }),
                    x
                        ? null != d
                            ? (0, s.jsx)(eW.rc, {
                                  onClick: A,
                                  appId: t.id,
                                  subscriptionType: I ? "user" : "guild",
                                  skuId: o.id,
                                  icon: eT.ShopIcon,
                                  onHasClicked: _,
                                  subscriptionPlan: d,
                                  state: f,
                              })
                            : (0, s.jsx)(eh.$, { variant: "primary", text: z.intl.string(z.t.uuzaAK), onClick: v })
                        : (0, s.jsx)(eW.$P, { appId: t.id, sku: o, icon: eT.ShopIcon, onHasClicked: _ }),
                ],
            }),
        })
    );
}
function eQ(e) {
    let { appName: t, title: n, description: i, link: l, iconSrc: r, onIconClick: a, onLinkCopy: o, children: d } = e;
    return (0, s.jsxs)("div", {
        className: eZ.iE,
        children: [
            (0, s.jsxs)("div", {
                className: eZ.wx,
                children: [
                    (0, s.jsxs)("div", {
                        className: eZ.qd,
                        children: [
                            (0, s.jsx)(eT.ShopIcon, { size: "xxs" }),
                            (0, s.jsx)(p.E, { variant: "body-sm/medium", color: "text-muted", children: t }),
                        ],
                    }),
                    eF.p5 &&
                        (0, s.jsx)(eS.K, {
                            "aria-label": z.intl.string(z.t.WqhZss),
                            icon: () => (0, s.jsx)(eR.LinkIcon, { size: "xs" }),
                            size: "sm",
                            onClick: () => {
                                (0, eF.C)(l, () => {
                                    ((0, ek.P0)({ text: z.intl.string(z.t["L/PwZf"]), variant: "success" }), o());
                                });
                            },
                            variant: "icon-only",
                        }),
                ],
            }),
            (0, s.jsxs)("div", {
                className: eZ.Qs,
                children: [
                    (0, s.jsxs)("div", {
                        className: eZ.oB,
                        children: [
                            null != r &&
                                (0, s.jsx)(eL.D, {
                                    onClick: a,
                                    children: (0, s.jsx)("img", { src: r.href, alt: "", className: eZ.Z2 }),
                                }),
                            (0, s.jsxs)("div", {
                                className: eZ.Tf,
                                style: null == i ? { justifyContent: "space-evenly" } : void 0,
                                children: [
                                    (0, s.jsx)(p.E, { variant: "heading-sm/semibold", tag: "div", children: n }),
                                    null != i &&
                                        (0, s.jsx)(p.E, {
                                            variant: "heading-sm/medium",
                                            color: "text-muted",
                                            tag: "div",
                                            className: eZ.h_,
                                            children: i,
                                        }),
                                ],
                            }),
                        ],
                    }),
                    d,
                ],
            }),
        ],
    });
}
var e0 = n(116653),
    e1 = n(613412),
    e2 = n(139286);
function e3(e) {
    let { application: t, message: n } = e,
        { analyticsLocations: i } = (0, x.Ay)(f.A.APP_OAUTH2_LINK_EMBED),
        l = r.useCallback(() => {
            (0, e2.x)({
                type: e1.ImpressionTypes.VIEW,
                name: e1.ImpressionNames.APP_OAUTH2_LINK_EMBED,
                properties: { application_id: t.id },
            });
        }, [t.id]);
    return (0, G.A)(t)
        ? (0, s.jsx)(x.f5, {
              value: i,
              children: (0, s.jsx)(ee, { app: t, linkType: $.J.OAUTH, onView: l, message: n }),
          })
        : null;
}
var e5 = n(778492),
    e6 = n(534514),
    e4 = n(285796),
    e9 = n(857182),
    e8 = n(506774),
    e7 = n(73153),
    te = n(576705),
    tt = n(812930);
let tn = "ChannelFollowingBumpChannels",
    ti = new Set(),
    tl = new Set();
class ts extends u.Ay.Store {
    static displayName = "ChannelFollowingPublishBumpStore";
    initialize() {
        (this.waitFor(k.default, L.A, te.A, D.default), (ti = new Set(e8.w.get(tn))));
    }
    shouldShowBump(e) {
        return tl.has(e);
    }
}
let tr = new ts(e7.h, {
    MESSAGE_CREATE: function (e) {
        let { channelId: t, message: n, optimistic: i } = e;
        if (i || ti.has(t)) return !1;
        let l = L.A.getChannel(t),
            s = D.default.getCurrentUser(),
            r = null != s && n.author?.id === s.id;
        if (
            !(
                null != l &&
                l.type === es.rbe.GUILD_ANNOUNCEMENT &&
                (0, tt.A)(n) &&
                te.A.can(es.xBc.SEND_MESSAGES, l) &&
                (r || te.A.can(es.xBc.MANAGE_MESSAGES, l)) &&
                !c.Lt(Number(n.flags), es.pr7.CROSSPOSTED)
            )
        )
            return !1;
        tl.add(n.id);
    },
    MESSAGE_UPDATE: function (e) {
        let { message: t } = e;
        tl.has(t.id) && c.Lt(Number(t.flags), es.pr7.CROSSPOSTED) && tl.delete(t.id);
    },
    CHANNEL_SELECT: function (e) {
        tl.clear();
    },
    CHANNEL_FOLLOWING_PUBLISH_BUMP_DISMISSED: function (e) {
        let { messageId: t } = e;
        tl.delete(t);
    },
    CHANNEL_FOLLOWING_PUBLISH_BUMP_HIDE_PERMANENTLY: function (e) {
        let { channelId: t } = e;
        (ti.add(t), e8.w.set(tn, ti), tl.clear());
    },
});
var ta = n(419056),
    to = n(732929);
let td = function (e) {
    let { channelId: t, messageId: n } = e,
        i = (0, u.bG)([tr], () => tr.shouldShowBump(n), [n]),
        l = r.useCallback(() => {
            (e9.A.dismissPublishBump(n), (0, ta.A)(t, n));
        }, [t, n]),
        a = r.useCallback(() => {
            e9.A.dismissPublishBump(n);
        }, [n]),
        o = r.useCallback(() => {
            e9.A.permanentlyHidePublishBump(t);
        }, [t]);
    return i
        ? (0, s.jsxs)("div", {
              className: to.kL,
              children: [
                  (0, s.jsxs)("div", {
                      className: to.mp,
                      children: [
                          (0, s.jsx)(e5.AnnouncementsIcon, { size: "xs", color: "currentColor", className: to.Kk }),
                          (0, s.jsx)(e6.D, {
                              variant: "heading-xs/medium",
                              className: to.dS,
                              children: z.intl.string(z.t.hasZoU),
                          }),
                          (0, s.jsx)(p.E, {
                              color: "text-brand",
                              className: to.mk,
                              variant: "body-sm/normal",
                              children: (0, s.jsx)(eL.D, { onClick: l, children: z.intl.string(z.t.MFGE51) }),
                          }),
                          (0, s.jsx)(eL.D, {
                              onClick: a,
                              children: (0, s.jsx)(e4.CircleXIcon, {
                                  size: "xs",
                                  color: "currentColor",
                                  className: to.ut,
                              }),
                          }),
                      ],
                  }),
                  (0, s.jsx)(p.E, {
                      color: "text-muted",
                      className: to.qx,
                      variant: "body-sm/normal",
                      children: (0, s.jsx)(eL.D, { onClick: o, children: z.intl.string(z.t.efSkDm) }),
                  }),
              ],
          })
        : null;
};
var tc = n(976397),
    tu = n(435558),
    tm = n.n(tu),
    th = n(239947),
    tg = n(403581),
    tp = n(97808),
    tA = n(778712),
    tf = n(520117),
    tx = n(793943),
    tI = n(763754),
    tE = n(973654),
    tv = n(467135),
    tC = n(644235),
    t_ = n(162772),
    tj = n(545580),
    tN = n(988986);
function ty(e) {
    return e.map((e) => `#${e}`);
}
function tb(e) {
    let { message: t } = e,
        { sharedClientTheme: n } = t,
        { setAll: i } = (0, tv.k)();
    return void 0 === n
        ? null
        : (0, s.jsxs)("div", {
              className: tN.kL,
              children: [
                  (0, s.jsx)(tT, { message: t }),
                  (0, s.jsx)(eh.$, {
                      text: z.intl.string(z.t.SKNnqq),
                      fullWidth: !0,
                      variant: "primary",
                      onClick: () => {
                          (eH.default.track(es.HAw.CUSTOM_THEME_SHARE_PREVIEWED, {}),
                              (0, tx.nf)(tx.HP.CUSTOM_THEME, { from: tx.xv.SHARE_MESSAGE }),
                              i({
                                  colors: ty(n.colors),
                                  chassisMixAmount: n.base_mix,
                                  gradientAngle: n.gradient_angle,
                              }),
                              (0, tE.GQ)((0, tC.PC)(n.base_theme)));
                      },
                  }),
              ],
          });
}
function tT(e) {
    var t, n, i, l;
    let { message: a } = e,
        { sharedClientTheme: o } = a,
        d = (0, tI.Ay)(a),
        c = r.useMemo(
            () =>
                (0, tu.once)(() => {
                    (0, e2.x)({ type: e1.ImpressionTypes.VIEW, name: th.IJ.CUSTOM_THEME_SHARE, properties: {} });
                }),
            [],
        ),
        u = (0, tf.A)({
            onVisible: () => {
                c();
            },
            threshold: 1,
            minTimeVisibleMs: 200,
        }),
        m = r.useMemo(() => (void 0 === o ? "" : (0, t_.V9)(ty(o.colors), o.gradient_angle ?? 0)), [o]);
    return void 0 === o
        ? null
        : (0, s.jsxs)("div", {
              className: tN.pS,
              ref: u,
              children: [
                  (0, s.jsx)("div", { className: tN.sl, style: { background: `${m}` } }),
                  (0, s.jsxs)("div", {
                      className: tN.Ix,
                      children: [
                          (0, s.jsxs)(e6.D, {
                              variant: "heading-sm/semibold",
                              className: tN.qP,
                              children: [z.intl.string(tj.default.KSBBpC), " ", (0, s.jsx)(tg.NitroWheelIcon, {})],
                          }),
                          (0, s.jsx)(p.E, {
                              variant: "body-sm/medium",
                              color: "text-subtle",
                              className: tN.Tb,
                              children:
                                  ((t = `${z.intl.format(tj.default.fQPSEf, { username: "__USERNAME__" })}`),
                                  (n = a.author),
                                  (i = d.nick),
                                  (l = d.guildId),
                                  t
                                      .split(" ")
                                      .map((e, t) =>
                                          "__USERNAME__" !== e
                                              ? (0, s.jsxs)(r.Fragment, { children: [e, " "] }, t)
                                              : (0, s.jsxs)(
                                                    "span",
                                                    {
                                                        className: tN.H,
                                                        children: [
                                                            (0, s.jsx)(tp.eu, {
                                                                "aria-label": i,
                                                                src: n.getAvatarURL(l, 20),
                                                                size: tA._3.SIZE_20,
                                                            }),
                                                            " ",
                                                            i,
                                                            " ",
                                                        ],
                                                    },
                                                    t,
                                                ),
                                      )),
                          }),
                      ],
                  }),
              ],
          });
}
var tS = n(76349),
    tR = n(167189),
    tk = n(758836);
let tL = new Set(Object.values(tk.G2).filter((e) => e !== tk.G2.COLLECTION_INDEX));
var tM = n(115560),
    tP = n(172218),
    tD = n(612324),
    tO = n(575593),
    tG = n(318254),
    tU = n(890856),
    tw = n(866665),
    tB = n(825484),
    tH = n(289873),
    tF = n(444927),
    tV = n(713517),
    tK = n(427209),
    tz = n(44120),
    tW = n(821925),
    tY = n(744082),
    tZ = n(309954),
    tX = n(652165),
    tq = n(927578),
    tJ = n(580630),
    t$ = n(969935),
    tQ = n(857512),
    t0 = n(4227),
    t1 = n(298072),
    t2 = n(993408),
    t3 = n(313217),
    t5 = n(682301),
    t6 = n(841702),
    t4 = n(466459),
    t9 = n(777829),
    t8 = n(859587),
    t7 = n(918838),
    ne = n(623373),
    nt = n(536572),
    nn = n(60831),
    ni = n(856383);
class nl extends r.Component {
    state = { hasError: !1 };
    static getDerivedStateFromError() {
        return { hasError: !0 };
    }
    componentDidCatch(e) {
        ni.A.captureException(e);
    }
    render() {
        return this.state.hasError ? null : this.props.children;
    }
}
var ns = n(142901),
    nr = n(722258),
    na = n(268959),
    no = n(387945),
    nd = n(601938),
    nc = n(140877),
    nu = n(561769),
    nm = n(784054),
    nh = n(301198),
    ng = n(540737),
    np = n(927813);
let nA = 10 * np.A.Millis.MINUTE,
    nf = new (class {
        capacity;
        refillTokensPerMs;
        now;
        tokens;
        lastRefillAt;
        constructor({ capacity: e, refillTokensPerMs: t, now: n = Date.now }) {
            ((this.capacity = e),
                (this.refillTokensPerMs = t),
                (this.now = n),
                (this.tokens = e),
                (this.lastRefillAt = n()));
        }
        refill() {
            let e = this.now(),
                t = e - this.lastRefillAt;
            t <= 0 ||
                ((this.tokens = Math.min(this.capacity, this.tokens + t * this.refillTokensPerMs)),
                (this.lastRefillAt = e));
        }
        tryTake() {
            let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
            return (this.refill(), this.tokens >= e && ((this.tokens -= e), !0));
        }
        getMsUntilAvailable() {
            let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
            return (this.refill(), this.tokens >= e) ? 0 : Math.ceil((e - this.tokens) / this.refillTokensPerMs);
        }
    })({ capacity: 10, refillTokensPerMs: 5e-4 }),
    nx = new Set(),
    nI = new Map(),
    nE = null;
function nv(e) {
    let t = nI.get(e);
    return null != t && Date.now() - t < nA;
}
var nC = n(347722),
    n_ = n(935094),
    nj = n(57020),
    nN = n(61750),
    ny = n(521e3),
    nb = n(682901),
    nT = n(278324);
function nS() {
    return ((0, t6.b5)(), null);
}
function nR(e) {
    let { disableFetch: t } = e;
    return ((0, tZ.W)({ disableFetch: t }), null);
}
function nk(e) {
    let { product: t, hasShopDiscount: n, analyticsLocations: i } = e,
        { shouldCheckoutWithOrbs: l, checkoutEligiblePrices: a } = (0, nj.F)({ product: t, hasShopDiscount: n }),
        o = a[0],
        d = t.skuId,
        c = r.useCallback(() => {
            l
                ? (0, tX.B4)({
                      skuId: d,
                      analyticsLocations: i,
                      onComplete: (e) => {
                          ((0, t$.gB)(),
                              (0, nN.A)({
                                  product: t,
                                  analyticsLocations: i,
                                  itemConsumed: e?.entitlements?.[0]?.consumed,
                                  purchaseType: tk.gs.ORB,
                              }));
                      },
                  })
                : (0, tz.A)({
                      skuId: d,
                      analyticsLocations: i,
                      onClose: (e) => {
                          e && (0, t$.gB)();
                      },
                  });
        }, [t, d, l, i]);
    if (null == o) return null;
    let u = l
        ? z.intl.format(z.t.JC15qj, {
              orbPrice: o.amount,
              orbIconHook: () => (0, s.jsx)(tG.OrbsIcon, { className: nT.fN, size: "sm", color: "currentColor" }),
          })
        : z.intl.formatToPlainString(z.t["cNSL/j"], { price: (0, tJ.$g)(o.amount, o.currency) });
    return (0, s.jsx)(eh.$, { variant: "primary", onClick: c, text: u, fullWidth: !0 });
}
function nL(e) {
    let { product: t, skuId: n, tab: i, channel: l } = e,
        { analyticsLocations: a } = (0, x.Ay)(),
        d = (0, u.bG)([D.default], () => D.default.getCurrentUser()),
        c = (0, t3.s)("collectibles_shop_product_details_embed");
    (0, tY.A)(c ? es.FYj : void 0);
    let m = r.useRef(null),
        { isHoveringOrFocusing: h } = (0, tV.A)(m),
        g = r.useRef(null),
        p = (0, t7.U)(t),
        A = (0, tD.A)(g, p);
    (0, t8.x)(h, t);
    let { previewingVariantIndex: f, handleEntering: I, handleLeaving: E } = (0, n_.f)(t),
        v = r.useRef(!1);
    r.useEffect(() => {
        if (v.current || !(0, ne.B1)(t)) return;
        let e = t.variants.findIndex((e) => e.skuId === n);
        (e > -1 && (0, t1.n)(t, e), (v.current = !0));
    }, [t, n]);
    let C = (0, t1.Q)(t),
        _ = (0, ne.B1)(t) ? (t.variants[C] ?? t) : t,
        j = _.skuId,
        { isPurchased: N, isPartiallyOwnedBundle: y } = (0, t4.h)(_),
        b = (0, u.bG)([t0.A], () => t0.A.hasPreviouslyFetched || null != t0.A.fetchError),
        T = (0, u.bG)([D.default], () => {
            if (!l.isDM() || null == l.recipients) return;
            let e = D.default.getCurrentUser()?.id,
                t = l.recipients.find((t) => t !== e) ?? l.recipients[0];
            return null != t ? (D.default.getUser(t) ?? void 0) : void 0;
        }),
        S = (0, nC.X)(_),
        R = (0, t9.f)({ product: t, analyticsLocations: a }),
        k = (0, nn.G)({
            skuId: j,
            product: _,
            productName: (0, nt.VG)(_),
            tab: i,
            source: "collectibles-shop-embed",
            onTrackClick: R,
        }),
        L = r.useCallback(
            (e) => {
                (e.stopPropagation(), k());
            },
            [k],
        ),
        M = r.useCallback(() => {
            (0, nr.B)({ skuId: j, tab: i, analyticsLocations: a });
        }, [j, i, a]),
        P = r.useMemo(() => ({ maxVariantsToShow: 4, onClick: M }), [M]),
        O = r.useMemo(() => ({ productOverride: t, flattenProductVariants: !0 }), [t]),
        G = null != d && tq.Ay.canUseShopDiscounts(d),
        U = b && !N && !y && !(0, t2.G0)(_),
        w = (0, s.jsx)(eh.$, { variant: "secondary", onClick: M, text: z.intl.string(z.t.KLBTgF), fullWidth: !0 }),
        B = U ? (0, s.jsx)(nk, { product: _, hasShopDiscount: G, analyticsLocations: a }) : null,
        H = S
            ? (0, s.jsx)(ns.A, {
                  primary: !0,
                  product: t,
                  selectedVariantIndex: C,
                  giftRecipient: T,
                  giftingOrigin: nb.vQ.SHOP_PAGE,
              })
            : null;
    return (0, s.jsxs)("div", {
        ref: m,
        className: nT.kL,
        children: [
            (0, s.jsx)(nS, {}),
            (0, s.jsx)(nR, { disableFetch: !(0, ne.Vx)(_) }),
            (0, s.jsxs)(nu.v3.Provider, {
                value: O,
                children: [
                    (0, s.jsx)(ny.vf.Provider, {
                        value: (0, ny.$c)(t.skuId) ? g : null,
                        children: (0, s.jsxs)(tU.s, {
                            ref: A,
                            onClick: M,
                            "aria-label": (0, nt.s7)(_),
                            className: nT.xX,
                            children: [
                                t.type === tO.R.BUNDLE &&
                                    t.previewAssets?.bgStatic != null &&
                                    (0, s.jsx)("img", { className: nT.fB, src: t.previewAssets.bgStatic, alt: "" }),
                                (0, s.jsx)("div", {
                                    className: nT.VH,
                                    children: (0, s.jsx)(nd.A, { skuId: n, isCardHovered: h, overrideVariantIndex: f }),
                                }),
                                (0, s.jsxs)("div", {
                                    className: nT.GJ,
                                    children: [
                                        (0, s.jsx)(na.A, { skuId: n }),
                                        (0, s.jsxs)("div", {
                                            className: nT.gj,
                                            children: [
                                                (0, s.jsx)(tw.m, {
                                                    text: z.intl.string(z.t.RDE0Sc),
                                                    ariaHidden: !0,
                                                    children: (0, s.jsx)(eL.D, {
                                                        "aria-label": z.intl.string(z.t.Ej3B3Y),
                                                        onClick: L,
                                                        className: o()(nT.VD, { [nT.Hk]: !h }),
                                                        children: (0, s.jsx)(tK.A, {
                                                            size: "refresh_sm",
                                                            color: "currentColor",
                                                        }),
                                                    }),
                                                }),
                                                (0, s.jsx)(nh.R, {
                                                    product: t,
                                                    selectedVariantIndex: C,
                                                    isCardHovered: h,
                                                    onTrackClick: R,
                                                }),
                                            ],
                                        }),
                                    ],
                                }),
                            ],
                        }),
                    }),
                    (0, s.jsxs)("div", {
                        className: nT.zH,
                        children: [
                            (0, s.jsxs)("div", {
                                className: nT.pq,
                                children: [
                                    (0, s.jsx)(no.A, { skuId: n }),
                                    (0, s.jsxs)("div", {
                                        className: nT.y3,
                                        children: [
                                            (0, s.jsx)(nc.A, { skuId: n }),
                                            (0, s.jsx)(nm.A, {
                                                skuId: n,
                                                isCollapsed: !h,
                                                onVariantEnter: I,
                                                onVariantExit: E,
                                                overflowProps: P,
                                                onTrackClick: R,
                                            }),
                                        ],
                                    }),
                                ],
                            }),
                            (0, s.jsxs)(tB.e, { wrap: !1, fullWidth: !0, children: [w, B, H] }),
                        ],
                    }),
                ],
            }),
        ],
    });
}
let nM = { rootMargin: "200px" };
function nP(e) {
    let {
            product: t,
            category: n,
            state: i,
        } = (0, t5.IK)(e.skuId, { needsCategory: !0, seedCategoryStore: !0, shouldFetchProduct: !1 }),
        l = (0, u.bG)([tW.A], () => tW.A.getFetchStateForSku(e.skuId)),
        a = (0, tF.A)(() => ({ cardId: (0, tM.A)() })),
        [o, d] = r.useState(!1),
        c = (0, tP.B)(
            r.useCallback((e) => {
                e.isIntersecting && d(!0);
            }, []),
            nM,
            "loading" === i && !o,
        );
    return (r.useEffect(() => {
        var t;
        o &&
            "loading" === i &&
            !("" === (t = e.skuId) || nx.has(t) || nv(t)) &&
            !(nx.size >= 50) &&
            (0, ng.jn)(t) &&
            (nx.add(t),
            (function e(t) {
                null == nE &&
                    (nE = setTimeout(() => {
                        ((nE = null),
                            (function () {
                                for (let e of [...nx]) (nv(e) || !(0, ng.jn)(e)) && nx.delete(e);
                                if (0 === nx.size) return;
                                let t = [];
                                for (let e of nx) {
                                    if (t.length >= 50 || !nf.tryTake()) break;
                                    (t.push(e),
                                        nx.delete(e),
                                        (function (e) {
                                            if ((nI.set(e, Date.now()), nI.size > 2e3)) {
                                                let e = nI.keys().next().value;
                                                null != e && nI.delete(e);
                                            }
                                        })(e));
                                }
                                (t.length > 0 && (0, ng.tu)({ skuIds: t }),
                                    nx.size > 0 && e(Math.max(nf.getMsUntilAvailable(), 300)));
                            })());
                    }, t));
            })(300));
    }, [o, i, e.skuId]),
    "loading" === i)
        ? null == t && "loading" !== l && nv(e.skuId)
            ? null
            : (0, s.jsx)("div", {
                  ref: c,
                  className: nT.kL,
                  children: (0, s.jsx)("div", { className: nT.dc, children: (0, s.jsx)(tH.y, {}) }),
              })
        : "ready" === i &&
            null != t &&
            null != n &&
            n.products.some((t) => t.skuId === e.skuId || (t.variants ?? []).some((t) => t.skuId === e.skuId))
          ? (0, s.jsx)(tQ.R9, { newValue: a, children: (0, s.jsx)(nL, { ...e, product: t }) })
          : null;
}
function nD(e) {
    return (0, s.jsx)(nl, { children: (0, s.jsx)(nP, { ...e }) });
}
var nO = n(729160);
(n(323874), n(14289), n(35956));
var nG = n(194261),
    nU = n(631030),
    nw = n(758347),
    nB = n(499466),
    nH = n(77369),
    nF = n(400880),
    nV = n(436030),
    nK = n(334414),
    nz = n(471066);
function nW(e) {
    return (0, nB.TW)("ConjureProjectLinkEmbed") ? (0, s.jsx)(nY, { ...e }) : null;
}
function nY(e) {
    let { applicationId: t, guildId: n, channelId: i, ticket: l = null } = e,
        r = (0, nH.A)(t, l);
    switch (r.type) {
        case "loading":
        case "unavailable":
            return null;
        case "no_access":
        case "expired":
            return (0, s.jsx)("div", {
                className: nz.N,
                children: (0, s.jsxs)("div", {
                    className: nz.l,
                    children: [
                        (0, s.jsx)(nG.LockIcon, { size: "sm", color: "currentColor", "aria-hidden": !0 }),
                        (0, s.jsx)(p.E, {
                            variant: "body-sm/medium",
                            color: "text-muted",
                            children: z.intl.string("expired" === r.type ? nK.default.wahvH2 : nK.default.mQma36),
                        }),
                    ],
                }),
            });
        case "info_only":
            return (0, s.jsx)(nX, {
                application: r.application,
                project: null,
                guildId: n,
                linkRemix: { project: null, ticket: l },
                notice: (0, s.jsx)(p.E, {
                    variant: "body-xs/normal",
                    color: "text-muted",
                    children: z.intl.string(nK.default["2DSRxV"]),
                }),
            });
        case "ready":
            return (0, s.jsx)(nX, {
                application: r.application,
                project: r.project,
                guildId: n,
                linkRemix: { project: r.canRemix ? r.project : null, ticket: l },
                onPreview: () => (0, nV.default)(null, t, l, i),
                openAppButton: (0, s.jsx)(nF.A, {
                    project: r.project,
                    application: r.application,
                    guildId: n,
                    channelId: i,
                }),
            });
    }
}
function nZ() {}
function nX(e) {
    let { application: t, project: n, guildId: i, linkRemix: l, notice: r, onPreview: a, openAppButton: o } = e,
        { owner: d, isSettled: c } = (0, nU.A)(n, !0);
    return (0, s.jsx)(nw.s, {
        application: t,
        creator: d,
        remixProject: null,
        showCreator: null != n && !(c && null == d),
        notice: r,
        guildId: i,
        linkRemix: l,
        onPreview: a,
        openAppButton: o,
        onClose: nZ,
    });
}
var nq = n(646514),
    nJ = n(696986),
    n$ = n(149468),
    nQ = n(682163),
    n0 = n(250627),
    n1 = n(871109),
    n2 = n(599941),
    n3 = n(362280),
    n5 = n(202501),
    n6 = n(71393),
    n4 = n(620632),
    n9 = n(254160),
    n8 = n(371794);
let n7 = new Map(),
    ie = new Set(),
    it = 0,
    ii = 0,
    il = new AbortController(),
    is = new Set();
function ir() {
    return ii;
}
function ia(e) {
    return (
        is.add(e),
        () => {
            is.delete(e);
        }
    );
}
(e7.h.subscribe("LOGOUT", () => {
    (it++, il.abort(), (il = new AbortController()), n7.clear(), ie.clear());
}),
    e7.h.subscribe("CONNECTION_OPEN", () => {
        (ii++, is.forEach((e) => e()));
    }));
var io = n(43136),
    id = n(575926),
    ic = n(775429);
function iu(e) {
    let { guildId: t } = e,
        n = (0, u.bG)([n6.A], () => n6.A.getGuild(t)),
        i = null != n,
        l = (0, n2.Tq)(t),
        a = r.useSyncExternalStore(ia, ir),
        d = (0, n0.fZ)(t, { publishedOnly: !0 }),
        c = (0, u.bG)(
            [n1.A],
            () => (n1.A.hasLoadedGuildProductsForGuild(t) ? n1.A.getGuildProductsRevision(t) : null),
            [t],
        ),
        [m, h] = r.useState(null);
    r.useEffect(() => {
        if (!i) return;
        let e = !1;
        return (
            !(async function () {
                let n = await (function (e) {
                    let t = n7.get(e);
                    if (null != t && ("loaded" !== t.status || t.connection === ii)) return t.promise;
                    if (!ie.has(e)) {
                        if (ie.size >= 50) return Promise.resolve(null);
                        ie.add(e);
                    }
                    let n = { promise: Promise.resolve(null), status: "pending", connection: ii };
                    return (
                        (n.promise = (async function (e, t) {
                            let n = it,
                                { signal: i } = il;
                            for (;;) {
                                let l = ii;
                                try {
                                    let s = await (0, n9.fZ)(
                                        () =>
                                            (async function (e, t) {
                                                let { body: n } = await n4.Bo.get({
                                                    url: es.Rsh.GUILD_ROLE_SUBSCRIPTIONS_SETTINGS(e),
                                                    signal: t,
                                                    failImmediatelyWhenRateLimited: !0,
                                                    rejectWithError: !1,
                                                });
                                                return n;
                                            })(e, i),
                                        i,
                                    );
                                    if (n !== it) return null;
                                    l === ii &&
                                        e7.h.dispatch({
                                            type: "GUILD_ROLE_SUBSCRIPTIONS_UPDATE_SUBSCRIPTIONS_SETTINGS",
                                            settings: s,
                                        });
                                    let r = null,
                                        a = 0;
                                    try {
                                        r = await (0, n9.fZ)(
                                            () => (
                                                (a = n1.A.getGuildProductsRevision(e)),
                                                (async function (e, t) {
                                                    let { body: n } = await (0, n8.aP)(
                                                            {
                                                                url: es.Rsh.GUILD_PRODUCT_LISTINGS(e),
                                                                signal: t,
                                                                failImmediatelyWhenRateLimited: !0,
                                                                rejectWithError: !1,
                                                            },
                                                            !1,
                                                        ),
                                                        i = n?.listings;
                                                    if (!Array.isArray(i))
                                                        throw Error("Unexpected guild product listings response");
                                                    return i.filter((e) => e.published);
                                                })(e, i)
                                            ),
                                            i,
                                        );
                                    } catch {}
                                    if (n !== it) return null;
                                    if (l !== ii) continue;
                                    return (
                                        (t.connection = l),
                                        (t.status = null != r ? "loaded" : "failed"),
                                        { listings: r, storeRevision: a }
                                    );
                                } catch {
                                    if (n === it && !i.aborted && l !== ii) continue;
                                    return ((t.status = "failed"), null);
                                }
                            }
                        })(e, n)),
                        n7.set(e, n),
                        n.promise
                    );
                })(t);
                e || h({ guildId: t, result: n });
            })(),
            () => {
                e = !0;
            }
        );
    }, [t, i, a]);
    let g = m?.guildId !== t,
        A = g ? null : m?.result,
        f = A?.listings != null && (null == c || c <= A.storeRevision) ? A.listings : d,
        x = r.useCallback(async () => {
            (eH.default.track(es.HAw.GUILD_SHOP_EMBED_CLICKED, { ...(0, n$.H$)(t) }),
                await (0, n3.A)(es.BVt.SERVER_SHOP(t)));
        }, [t]);
    (0, e2.A)(
        { type: e1.ImpressionTypes.VIEW, name: e1.ImpressionNames.GUILD_SHOP_EMBED },
        { disableTrack: null == n },
    );
    let I = f.length > 0 ? new Date(Math.min(...f.map((e) => Date.parse(e.published_at)))) : void 0;
    return null == n
        ? null
        : g
          ? (0, s.jsx)("div", { className: o()(ic.lm, ic.dc), children: (0, s.jsx)(tH.y, {}) })
          : null == l
            ? null
            : (0, s.jsxs)("div", {
                  className: ic.lm,
                  children: [
                      (0, s.jsx)(io.C, { coverImageAsset: l.cover_image_asset ?? null }),
                      (0, s.jsx)(nJ.h, { size: 16 }),
                      (0, s.jsxs)("div", {
                          className: ic.qs,
                          children: [
                              (0, s.jsx)(id.h, {
                                  height: "16px",
                                  width: "16px",
                                  color: nq.A.colors.INTERACTIVE_TEXT_DEFAULT.css,
                              }),
                              (0, s.jsx)(e6.D, {
                                  variant: "heading-xs/semibold",
                                  color: "interactive-text-default",
                                  className: ic.Nl,
                                  children: z.intl.string(z.t.al5EXL),
                              }),
                          ],
                      }),
                      (0, s.jsx)(nJ.h, { size: 16 }),
                      (0, s.jsx)(e6.D, {
                          variant: "heading-sm/semibold",
                          color: "text-default",
                          children: z.intl.format(z.t.NZeik9, { guildName: n.name }),
                      }),
                      (0, s.jsx)(nJ.h, { size: 4 }),
                      (0, s.jsx)(p.E, {
                          variant: "body-sm/normal",
                          color: "text-muted",
                          lineClamp: 2,
                          children: l.description,
                      }),
                      (0, s.jsx)(nJ.h, { size: 16 }),
                      (0, s.jsx)(n5.A, {}),
                      (0, s.jsx)(nJ.h, { size: 16 }),
                      (0, s.jsxs)("div", {
                          className: ic.kS,
                          children: [
                              (0, s.jsx)(nQ.Ay, { guild: n }),
                              (0, s.jsxs)("ul", {
                                  className: ic.q6,
                                  children: [
                                      (0, s.jsx)("li", {
                                          children: (0, s.jsx)(p.E, {
                                              variant: "body-sm/normal",
                                              color: "text-muted",
                                              children: z.intl.format(z.t.tKZNlb, { listingCount: f.length }),
                                          }),
                                      }),
                                      null != I &&
                                          (0, s.jsx)("li", {
                                              children: (0, s.jsx)(p.E, {
                                                  variant: "body-sm/normal",
                                                  color: "text-muted",
                                                  children: z.intl.format(z.t["kXr8+b"], {
                                                      createdYear: I.getFullYear(),
                                                  }),
                                              }),
                                          }),
                                  ],
                              }),
                              (0, s.jsx)("div", {
                                  className: ic.$h,
                                  children: (0, s.jsx)(eh.$, {
                                      onClick: x,
                                      icon: id.A,
                                      text: z.intl.string(z.t.jXx1CC),
                                  }),
                              }),
                          ],
                      }),
                  ],
              });
}
var im = n(390248),
    ih = n(282108),
    ig = n(33358),
    ip = n(885574),
    iA = n(874840);
function ix(e) {
    let { message: t } = e;
    return (0, s.jsxs)(eL.D, {
        onClick: function () {
            (0, h.mM)(async () => {
                let { default: e } = await Promise.all([n.e(675367), n.e(486381), n.e(635270)]).then(n.bind(n, 743461));
                return (n) => (0, s.jsx)(e, { channelId: t.channel_id, messageId: t.id, ...n });
            });
        },
        className: iA.L,
        children: [
            (0, s.jsx)(ip.CircleInformationIcon, { size: "xs", color: "currentColor" }),
            (0, s.jsx)(p.E, { variant: "body-xs/normal", className: iA.m, children: z.intl.string(z.t["2aXnfa"]) }),
        ],
    });
}
var iI = n(974875),
    iE = n(705833);
function iv(e) {
    let { messageId: t, channelId: n } = e,
        i = (0, u.bG)([iE.A], () => iE.A.canSubmitFpReport(t)),
        l = r.useCallback(() => {
            (0, iI.Q)(n, t);
        }, [n, t]);
    return (0, s.jsx)(eh.$, { variant: "secondary", text: z.intl.string(z.t["4q1Elf"]), onClick: l, disabled: !i });
}
var iC = n(320448),
    i_ = n(958340),
    ij = n(384231),
    iN = n(959698),
    iy = n(74096),
    ib = n(538355),
    iT = n(253932),
    iS = n(47167),
    iR = n(5377),
    ik = n(661191),
    iL = n(427930);
function iM(e, t) {
    return {
        originLabel: e.name,
        originIconUrl: O.Ay.getGuildIconURL({ id: e.id, size: 16, icon: e.icon, canAnimate: !1 }),
        timestampLabel: t,
        accessibilityLabel: z.intl.formatToPlainString(z.t["+l04BN"], { origin: e.name, timestamp: t }),
    };
}
class iP {
    parentMessage;
    messageSnapshot;
    snapshotIndex;
    constructor(e, t, n) {
        ((this.parentMessage = e), (this.messageSnapshot = t), (this.snapshotIndex = n));
    }
    getForwardInfo() {
        let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : L.A,
            t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : D.default,
            n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : M.A,
            i = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : te.A,
            l = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : n6.A,
            s = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : i_.A,
            { snapshotIndex: r, parentMessage: a, messageSnapshot: o } = this,
            d = (0, iL.A)(a) ? a.messageReference?.message_id : void 0,
            c = (0, iR.Fe)(null != d ? new Date(ik.default.extractTimestamp(d)) : o.message.timestamp),
            u = e.getChannel(this.parentMessage.channel_id);
        if (null != u && u.guild_id === a.messageReference?.guild_id) {
            var m;
            let s = e.getChannel(a.messageReference?.channel_id);
            if (null == s) {
                let e = l.getGuild(u.guild_id);
                return null == e ? { snapshotIndex: r } : { snapshotIndex: r, footerInfo: iM(e, c) };
            }
            return i.can(s.accessPermissions, s)
                ? {
                      snapshotIndex: r,
                      footerInfo: {
                          originLabel: (m = (0, iS.m1)(s, t, n, !0)),
                          timestampLabel: c,
                          accessibilityLabel: z.intl.formatToPlainString(z.t["+l04BN"], { origin: m, timestamp: c }),
                      },
                  }
                : { snapshotIndex: r };
        }
        let h = a.messageReference?.guild_id;
        if (null == h) return { snapshotIndex: r };
        let g = l.getGuild(h) ?? s.getGuild(h);
        return null == g ? { snapshotIndex: r } : { snapshotIndex: r, footerInfo: iM(g, c) };
    }
}
var iD = n(778858),
    iO = n(448741),
    iG = n(449054),
    iU = n(387408),
    iw = n(352106);
function iB() {
    return (0, s.jsxs)("div", {
        className: iw.N1,
        children: [
            (0, s.jsx)(tK.A, { size: "xs", className: iw.nr, color: nq.A.colors.TEXT_MUTED }),
            (0, s.jsx)(p.E, {
                className: iw.TK,
                variant: "body-sm/semibold",
                color: "text-muted",
                children: z.intl.string(z.t.ToyvLk),
            }),
        ],
    });
}
function iH(e) {
    let { message: t, snapshot: n, index: i } = e,
        l = r.useMemo(() => new iP(t, n, i), [t, n, i]),
        a = (0, u.bG)(
            [L.A, D.default, M.A, te.A, n6.A, i_.A],
            () => l.getForwardInfo(L.A, D.default, M.A, te.A, n6.A, i_.A).footerInfo,
            [l],
            m.A,
        ),
        o = r.useCallback(() => {
            !(async function (e) {
                if (null == e.messageReference) return;
                let t = e.messageReference.guild_id,
                    n = e.messageReference.channel_id,
                    i = e.messageReference.message_id,
                    l = L.A.getChannel(n),
                    s = !1,
                    r = !1;
                if (null == l && null != t && null == n6.A.getGuild(t))
                    try {
                        (await (0, iG.Z2)(t, { object: es.ZSU.FORWARD_BREADCRUMB }, { shouldNavigate: !1 }),
                            (s = !0),
                            await (0, iD.k)(t),
                            (l = L.A.getChannel(n)));
                    } catch (e) {
                        r = e instanceof iO.w;
                    }
                if (
                    (eH.default.track(es.HAw.FORWARD_BREADCRUMB_CLICKED, {
                        guild_id: L.A.getBasicChannel(e.channel_id)?.guild_id,
                        channel_id: e.channel_id,
                        message_id: e.id,
                        breadcrumb_guild_id: t,
                        breadcrumb_channel_id: n,
                        breadcrumb_message_id: i,
                        did_lurk: s,
                    }),
                    r)
                )
                    return;
                let a = s ? n : void 0;
                (0, n3.A)(es.BVt.CHANNEL(t, n, i), { welcomeModalChannelId: a });
            })(t);
        }, [t]);
    return null == a
        ? null
        : (0, s.jsxs)(eL.D, {
              className: iw.xQ,
              onClick: o,
              "aria-label": a.accessibilityLabel,
              children: [
                  null != a.originIconUrl
                      ? (0, s.jsx)("img", { className: iw.yl, src: a.originIconUrl, alt: "" })
                      : null,
                  (0, s.jsx)(p.E, {
                      className: iw.PJ,
                      variant: "body-sm/medium",
                      color: "none",
                      children: `${a.originLabel}  \u{2022}  ${a.timestampLabel}`,
                  }),
                  (0, s.jsx)(iC.ChevronSmallRightIcon, { size: "xxs", color: nq.A.colors.TEXT_MUTED }),
              ],
          });
}
function iF(e) {
    let {
            message: t,
            renderAccessories: n,
            snapshot: i,
            index: l,
            disableComponentInteractivity: a,
            allowFullScreen: o,
            onMediaItemContextMenu: d,
        } = e,
        c = r.useMemo(() => (0, iU.A)(t, i), [t, i]),
        m = iT.hD.useSetting(),
        h = iT.rs.useSetting(),
        g = (0, iN.U)(),
        p = (0, ij.S)((c.editedTimestamp ?? c.timestamp).valueOf()),
        {
            content: A,
            hasSpoilerEmbeds: f,
            hasBailedAst: x,
        } = (0, ib.A)(c, {
            hideSimpleEmbedContent: m && h,
            allowList: p,
            allowHeading: p,
            allowLinks: !0,
            previewLinkTarget: !0,
        }),
        I = (0, u.bG)([L.A], () => L.A.getChannel(t.channel_id)),
        E = iT.hH.useSetting();
    return null == I
        ? null
        : (0, s.jsxs)(
              "div",
              {
                  className: iw.kL,
                  children: [
                      (0, s.jsx)("div", { className: iw.hD }),
                      (0, s.jsxs)("div", {
                          className: iw.Qs,
                          children: [
                              (0, s.jsx)(iB, {}),
                              (0, s.jsx)(iy.Ay, { message: c, content: A, compact: E }),
                              n({
                                  channelMessageProps: { message: c, channel: I, compact: E },
                                  hasSpoilerEmbeds: f,
                                  hasBailedAst: x,
                                  handleContextMenu: d,
                                  isInteracting: !1,
                                  isMessageSnapshot: !0,
                                  renderThreadAccessory: !1,
                                  disableComponentInteractivity: a,
                                  allowFullScreen: o,
                              }),
                              !g && (0, s.jsx)(iH, { message: t, snapshot: i, index: l }),
                          ],
                      }),
                  ],
              },
              l,
          );
}
function iV(e) {
    let {
        message: t,
        renderAccessories: n,
        disableComponentInteractivity: i,
        allowFullScreen: l,
        onMediaItemContextMenu: r,
    } = e;
    return (0, s.jsx)(s.Fragment, {
        children: t.messageSnapshots.map((e, a) =>
            (0, s.jsx)(
                iF,
                {
                    message: t,
                    snapshot: e,
                    index: a,
                    renderAccessories: n,
                    disableComponentInteractivity: i,
                    allowFullScreen: l,
                    onMediaItemContextMenu: r,
                },
                a,
            ),
        ),
    });
}
var iK = n(315629),
    iz = n(331322),
    iW = n(177953),
    iY = n(4901),
    iZ = n(839516),
    iX = n(112614),
    iq = n(546614),
    iJ = n(529200);
function i$() {
    return (0, s.jsxs)(iJ.A, {
        children: [
            (0, s.jsx)(iJ.A.Header, { text: z.intl.string(z.t["N/g9Z4"]) }),
            (0, s.jsx)(iJ.A.Body, { resolving: !0 }),
        ],
    });
}
var iQ = n(345942),
    i0 = n(580583),
    i1 = n(372058),
    i2 = n(452753),
    i3 = n(230010),
    i5 = n(708465),
    i6 = n(892672),
    i4 = n(591022),
    i9 = n(673383),
    i8 = n(222951),
    i7 = n(276228);
function le(e) {
    let { code: t } = e,
        n = r.useId(),
        { analyticsLocations: i } = (0, x.Ay)(f.A.GAME_ORGANIZATION_INVITE_EMBED);
    return (
        (0, e2.A)({
            name: e1.ImpressionNames.GAME_ORGANIZATION_INVITE_EMBED,
            type: e1.ImpressionTypes.VIEW,
            properties: { invite_code: t, error_state: "invalid", location_stack: i },
        }),
        (0, s.jsxs)(iJ.A, {
            role: "group",
            "aria-labelledby": n,
            children: [
                (0, s.jsx)(iJ.A.Header, {
                    text: z.intl.formatToPlainString(i3.default["jKi+kc"], { displayNoun: i9.XG.GUILD }),
                }),
                (0, s.jsxs)(iJ.A.Body, {
                    children: [
                        (0, s.jsx)(iJ.A.Icon, { expired: !0 }),
                        (0, s.jsx)(iJ.A.Info, {
                            expired: !0,
                            title: z.intl.string(i3.default["2/aTr2"]),
                            titleId: n,
                            titleVariant: "heading-sm/medium",
                            children: z.intl.formatToPlainString(i3.default["L/fHgw"], { displayNoun: i9.XG.GUILD }),
                        }),
                    ],
                }),
            ],
        })
    );
}
function lt(e) {
    let { invite: t } = e,
        i = (0, iX.A)(t.application.id),
        l = (0, iq.A)(t.application.id),
        a = r.useId(),
        o = (0, u.bG)([k.default], () => k.default.getId()),
        d = (0, u.bG)([n6.A], () => null != n6.A.getGuild(t.guildId)),
        c = t.accepted && t.inviterId !== o && d,
        { code: m, organization: g, application: A, accepted: I, inviterId: E, guildId: v } = t,
        C = i.displayNoun,
        { memberCount: _, maxMembers: j, description: N } = g,
        y = null != _ && null != j,
        b = null != N && "" !== N,
        T = (0, iY.z)(A, l),
        S = (0, iY.S)(A, l, 16),
        R = (function (e) {
            let { accepted: t, isInviter: n, canGoToGuild: i, displayNoun: l, isGameOrganizationFull: s } = e;
            return t
                ? i
                    ? { kind: "go_to_server", label: z.intl.string(i3.default.H1wMHV), actionable: !0 }
                    : { kind: "joined", label: z.intl.string(z.t.cEnaWx), actionable: !1 }
                : s
                  ? {
                        kind: "full",
                        label: z.intl.formatToPlainString(i3.default.rMimTG, { displayNoun: l }),
                        actionable: !1,
                    }
                  : n
                    ? { kind: "awaiting", label: z.intl.string(i3.default.OkMPbI), actionable: !1 }
                    : {
                          kind: "join",
                          label: z.intl.formatToPlainString(i3.default["Cz/ZUM"], { displayNoun: l }),
                          actionable: !0,
                      };
        })({ accepted: I, isInviter: o === E, canGoToGuild: c, displayNoun: C, isGameOrganizationFull: (0, iZ.A)(g) }),
        L = (0, u.bG)([i0.A], () => i0.A.isJoinFlowPending(m)),
        { analyticsLocations: M } = (0, x.Ay)(f.A.GAME_ORGANIZATION_INVITE_EMBED);
    return (
        (0, e2.A)(
            {
                name: e1.ImpressionNames.GAME_ORGANIZATION_INVITE_EMBED,
                type: e1.ImpressionTypes.VIEW,
                properties: { ...(0, i2.A)(t), is_inviter: o === E, cta_state: R.kind, location_stack: M },
            },
            { trackOnInitialLoad: !0 },
        ),
        (0, s.jsx)(iK.h, {
            color: "purple",
            className: i7.Nr,
            role: "group",
            "aria-labelledby": a,
            children: (0, s.jsxs)(iz.B, {
                gap: 12,
                children: [
                    (0, s.jsx)(p.E, {
                        variant: "body-sm/semibold",
                        color: "text-strong",
                        lineClamp: 1,
                        children: z.intl.formatToPlainString(i3.default["jKi+kc"], { displayNoun: C }),
                    }),
                    (0, s.jsxs)(iz.B, {
                        direction: "horizontal",
                        align: "center",
                        gap: 12,
                        children: [
                            (0, s.jsx)(i6.A, { iconUrl: g.iconUrl, size: 64, fallback: "guild" }),
                            (0, s.jsxs)(iz.B, {
                                gap: 4,
                                className: i7.Ky,
                                children: [
                                    (0, s.jsx)(e6.D, {
                                        id: a,
                                        variant: "body-md/semibold",
                                        color: "text-strong",
                                        lineClamp: 1,
                                        children: g.name,
                                    }),
                                    (0, s.jsxs)(iz.B, {
                                        direction: "horizontal",
                                        align: "center",
                                        gap: 8,
                                        children: [
                                            (0, s.jsxs)(iz.B, {
                                                direction: "horizontal",
                                                align: "center",
                                                gap: 4,
                                                fullWidth: !1,
                                                className: i7.Nz,
                                                children: [
                                                    null != S
                                                        ? (0, s.jsx)("img", { src: S, alt: "", className: i7.Gt })
                                                        : null,
                                                    (0, s.jsx)(p.E, {
                                                        variant: "body-xs/normal",
                                                        color: "text-strong",
                                                        lineClamp: 1,
                                                        children: T,
                                                    }),
                                                ],
                                            }),
                                            y
                                                ? (0, s.jsxs)(iz.B, {
                                                      direction: "horizontal",
                                                      align: "center",
                                                      gap: 4,
                                                      fullWidth: !1,
                                                      className: i7.Nz,
                                                      children: [
                                                          (0, s.jsx)(iW.GroupIcon, {
                                                              size: "xs",
                                                              color: nq.A.colors.ICON_MUTED,
                                                          }),
                                                          (0, s.jsx)(p.E, {
                                                              variant: "body-xs/normal",
                                                              color: "text-strong",
                                                              children: z.intl.formatToPlainString(i3.default.VuENGl, {
                                                                  count: _,
                                                                  max: j,
                                                              }),
                                                          }),
                                                      ],
                                                  })
                                                : null,
                                        ],
                                    }),
                                ],
                            }),
                        ],
                    }),
                    b
                        ? (0, s.jsxs)(s.Fragment, {
                              children: [
                                  (0, s.jsx)("div", { className: i7.yF }),
                                  (0, s.jsx)(p.E, {
                                      variant: "body-sm/normal",
                                      color: "text-default",
                                      lineClamp: 3,
                                      children: N,
                                  }),
                              ],
                          })
                        : null,
                    (0, s.jsx)(eh.$, {
                        variant: "overlay-primary",
                        fullWidth: !0,
                        text: R.label,
                        disabled: !R.actionable,
                        loading: L,
                        onClick: function () {
                            switch (R.kind) {
                                case "go_to_server":
                                    (0, iQ.u)(v);
                                    return;
                                case "join":
                                    (n$.Ay.trackWithMetadata(es.HAw.GAME_ORGANIZATION_INVITE_JOIN_CLICKED, {
                                        ...(0, i2.A)(t),
                                        is_inviter: t.inviterId === k.default.getId(),
                                        location_stack: M,
                                    }),
                                        (function (e) {
                                            let t = i0.A.getInvite(e);
                                            if (t?.state === i9.Zb.RESOLVED) {
                                                var i;
                                                if ("linked" === (0, i4.n)(t.application.id)) return (0, i8.A)(e);
                                                ((i = [f.A.GAME_ORGANIZATION_INVITE_EMBED]),
                                                    (0, h.mM)(
                                                        async () => {
                                                            let { default: t } = await Promise.all([
                                                                n.e(721080),
                                                                n.e(358082),
                                                                n.e(57199),
                                                                n.e(710364),
                                                            ]).then(n.bind(n, 591575));
                                                            return (n) =>
                                                                (0, s.jsx)(t, { code: e, analyticsLocations: i, ...n });
                                                        },
                                                        { modalKey: i9.MC },
                                                    ));
                                            }
                                        })(m));
                                    return;
                            }
                        },
                    }),
                ],
            }),
        })
    );
}
function ln(e) {
    let { code: t } = e,
        n = (0, i1.E9)("web_coded_link_embed");
    (0, i5.i)(n ? t : null);
    let i = (0, u.bG)([i0.A], () => i0.A.getInvite(t));
    if (!n) return null;
    if (null == i) return (0, s.jsx)(i$, {});
    switch (i.state) {
        case i9.Zb.RESOLVING:
            return (0, s.jsx)(i$, {});
        case i9.Zb.ERROR:
            return (0, s.jsx)(le, { code: t });
        case i9.Zb.RESOLVED:
            return (0, s.jsx)(lt, { invite: i });
    }
}
var li = n(109112),
    ll = n(805251),
    ls = n(369606),
    lr = n(980822),
    la = n(409626),
    lo = n(49491),
    ld = n(692969),
    lc = n(575568);
function lu(e) {
    let { gameId: t, sourceUserId: n } = e,
        {
            game: i,
            iconUrl: l,
            bannerUrl: r,
            openGameProfile: a,
            shouldRender: o,
        } = (function (e) {
            let { gameId: t, sourceUserId: n } = e,
                { gameId: i, gameRecord: l, isLoading: s } = (0, lr.A)({ gameId: t }),
                r = (0, ld.A)({ gameId: t, source: la.GameProfileSources.GameProfileEmbed, sourceUserId: n }),
                a = (0, lo.A)(l),
                o = null != l && null != r && !s && !a,
                d = l?.getIconURL(80) ?? null,
                c = l?.getBannerURL(300) ?? l?.getScreenshotURL(0, 300) ?? null;
            return {
                game: l ?? null,
                resolvedGameId: i,
                iconUrl: d,
                bannerUrl: c,
                openGameProfile: r,
                shouldRender: o,
            };
        })({ gameId: t, sourceUserId: n });
    return o && null != i && null != a
        ? (0, s.jsxs)(tU.s, {
              className: lc.E6,
              onClick: a,
              "aria-label": z.intl.formatToPlainString(z.t["8QLQB+"], { gameName: i.name }),
              children: [
                  (0, s.jsxs)("div", {
                      "aria-hidden": !0,
                      className: lc.yl,
                      children: [
                          null != r &&
                              (0, s.jsx)("div", { className: lc.Tp, style: { backgroundImage: `url("${r}")` } }),
                          (0, s.jsx)("div", { className: lc.N4 }),
                      ],
                  }),
                  (0, s.jsxs)("div", {
                      className: lc.rf,
                      children: [
                          null != l
                              ? (0, s.jsx)("img", { src: l, alt: "", className: lc.Kk, draggable: !1 })
                              : (0, s.jsx)("div", {
                                    "aria-hidden": !0,
                                    className: lc.EU,
                                    children: (0, s.jsx)(li.UnknownGameIcon, { size: "lg", color: "currentColor" }),
                                }),
                          (0, s.jsxs)("div", {
                              className: lc.Qs,
                              children: [
                                  (0, s.jsx)(e6.D, {
                                      variant: "heading-sm/semibold",
                                      color: "text-strong",
                                      lineClamp: 1,
                                      children: i.name,
                                  }),
                                  null != i.l30Rank &&
                                      (0, s.jsx)("div", {
                                          className: lc.k3,
                                          children: (0, s.jsx)(ll.E, {
                                              variant: "secondary",
                                              type: {
                                                  text: z.intl.formatToPlainString(z.t.ehZXlZ, { rank: i.l30Rank }),
                                              },
                                              icon: ls.TrophyIcon,
                                          }),
                                      }),
                              ],
                          }),
                          (0, s.jsx)(eS.K, {
                              icon: iC.ChevronSmallRightIcon,
                              variant: "overlay-secondary",
                              size: "sm",
                              "aria-label": z.intl.formatToPlainString(z.t["8QLQB+"], { gameName: i.name }),
                              onClick: a,
                          }),
                      ],
                  }),
              ],
          })
        : null;
}
var lm = n(281445),
    lh = n(554146),
    lg = n(933832),
    lp = n(624479),
    lA = n(263775),
    lf = n(311043),
    lx = n(454908),
    lI = n(95035),
    lE = n(403362),
    lv = n(196736),
    lC = n(614393),
    l_ = n(143407),
    lj = n(685743),
    lN = n(349085),
    ly = n(581453),
    lb = n(342942),
    lT = n(174861),
    lS = n(49999),
    lR = n(950250),
    lk = n(116947);
function lL(e) {
    let { code: t } = e,
        n = r.useMemo(() => (0, lT.GF)(t), [t]);
    r.useEffect(() => {
        N.A.getDetectableGames();
    }, []);
    let i = (0, lN.A)(n?.game_id, "cover"),
        { data: l, error: a } = (0, lx.I)(n?.game_id),
        o = (0, u.bG)([lf.A], () => lf.A.hasNoData(n?.game_id)),
        d = null == l && null == a && !o,
        c = (0, lv.H)({ location: "game_server_share_embed" }),
        [m, h] = (0, lA.kn)([lh.M.GAME_SERVER_HOSTING_PORTKEY_TOS]),
        g = m !== lh.M.GAME_SERVER_HOSTING_PORTKEY_TOS,
        A = n?.provider ?? lm.X.SHOCKBYTE,
        x = k.default.getId() ?? "0",
        I =
            null != n
                ? null == n.ip || "" === n.ip
                    ? null
                    : null != n.port && "" !== n.port
                      ? `${n.ip}:${n.port}`
                      : n.ip
                : null,
        { handleCopyServerIp: E, animateCopyIcon: v } = (0, lj.A)(x, "0", f.A.GAME_SERVER_PAGE, I ?? ""),
        C = r.useCallback(() => {
            (0, t$.Cz)({
                tab: tk.G2.GAME_SERVERS,
                analyticsLocations: [f.A.GAME_SERVER_PAGE],
                analyticsSource: f.A.GAME_SERVER_PAGE,
            });
        }, []),
        _ = r.useMemo(
            () =>
                null == n || null == n.sku_id || "" === n.sku_id
                    ? null
                    : {
                          id: "0",
                          gameId: n.game_id,
                          name: n.name,
                          regionId: "",
                          regionName: n.region_name ?? void 0,
                          planId: n.sku_id,
                          planName: n.plan_name ?? "",
                          providerType: A,
                          serverIP: n.ip ?? void 0,
                          port: n.port ?? void 0,
                          entitlementId: "",
                      },
            [n, A],
        ),
        j = r.useCallback(() => {
            null != _ &&
                (g
                    ? (0, ly.A)(x, _)
                    : (0, lb.A)({
                          provider: A,
                          onAccept: () => {
                              (h(lS.i.TAKE_ACTION), (0, ly.A)(x, _));
                          },
                      }));
        }, [_, g, A, h, x]),
        y = r.useCallback(() => {
            (0, lb.A)({
                provider: A,
                onAccept: () => {
                    (h(lS.i.TAKE_ACTION), E());
                },
            });
        }, [A, h, E]);
    if (null == n) return null;
    let b = [l?.name, n.plan_name].filter(lE.Vq).join("  \u2022  ");
    return (0, s.jsxs)("div", {
        className: lk.E6,
        children: [
            (0, s.jsxs)("div", {
                className: lk.FG,
                children: [
                    (0, s.jsxs)("div", {
                        className: lk.wx,
                        children: [
                            (0, s.jsxs)("div", {
                                className: lk.oL,
                                children: [
                                    null != i
                                        ? (0, s.jsx)("img", { className: lk.vT, src: i, alt: "" })
                                        : d
                                          ? (0, s.jsx)("div", { className: lk.ZT, "aria-hidden": !0 })
                                          : (0, s.jsx)("div", {
                                                className: lk.iv,
                                                children: (0, s.jsx)(p.E, {
                                                    variant: "body-xs/semibold",
                                                    color: "text-muted",
                                                    children: n.name,
                                                }),
                                            }),
                                    (0, s.jsx)("div", { className: lk.iB, "aria-hidden": !0 }),
                                ],
                            }),
                            (0, s.jsxs)("div", {
                                className: lk.TK,
                                children: [
                                    (0, s.jsx)(e6.D, {
                                        variant: "heading-sm/semibold",
                                        color: "text-default",
                                        children: n.name,
                                    }),
                                    d
                                        ? (0, s.jsx)("div", { className: lk.g4, "aria-hidden": !0 })
                                        : "" !== b &&
                                          (0, s.jsx)(p.E, {
                                              variant: "body-sm/medium",
                                              color: "text-muted",
                                              children: b,
                                          }),
                                ],
                            }),
                            c &&
                                (0, s.jsx)("div", {
                                    className: lk.xG,
                                    children: (0, s.jsx)(eS.K, {
                                        variant: "secondary",
                                        icon: eT.ShopIcon,
                                        "aria-label": z.intl.string(lR.default.F5W36W),
                                        onClick: C,
                                    }),
                                }),
                        ],
                    }),
                    (0, s.jsxs)("div", {
                        className: lk.$D,
                        children: [
                            (0, s.jsxs)("div", {
                                className: lk.lj,
                                children: [
                                    (0, s.jsx)(p.E, {
                                        variant: "body-xs/semibold",
                                        color: "text-muted",
                                        children: z.intl.string(lR.default.mJlz3T),
                                    }),
                                    (0, s.jsx)(p.E, {
                                        variant: "body-sm/medium",
                                        color: "text-default",
                                        children:
                                            null != n.region_name && "" !== n.region_name ? n.region_name : "\u2014",
                                    }),
                                ],
                            }),
                            (0, s.jsxs)("div", {
                                className: lk.lj,
                                children: [
                                    (0, s.jsx)(p.E, {
                                        variant: "body-xs/semibold",
                                        color: "text-muted",
                                        children: z.intl.string(lR.default["7phwMG"]),
                                    }),
                                    null == I
                                        ? (0, s.jsx)(p.E, {
                                              variant: "body-sm/medium",
                                              color: "text-default",
                                              children: "\u2014",
                                          })
                                        : g
                                          ? (0, s.jsxs)("div", {
                                                className: lk.qy,
                                                children: [
                                                    (0, s.jsx)(p.E, {
                                                        variant: "body-sm/medium",
                                                        color: "text-default",
                                                        selectable: !0,
                                                        children: I,
                                                    }),
                                                    (0, s.jsx)(eL.D, {
                                                        className: lk.cL,
                                                        "aria-label": z.intl.string(z.t.OpuAlK),
                                                        onClick: E,
                                                        children: v
                                                            ? (0, s.jsx)(lg.CheckmarkLargeIcon, { size: "sm" })
                                                            : (0, s.jsx)(lp.CopyIcon, { size: "sm" }),
                                                    }),
                                                ],
                                            })
                                          : (0, s.jsx)(lI.A, {
                                                onClick: y,
                                                children: z.intl.string(lR.default["f+F7H3"]),
                                            }),
                                ],
                            }),
                        ],
                    }),
                    null != _ && (0, s.jsx)("div", { className: lk.PD, children: (0, s.jsx)(l_.l5, { onClick: j }) }),
                ],
            }),
            null != i && (0, s.jsx)("div", { className: lk.uV, children: (0, s.jsx)(lC.T, { imageUrl: i }) }),
        ],
    });
}
class lM extends r.Component {
    state = { hasError: !1 };
    static getDerivedStateFromError() {
        return { hasError: !0 };
    }
    componentDidCatch(e) {
        ni.A.captureException(e);
    }
    render() {
        return this.state.hasError ? null : this.props.children;
    }
}
function lP(e) {
    let { code: t } = e;
    return (0, s.jsx)(lM, { children: (0, s.jsx)(lL, { code: t }) });
}
var lD = n(643612),
    lO = n(607399),
    lG = n(164636),
    lU = n(327891),
    lw = n(503406),
    lB = n(212534),
    lH = n(820496);
function lF(e) {
    let { code: t, message: n } = e,
        [i, l, a] = (0, lG.yK)(
            [lB.A],
            () => [lB.A.getApplication(t), lB.A.isInvalidApplication(t), lB.A.getApplicationFetchState(t)],
            [t],
        ),
        o = (0, lG.bG)([P.A], () => P.A.getGuildId() ?? void 0),
        [d, c] = r.useState(!1),
        u = r.useCallback((e) => {
            e && c(!0);
        }, []),
        m = (0, tP.K)(u),
        h = r.useCallback(() => {
            eH.default.track(es.HAw.APP_DIRECTORY_PROFILE_EMBED_VIEWED, {
                application_id: t,
                device_platform: lO.Fr ? "mobile_web" : "desktop_web",
                sender_user_id: n.author.id,
                guild_id: o,
                channel_id: n.channel_id,
            });
        }, [t, o, n.author.id, n.channel_id]);
    return (r.useEffect(() => {
        (0, lw.eP)(t);
    }, [t]),
    r.useEffect(() => {
        d && a === lB.e.FETCHED && h();
    }, [d, a, h]),
    r.useEffect(() => {
        d &&
            l &&
            eH.default.track(es.HAw.APP_DIRECTORY_PROFILE_INVALID_EMBED_VIEWED, {
                device_platform: lO.Fr ? "mobile_web" : "desktop_web",
                sender_user_id: n.author.id,
                guild_id: o,
                channel_id: n.channel_id,
            });
    }, [d, o, l, n.author.id, n.channel_id]),
    l)
        ? (0, s.jsxs)(iJ.A, {
              containerRef: m,
              children: [
                  (0, s.jsx)(iJ.A.Header, { text: z.intl.string(z.t.j4KtLa) }),
                  (0, s.jsx)(iJ.A.Body, {
                      children: (0, s.jsxs)("div", {
                          className: lH.k,
                          children: [
                              (0, s.jsx)(iJ.A.Icon, { expired: !0 }),
                              (0, s.jsx)(iJ.A.Info, {
                                  expired: !0,
                                  title: z.intl.string(z.t.NaQLEx),
                                  children: z.intl.string(z.t["0H5OT2"]),
                              }),
                          ],
                      }),
                  }),
              ],
          })
        : null == i || a === lB.e.FETCHING
          ? (0, s.jsxs)(iJ.A, {
                containerRef: m,
                children: [
                    (0, s.jsx)(iJ.A.Header, { text: z.intl.string(z.t.m9hXGR) }),
                    (0, s.jsx)(iJ.A.Body, { resolving: !0 }),
                ],
            })
          : (0, s.jsx)(ee, { app: lU.Ay.createFromServer(i), linkType: $.J.APP_DISCOVERY, onView: h, message: n });
}
var lV = n(229527),
    lK = n(870136),
    lz = n(232296),
    lW = n(412728);
function lY(e) {
    let { code: t } = e,
        [n, i] = t.split("-"),
        l = (0, n0.Qi)(n, i),
        r = (0, lG.bG)([P.A], () => P.A.getGuildId());
    return ((0, e2.A)(
        {
            type: lW.z.VIEW,
            name: e1.ImpressionNames.GUILD_PRODUCT_LISTING_EMBED,
            properties: { guild_product_listing_id: i, has_entitlement: l?.has_entitlement === !0 },
        },
        { disableTrack: null == l },
    ),
    null == l || r !== n)
        ? null
        : (0, s.jsx)(lz.i, {
              guildProductListing: l,
              guildId: n,
              location: f.A.GUILD_PRODUCT_EMBED_CARD,
              cardWidth: 390,
              thumbnailHeight: 219,
          });
}
var lZ = n(484724),
    lX = n(953727);
function lq(e) {
    let { width: t = 40, height: n = 40, color: i = "currentColor", ...l } = e;
    return (0, s.jsxs)("svg", {
        ...(0, lX.A)(l),
        width: t,
        height: n,
        style: { minWidth: t, minHeight: n },
        viewBox: "0 0 40 40",
        children: [
            (0, s.jsx)("path", {
                fillRule: "evenodd",
                clipRule: "evenodd",
                d: "M20 4C15.5817 4 12 7.58172 12 12V20C12 24.4183 15.5817 28 20 28H28C32.4183 28 36 24.4183 36 20V12C36 7.58172 32.4183 4 28 4H20ZM19.5962 21.6084C19.5599 21.8126 19.717 22 19.9244 22H20.5806C20.7422 22 20.8806 21.8841 20.9088 21.7249L21.3333 19.3333H25.3333L24.9295 21.6084C24.8932 21.8126 25.0503 22 25.2577 22H25.9139C26.0756 22 26.2139 21.8841 26.2421 21.7249L26.6667 19.3333H29.0533C29.2152 19.3333 29.3537 19.217 29.3816 19.0575L29.4983 18.3908C29.534 18.1868 29.377 18 29.1699 18H26.9L27.6067 14H29.9933C30.1552 14 30.2937 13.8836 30.3216 13.7241L30.4383 13.0575C30.474 12.8535 30.317 12.6667 30.1099 12.6667H27.84L28.2438 10.3916C28.2801 10.1874 28.123 10 27.9156 10H27.2594C27.0977 10 26.9594 10.1159 26.9312 10.2751L26.5067 12.6667H22.5067L22.9105 10.3916C22.9467 10.1874 22.7897 10 22.5823 10H21.926C21.7644 10 21.6261 10.1159 21.5978 10.2751L21.1733 12.6667H18.7867C18.6248 12.6667 18.4863 12.783 18.4584 12.9425L18.3417 13.6092C18.306 13.8132 18.463 14 18.6701 14H20.94L20.2333 18H17.8467C17.6848 18 17.5463 18.1164 17.5184 18.2759L17.4017 18.9425C17.366 19.1465 17.523 19.3333 17.7301 19.3333H20L19.5962 21.6084ZM21.5669 18L22.2736 14H26.2736L25.5669 18H21.5669Z",
                fill: i,
            }),
            (0, s.jsx)("path", {
                fillRule: "evenodd",
                clipRule: "evenodd",
                d: "M9.33335 14.0208C6.11738 16.1734 4 19.8395 4 24C4 30.6274 9.37258 36 16 36C20.1604 36 23.8262 33.8829 25.979 30.6672H24.3268C22.372 33.1055 19.3683 34.6667 16 34.6667C10.109 34.6667 5.33333 29.8911 5.33333 24C5.33333 20.6315 6.89477 17.6277 9.33335 15.6729V14.0208Z",
                fill: i,
            }),
        ],
    });
}
var lJ = n(122906),
    l$ = n(401755),
    lQ = n(313977),
    l0 = n(508557);
function l1(e) {
    let { code: t } = e,
        i = (0, u.bG)([lJ.A], () => lJ.A.getGuildTemplate(t));
    if (null == i || i.state === l$.QB.RESOLVING)
        return (0, s.jsxs)(iJ.A, {
            children: [
                (0, s.jsx)(iJ.A.Header, { text: z.intl.string(z.t.Xj87Yf) }),
                (0, s.jsx)(iJ.A.Body, { resolving: !0 }),
            ],
        });
    if (i.state === l$.QB.EXPIRED)
        return (0, s.jsxs)(iJ.A, {
            children: [
                (0, s.jsx)(iJ.A.Header, { text: z.intl.string(z.t.C7ZRNw) }),
                (0, s.jsxs)(iJ.A.Body, {
                    children: [
                        (0, s.jsx)(iJ.A.Icon, { expired: !0 }),
                        (0, s.jsx)(iJ.A.Info, { expired: !0, title: z.intl.string(z.t.A6MwXE) }),
                    ],
                }),
            ],
        });
    let l = __OVERLAY__
        ? (0, s.jsx)(eh.$, { disabled: !0, variant: "secondary", text: z.intl.string(z.t.W7NTWm) })
        : (0, s.jsx)(eh.$, {
              onClick: function () {
                  null != i &&
                      i.state !== l$.QB.RESOLVING &&
                      (0, h.mM)(async () => {
                          let { default: e } = await Promise.all([
                              n.e(564787),
                              n.e(122326),
                              n.e(562772),
                              n.e(461123),
                              n.e(734187),
                              n.e(978953),
                              n.e(324866),
                              n.e(848625),
                              n.e(144472),
                              n.e(883952),
                              n.e(582486),
                              n.e(419580),
                              n.e(681009),
                              n.e(592152),
                          ]).then(n.bind(n, 72715));
                          return (t) => (0, s.jsx)(e, { ...t, guildTemplate: i });
                      });
              },
              loading: i.state === l$.QB.ACCEPTING,
              variant: "active",
              text: z.intl.string(z.t["a3Gl+e"]),
          });
    return (0, s.jsxs)(iJ.A, {
        children: [
            (0, s.jsx)(iJ.A.Header, { text: z.intl.string(z.t.kAvFkO) }),
            (0, s.jsxs)(iJ.A.Body, {
                children: [
                    (0, s.jsxs)("div", {
                        className: l0.iH,
                        children: [
                            (0, s.jsx)(lq, { className: lQ.K }),
                            (0, s.jsx)(iJ.A.Info, {
                                title: i.name,
                                children: z.intl.format(z.t.cGXXHL, { usageCount: String(i.usageCount ?? 0) }),
                            }),
                        ],
                    }),
                    l,
                ],
            }),
        ],
    });
}
var l2 = n(21599),
    l3 = n(681154),
    l5 = n(155718);
let l6 = new Set([
    l3.ContentInventoryEntryType.TOP_ARTIST,
    l3.ContentInventoryEntryType.TOP_GAME,
    l3.ContentInventoryEntryType.PLAYED_GAME,
    l3.ContentInventoryEntryType.WATCHED_MEDIA,
    l3.ContentInventoryEntryType.LISTENED_SESSION,
    l3.ContentInventoryEntryType.LAUNCHED_ACTIVITY,
]);
var l4 = n(719936),
    l9 = n(857071),
    l8 = n(46054),
    l7 = n(731068),
    se = n(207133),
    st = n(844222),
    sn = n(463930),
    si = n(251391),
    sl = n(601255),
    ss = n(562819),
    sr = n(234914),
    sa = n(658760),
    so = n(273185),
    sd = n(21299),
    sc = n(754459),
    su = n(967144),
    sm = n(342296),
    sh = n(696451),
    sg = n(218394);
function sp(e) {
    let { width: t = 14, height: n = 18, color: i = "currentColor", ...l } = e;
    return (0, s.jsx)("svg", {
        ...(0, lX.A)(l),
        width: t,
        height: n,
        viewBox: "0 0 10 14",
        fill: "none",
        children: (0, s.jsx)("path", {
            d: "M8.33325 6.33301V3.66634C8.33325 1.82834 6.83725 0.333008 4.99992 0.333008C3.16125 0.333008 1.66659 1.82834 1.66659 3.66634V6.33301C0.931252 6.33301 0.333252 6.93034 0.333252 7.66634V12.333C0.333252 13.0683 0.931252 13.6663 1.66659 13.6663H8.33325C9.06859 13.6663 9.66659 13.0683 9.66659 12.333V7.66634C9.66659 6.93034 9.06859 6.33301 8.33325 6.33301ZM4.99992 10.9997C4.44792 10.9997 3.99992 10.5517 3.99992 9.99967C3.99992 9.44767 4.44792 8.99967 4.99992 8.99967C5.55192 8.99967 5.99992 9.44767 5.99992 9.99967C5.99992 10.5517 5.55192 10.9997 4.99992 10.9997ZM6.99992 6.33301H2.99992V3.66634C2.99992 2.56367 3.89725 1.66634 4.99992 1.66634C6.10259 1.66634 6.99992 2.56367 6.99992 3.66634V6.33301Z",
            fill: i,
        }),
    });
}
var sA = n(717125),
    sf = n(376943),
    sx = n(36491),
    sI = n(752755),
    sE = n(461715),
    sv = n(381941),
    sC = n(966101);
function s_(e) {
    let { embedUrl: t, message: n, channel: i } = e,
        l = r.useRef(null),
        a = r.useRef(null),
        d = (function (e, t) {
            let n = (0, sE.CI)(e),
                i = (0, lG.bG)(
                    [sh.Ay, k.default],
                    () => {
                        let e = k.default.getId();
                        return sh.Ay.isMember(n?.guildId, e);
                    },
                    [n],
                ),
                l = (0, lG.bG)(
                    [sA.A],
                    () => null != n && n?.channelId != null && sA.A.isChannelGated(n.guildId, n.channelId),
                    [n],
                ),
                s = t.hasFlag(es.pr7.IS_CROSSPOST),
                {
                    rawMediaPostEmbedData: a,
                    guild: o,
                    parentChannel: d,
                    user: c,
                    selectedGuildId: u,
                    canAccess: m,
                } = (0, lG.cf)(
                    [sI.A, n6.A, L.A, D.default, P.A],
                    () => {
                        let e = sI.A.getMediaPostEmbed(n?.threadId)?.media,
                            t = n6.A.getGuild(n?.guildId),
                            i = L.A.getChannel(n?.channelId),
                            l = D.default.getUser(e?.author_id),
                            s = P.A.getGuildId(),
                            r = null != i && (0, sf.nc)(i);
                        return {
                            rawMediaPostEmbedData: e,
                            guild: t,
                            parentChannel: i,
                            user: l,
                            selectedGuildId: s,
                            canAccess: r,
                        };
                    },
                    [n],
                ),
                h = r.useMemo(() => {
                    let e = (0, sE.tU)({
                        mediaPostEmbedData: a,
                        guild: o,
                        parentChannel: d,
                        user: c,
                        selectedGuildId: u,
                        canAccess: m,
                    });
                    return null == e ? null : { ...e, user: c };
                }, [a, o, d, c, u, m]);
            return (
                r.useEffect(() => {
                    n?.threadId != null &&
                        (sI.A.getEmbedFetchState(n.threadId) !== sI.e.NOT_FETCHED ||
                            (i && !1 === l) ||
                            (!i && s) ||
                            (0, sx.O0)(n?.threadId));
                }, [n, i, l, s]),
                h
            );
        })(t, n),
        { setPopout: c } = (0, sc.A)(n.id, sv.Fd),
        u = (0, sd.VL)(n, i, c, !0),
        m = iT.kt.useSetting(),
        h = (0, sg.j)(),
        [g, A] = r.useState(!1),
        [x, I] = r.useState(d?.coverImage == null),
        E = (0, lG.bG)([sh.Ay, D.default], () => sh.Ay.isMember(d?.guildId, D.default.getCurrentUser()?.id), [d]),
        v = (0, lG.bG)([sh.Ay], () => (d?.authorId != null ? sh.Ay.getMember(d.guildId, d.authorId) : null)),
        C = (0, sl.A)(v?.avatarDecoration != null ? v?.avatarDecoration : d?.user?.avatarDecoration),
        [_, j, N] = r.useMemo(() => [v?.colorString ?? "inherit", v?.colorStrings ?? null, v?.colorRoleId], [v]),
        y = (0, su.gn)(v?.guildId, d?.authorId ?? void 0, j),
        { reducedMotion: b } = r.useContext(st.C),
        [T, S] = r.useState(!1),
        R = r.useCallback(() => {
            A(!0);
        }, [A]),
        M = r.useCallback(() => {
            A(!1);
        }, [A]),
        G = r.useCallback(async () => {
            null != d &&
                ((0, n$.zV)(es.HAw.MEDIA_POST_PREVIEW_EMBED_CLICKED, {
                    media_post_id: d.threadId,
                    channel_id: i.id,
                    can_access: d.canAccess,
                    is_member: E,
                }),
                d.canAccess
                    ? (0, n3.A)(es.BVt.CHANNEL(d.guildId, d.threadId, d.messageId))
                    : E
                      ? (0, n3.A)(es.BVt.CHANNEL(d.guildId, d.parentChannelId))
                      : await iG.Z2(d.guildId, {}, { channelId: d.parentChannelId }));
        }, [d, i, E]);
    if (null == d) return null;
    let U = (0, O.F_)({ avatarDecoration: C, size: (0, ss.T)(tA._3.SIZE_40), canAnimate: T }),
        w = d.user?.getAvatarURL(d.guildId, 40, T);
    function B() {
        b.enabled || S((e) => !e);
    }
    let H = d.coverImage,
        F = null != H ? (0, sa.K)(H, "png") : void 0,
        V = null != H && (0, so.ge)(H);
    return (0, s.jsxs)("div", {
        className: sC.wb,
        children: [
            (0, s.jsxs)("div", {
                className: sC.iT,
                onMouseEnter: R,
                onMouseLeave: M,
                children: [
                    !x &&
                        (!0 === d.shouldShowBlurredThumbnailImage
                            ? (0, s.jsx)("img", {
                                  src: "/assets/a4a6886d9e7caa05.jpg",
                                  alt: z.intl.string(z.t.rIbh8H),
                                  className: o()(sC.xn, { [sC.p6]: d.shouldSpoiler }),
                                  onContextMenu: u,
                                  onError: () => I(!0),
                              })
                            : (0, s.jsx)(sr.A, {
                                  src: !(h && (m || g)) && V ? F : H,
                                  backgroundSrc: F,
                                  alt: z.intl.string(z.t.rIbh8H),
                                  aspectRatio: 16 / 9,
                                  className: o()(sC.xn, { [sC.p6]: d.shouldSpoiler }),
                                  imageChildClassName: sC.q_,
                                  onContextMenu: u,
                                  onError: () => I(!0),
                              })),
                    null != d.coverImageOverlayText &&
                        (0, s.jsx)(eL.D, {
                            onClick: G,
                            children: (0, s.jsx)("div", {
                                className: sC.nx,
                                children: (0, s.jsxs)("div", {
                                    className: sC.BS,
                                    children: [
                                        (0, s.jsx)(sp, { color: nq.A.colors.WHITE.css }),
                                        (0, s.jsx)(p.E, {
                                            variant: "body-sm/semibold",
                                            color: "text-overlay-light",
                                            children: d.coverImageOverlayText,
                                        }),
                                    ],
                                }),
                            }),
                        }),
                ],
            }),
            (0, s.jsxs)("div", {
                className: sC.iQ,
                children: [
                    (0, s.jsxs)("div", {
                        className: sC.OA,
                        children: [
                            (0, s.jsx)(p.E, {
                                variant: "body-md/semibold",
                                color: "text-default",
                                className: sC.hF,
                                children: d.title,
                            }),
                            (0, s.jsx)(p.E, {
                                variant: "body-sm/normal",
                                color: "text-muted",
                                className: o()(sC.hF, sC.Fq),
                                children: d.subtitle,
                            }),
                        ],
                    }),
                    (0, s.jsxs)("div", {
                        className: sC._5,
                        children: [
                            null != d.authorId &&
                                null != w &&
                                (0, s.jsx)(sm.A, {
                                    targetElementRef: a,
                                    userId: d.authorId,
                                    guildId: d.guildId,
                                    channelId: i.id,
                                    messageId: n.id,
                                    roleId: N,
                                    avatarUrl: d.avatarUrl,
                                    newAnalyticsLocations: [f.A.AVATAR],
                                    spacing: 12,
                                    children: (e) =>
                                        (0, s.jsx)("div", {
                                            onMouseEnter: B,
                                            onMouseLeave: B,
                                            children: (0, s.jsx)(tp.eu, {
                                                ...e,
                                                ref: a,
                                                size: tA._3.SIZE_40,
                                                src: w,
                                                "aria-label": z.intl.string(z.t.KXz3XB),
                                                avatarDecoration: U,
                                            }),
                                        }),
                                }),
                            (0, s.jsxs)("div", {
                                className: sC.Ny,
                                children: [
                                    (0, s.jsxs)("div", {
                                        className: sC.O9,
                                        children: [
                                            null != d.channelName &&
                                                (0, s.jsx)(si.ImageSparkleIcon, {
                                                    size: "md",
                                                    color: "currentColor",
                                                    className: sC.Xg,
                                                }),
                                            (0, s.jsx)(eL.D, {
                                                onClick: G,
                                                className: sC.HA,
                                                children: (0, s.jsx)(e6.D, {
                                                    variant: "heading-sm/semibold",
                                                    color: "text-strong",
                                                    children: d.channelName ?? d.guildName,
                                                }),
                                            }),
                                        ],
                                    }),
                                    null != d.authorName &&
                                        (0, s.jsx)(p.E, {
                                            variant: "body-sm/medium",
                                            color: "text-muted",
                                            className: sC.wn,
                                            children: z.intl.format(z.t.voIDKa, {
                                                authorName: d.authorName,
                                                authorNameHook: function () {
                                                    return null == d
                                                        ? null
                                                        : null == d.authorId
                                                          ? (0, s.jsx)(sn.V, {
                                                                name: d.authorName,
                                                                colorString: _,
                                                                colorStrings: y,
                                                                className: sC.fh,
                                                            })
                                                          : (0, s.jsx)(
                                                                sm.A,
                                                                {
                                                                    targetElementRef: l,
                                                                    userId: d.authorId,
                                                                    guildId: d.guildId,
                                                                    channelId: i.id,
                                                                    messageId: n.id,
                                                                    roleId: N,
                                                                    avatarUrl: d.avatarUrl,
                                                                    newAnalyticsLocations: [f.A.USERNAME],
                                                                    children: (e) =>
                                                                        (0, s.jsx)(sn.V, {
                                                                            ...e,
                                                                            ref: l,
                                                                            name: d.authorName,
                                                                            colorString: _,
                                                                            colorStrings: y,
                                                                            className: sC.fh,
                                                                        }),
                                                                },
                                                                (0, tM.A)(),
                                                            );
                                                },
                                            }),
                                        }),
                                ],
                            }),
                            d.canAccess
                                ? (0, s.jsx)(eh.$, { variant: "primary", onClick: G, text: d.ctaText })
                                : (0, s.jsx)(eh.$, { onClick: G, variant: "primary", text: d.ctaText }),
                        ],
                    }),
                ],
            }),
        ],
    });
}
var sj = n(378058),
    sN = n(704413),
    sy = n(119591),
    sb = n(632623),
    sT = n(374710),
    sS = n(803306),
    sR = n(491182),
    sk = n(549587),
    sL = n(54391),
    sM = n(378570),
    sP = n(138298),
    sD = n(799704),
    sO = n(536637),
    sG = n.n(sO),
    sU = n(776579),
    sw = n(943815),
    sB = n(447215),
    sH = n(528969),
    sF = n(832038),
    sV = n(318626),
    sK = n(513653);
let sz = (e) => {
    let { reportingUserId: t, guildId: n, compact: i, channel: l, messageId: a, reportedTimestamp: d } = e,
        c = D.default.getUser(t),
        u = r.useMemo(() => (i ? (0, sw.A)((0, iR.i$)(sG()(), "LT")) : null), [i]),
        m = (0, sB.P)({ user: c, channelId: l.id, guildId: n, messageId: a })((0, tI.m2)(c, l)),
        h = null != c ? c.getAvatarURL(n, (0, tA.FT)(tA._3.SIZE_16)) : sK,
        g =
            null != c
                ? z.intl.format(sH.default["+zqXZs"], { username: c.username, onUserClick: m })
                : z.intl.string(sH.default.xpRjfS);
    return (0, s.jsxs)("div", {
        className: o()(sV.NB, sV.JZ, u),
        children: [
            (0, s.jsx)(tp.eu, { src: h, size: tA._3.SIZE_16, className: sF.my, "aria-label": "" }),
            (0, s.jsx)(p.E, { variant: "body-sm/medium", color: "text-subtle", className: sF.Xh, children: g }),
            (0, s.jsxs)(p.E, {
                variant: "body-sm/medium",
                color: "text-subtle",
                children: [
                    (0, s.jsx)("span", { className: sF.Ek, children: "\u2022" }),
                    (0, s.jsx)(sU.A, { timestamp: d, className: sF.vE }),
                ],
            }),
        ],
    });
};
var sW = n(942925);
function sY(e) {
    let { message: t, snapshot: n, index: i } = e,
        l = r.useMemo(() => new iP(t, n, i), [t, n, i]),
        a = (0, u.bG)(
            [L.A, D.default, M.A, te.A, n6.A, i_.A],
            () => l.getForwardInfo(L.A, D.default, M.A, te.A, n6.A, i_.A).footerInfo,
            [l],
            m.A,
        ),
        o = r.useCallback(() => {
            let e = L.A.getChannel(t.channel_id),
                n = n6.A.getGuild(e?.guild_id),
                i = t.messageReference?.channel_id,
                l = ea.Ay.getCurrentlySelectedChannelId(),
                s = sD.Ay.getCurrentSidebarChannelId(t.messageReference?.channel_id),
                r = l === i && s === e?.id;
            null == e ||
                null == n ||
                r ||
                null == i ||
                (sP.A.openModReportAsSidebar({ channelId: e.id, baseChannelId: i, guildId: e.guild_id }),
                (0, sM.iN)(i),
                eH.default.track(es.HAw.MODERATOR_REPORT_ORIGINAL_MESSAGE_LINK_CLICKED, {
                    moderator_report_id: t.channel_id,
                    destination_channel_id: i,
                    destination_message_id: t.id,
                }));
        }, [t]);
    return null == a
        ? null
        : (0, s.jsxs)(eL.D, {
              className: sW.xQ,
              onClick: o,
              "aria-label": a.accessibilityLabel,
              children: [
                  null != a.originIconUrl
                      ? (0, s.jsx)("img", { className: sW.yl, src: a.originIconUrl, alt: "" })
                      : null,
                  (0, s.jsx)(p.E, {
                      className: sW.PJ,
                      variant: "body-sm/medium",
                      color: "none",
                      children: `${a.originLabel}  \u{2022}  ${a.timestampLabel}`,
                  }),
                  (0, s.jsx)(iC.ChevronSmallRightIcon, { size: "xxs", color: nq.A.colors.TEXT_MUTED }),
              ],
          });
}
function sZ(e) {
    let { mergedMessageRecord: t, content: n, channel: i, reportingUserId: l, reportedTimestamp: a } = e,
        o = (0, tI.m2)(t.author, i),
        {
            onClickUsername: d,
            onClickAvatar: c,
            onPopoutRequestClose: u,
            showUsernamePopout: m,
            showAvatarPopout: h,
        } = (function (e, t) {
            let { popouts: n, setPopout: i } = (0, sc.A)(e.id, sv.Fd),
                { usernameProfile: l, avatarProfile: s } = n,
                a = (0, sd.m)(e, t, l, i);
            return {
                onClickUsername: a,
                onClickAvatar: (0, sd.Jo)(s, i),
                onPopoutRequestClose: r.useCallback(
                    () => i({ usernameProfile: !1, avatarProfile: !1, referencedUsernameProfile: !1 }),
                    [i],
                ),
                showUsernamePopout: l,
                showAvatarPopout: s,
            };
        })(t, i);
    return (0, s.jsx)(sR.A, {
        childrenExecutedCommand: (0, s.jsx)(sz, {
            reportingUserId: l,
            guildId: i.guild_id,
            channel: i,
            messageId: t.id,
            reportedTimestamp: a,
            compact: !1,
        }),
        childrenHeader: (0, s.jsx)(sk.Ay, {
            message: t,
            channel: i,
            author: o,
            guildId: i.guild_id,
            hideTimestamp: !0,
            onClickUsername: d,
            onClickAvatar: c,
            onPopoutRequestClose: u,
            showUsernamePopout: m,
            showAvatarPopout: h,
            renderPopout: sL.A,
            compact: !1,
            displayCompactAvatars: !1,
        }),
        childrenMessageContent: (0, s.jsx)(iy.Ay, { message: t, content: n, compact: !1 }),
        disableInteraction: !0,
        compact: !1,
        className: sW.iU,
        author: o,
    });
}
function sX(e) {
    let { message: t, snapshot: n, index: i, renderAccessories: l } = e,
        [a, o] = r.useState(void 0);
    r.useEffect(() => {
        n?.moderatorReport?.reported_user_id != null &&
            (0, sS.wz)(n.moderatorReport.reported_user_id)
                .then((e) => {
                    o(e);
                })
                .catch(() => {});
    }, [n?.moderatorReport?.reported_user_id]);
    let d = r.useMemo(() => {
            let e = (0, iU.A)(t, n);
            return null != a && n?.moderatorReport?.reported_user_id != null ? e.set("author", a) : e;
        }, [t, n, a]),
        c = iT.hD.useSetting(),
        m = iT.rs.useSetting(),
        h = (0, ij.S)((d.editedTimestamp ?? d.timestamp).valueOf()),
        {
            content: g,
            hasSpoilerEmbeds: p,
            hasBailedAst: A,
        } = (0, ib.A)(d, {
            hideSimpleEmbedContent: c && m,
            allowList: h,
            allowHeading: h,
            allowLinks: !0,
            previewLinkTarget: !0,
        }),
        f = (0, u.bG)([L.A], () => L.A.getChannel(t.channel_id));
    return null == f
        ? null
        : (0, s.jsx)(
              "div",
              {
                  className: sW.kL,
                  children: (0, s.jsxs)("div", {
                      className: sW.Qs,
                      children: [
                          (0, s.jsx)(sZ, {
                              mergedMessageRecord: d,
                              content: g,
                              channel: f,
                              reportingUserId: n?.moderatorReport?.reporting_user_id,
                              reportedTimestamp: t.timestamp,
                          }),
                          l({
                              channelMessageProps: { message: d, channel: f, compact: !1 },
                              hasSpoilerEmbeds: p,
                              hasBailedAst: A,
                              isInteracting: !1,
                              isMessageSnapshot: !0,
                              renderThreadAccessory: !1,
                              className: sW.Mf,
                          }),
                          (0, s.jsx)(sY, { message: t, snapshot: n, index: i }),
                      ],
                  }),
              },
              i,
          );
}
function sq(e) {
    let { message: t, renderAccessories: n } = e;
    return (0, s.jsx)(s.Fragment, {
        children: t.messageSnapshots.map((e, i) =>
            (0, s.jsx)(sX, { message: t, snapshot: e, index: i, renderAccessories: n }, i),
        ),
    });
}
var sJ = n(302031),
    s$ = n(738188),
    sQ = n(123292);
function s0(e) {
    return sG()().diff(sG().unix(e), "days");
}
function s1(e, t) {
    return t && e > 30 ? z.intl.string(z.t["8qYr4l"]) : z.intl.formatToPlainString(z.t.eevFb6, { daysAgo: e });
}
var s2 = n(945810);
let s3 = (0, s2.mj)({
    name: "2026-09-safety-warning-age-text",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
});
function s5(e) {
    return s3.useConfig({ location: e }).enabled;
}
var s6 = n(239093),
    s4 = n(798362);
function s9(e) {
    let t = s5("safety_warning_system_message");
    if (null == e.message.embeds || null == e.message.embeds[0].fields) return null;
    let i = e.message.embeds[0],
        l = i.fields?.find((e) => e.rawName === s6.AT.CLASSIFICATION_ID) ?? void 0,
        r = l?.rawValue ?? void 0,
        a = i.fields?.find((e) => e.rawName === s6.AT.INCIDENT_TIMESTAMP) ?? void 0,
        o = null == a || null == a.rawValue ? void 0 : parseFloat(a.rawValue);
    return null == r || null == o
        ? null
        : (0, s.jsxs)(eL.D, {
              onClick: function () {
                  null != r &&
                      (0, h.mM)(async () => {
                          let { default: e } = await Promise.all([
                              n.e(252964),
                              n.e(324558),
                              n.e(483518),
                              n.e(637867),
                              n.e(51194),
                              n.e(668615),
                          ]).then(n.bind(n, 163002));
                          return (t) =>
                              (0, s.jsx)(e, {
                                  classificationId: r,
                                  source: s6.XN.SystemDM,
                                  transitionState: t.transitionState,
                                  onClose: t.onClose,
                              });
                      });
              },
              className: s4.o3,
              children: [
                  (0, s.jsxs)("div", {
                      className: s4.qZ,
                      children: [
                          (0, s.jsxs)("div", {
                              className: s4.U1,
                              children: [
                                  (0, s.jsx)(s$.WarningIcon, {
                                      className: s4.QW,
                                      color: nq.A.colors.ICON_FEEDBACK_CRITICAL,
                                  }),
                                  (0, s.jsx)(p.E, {
                                      variant: "body-md/semibold",
                                      children: z.intl.string(z.t["4CxGXi"]),
                                  }),
                              ],
                          }),
                          (0, s.jsx)("div", {
                              className: s4.VU,
                              children: (0, s.jsx)(p.E, { variant: "body-xs/medium", children: s1(s0(o), t) }),
                          }),
                          (0, s.jsx)("div", {
                              className: s4.vv,
                              children: (0, s.jsx)(p.E, {
                                  variant: "body-md/normal",
                                  color: "text-muted",
                                  children: z.intl.string(z.t["5CLb0A"]),
                              }),
                          }),
                      ],
                  }),
                  (0, s.jsx)("div", {
                      className: s4.xQ,
                      children: (0, s.jsx)(sQ.Q, { text: z.intl.string(z.t.zKnzwm), variant: "secondary" }),
                  }),
              ],
          });
}
var s8 = n(28863),
    s7 = n(393033),
    re = n(975430);
function rt(e) {
    let { classificationId: t } = e;
    return (0, s.jsx)(s8.Anchor, {
        onClick: function () {
            (0, h.mM)(async () => {
                let { default: e } = await Promise.all([
                    n.e(252964),
                    n.e(324558),
                    n.e(483518),
                    n.e(637867),
                    n.e(51194),
                    n.e(668615),
                ]).then(n.bind(n, 163002));
                return (n) =>
                    (0, s.jsx)(e, {
                        classificationId: t,
                        source: s6.XN.SystemDM,
                        transitionState: n.transitionState,
                        onClose: n.onClose,
                    });
            });
        },
        className: re.zh,
        children: z.intl.string(z.t.QsqdXC),
    });
}
function rn(e) {
    let { learnMoreLink: t } = e;
    return (0, s.jsx)(s8.Anchor, { className: re.zh, href: t, children: z.intl.string(z.t["8/GdRB"]) });
}
function ri(e) {
    let { ctaType: t, classificationId: n, learnMoreLink: i } = e;
    switch (t) {
        case s6.xw.POLICY_VIOLATION_DETAIL:
            if (null == n) return null;
            return (0, s.jsx)(rt, { classificationId: n });
        case s6.xw.LEARN_MORE_LINK:
            if (null == i) return null;
            return (0, s.jsx)(rn, { learnMoreLink: i });
        default:
            return null;
    }
}
function rl(e) {
    let { iconType: t } = e,
        n = {
            default: (0, s.jsx)(e5.AnnouncementsIcon, { size: "xs", color: nq.A.colors.TEXT_LINK.css }),
            danger: (0, s.jsx)(s$.WarningIcon, { color: nq.A.colors.ICON_FEEDBACK_CRITICAL }),
        };
    return null != t && t in n ? (0, s.jsx)("div", { className: re.Kk, children: n[t] }) : null;
}
function rs(e) {
    let { children: t, theme: n } = e,
        i = { default: re._y, danger: re.yk };
    return (0, s.jsx)("div", { className: i[n ?? "default"], children: t });
}
function rr(e) {
    let t = s5("safety_warning_system_message");
    if (null == e.embed || null == e.embed.fields) return null;
    let n = (0, s7.f4)(e.embed);
    return null == n
        ? null
        : (0, s.jsxs)("div", {
              className: re.o3,
              children: [
                  (0, s.jsxs)("div", {
                      className: re.qZ,
                      children: [
                          (0, s.jsxs)("div", {
                              className: re.U1,
                              children: [
                                  (0, s.jsx)(rl, { iconType: n.icon }),
                                  (0, s.jsx)(p.E, { variant: "body-md/semibold", children: n.header }),
                              ],
                          }),
                          (0, s.jsx)("div", {
                              className: re.VU,
                              children: (0, s.jsx)(p.E, {
                                  variant: "body-xs/medium",
                                  children: s1(s0(n.timestamp ?? 0), t),
                              }),
                          }),
                          (0, s.jsx)("div", {
                              className: re.vv,
                              children: (0, s.jsx)(p.E, {
                                  variant: "body-md/normal",
                                  color: "text-muted",
                                  children: n.body,
                              }),
                          }),
                      ],
                  }),
                  (0, s.jsx)(rs, {
                      theme: n.theme,
                      children: n.ctas?.map((e) =>
                          (0, s.jsx)(
                              ri,
                              { ctaType: e, classificationId: n.classification_id, learnMoreLink: n.learn_more_link },
                              e,
                          ),
                      ),
                  }),
              ],
          });
}
var ra = n(44724),
    ro = n(227327),
    rd = n(638495),
    rc = n(821609),
    ru = n(429913),
    rm = n(976860),
    rh = n(871123),
    rg = n(439303),
    rp = n(353281),
    rA = n(832163),
    rf = n(637893),
    rx = n(376680),
    rI = n(317560),
    rE = n(897723),
    rv = n(561573),
    rC = n(288106),
    r_ = n(906383),
    rj = n(421108),
    rN = n(69236),
    ry = n(91556);
function rb(e) {
    let t,
        n,
        { applicationId: i, skuIds: l, promotion: r, analyticsLocations: a } = e,
        o =
            ((t = (0, rN.W8)()),
            (n = (0, u.bG)(
                [rv.A],
                () =>
                    (function (e) {
                        let { skuIds: t, promotion: n, getOffersForSkuId: i, hasEligibleNitro: l } = e;
                        if (
                            l ||
                            null == n ||
                            (null != n.endsAt && null == (0, rj.ZH)(n.endsAt)) ||
                            n.rewardStatus === rC.GM.CONSUMED ||
                            !(0, r_.ad)(
                                (0, r_.A)({
                                    flavor: n.flavor,
                                    rewardRequirements: n.rewardRequirements,
                                    hasEligibleNitro: l,
                                    currentPlanId: null,
                                }),
                            )
                        )
                            return null;
                        for (let e of t)
                            for (let t of i(e) ?? [])
                                if (
                                    t.promotionId === n.id &&
                                    t.purchaseTypes.includes(rC.QK.SELF_PURCHASE) &&
                                    t.rewardStatus !== rC.GM.CONSUMED
                                )
                                    return n;
                        return null;
                    })({
                        skuIds: l,
                        promotion: r,
                        getOffersForSkuId: (e) => rv.A.getOffersForSkuId(e),
                        hasEligibleNitro: t,
                    }),
                [l, r, t],
            )),
            (0, rj.tm)(n?.endsAt) ? null : n);
    return null == o
        ? null
        : (0, s.jsx)(ry.T, { applicationId: i, analyticsLocations: a, rewardRequirements: o.rewardRequirements });
}
var rT = n(812095),
    rS = n(240248),
    rR = n(936785),
    rk = n(879043),
    rL = n(647474),
    rM = n(943664);
function rP(e) {
    let { promotion: t } = e,
        n = (0, rk.j)(t, "storefront.headerText"),
        i = (0, rj.tm)((0, rS.uJ)(n) ? null : t?.endsAt);
    if (null == t || (0, rS.uJ)(n) || i) return null;
    let l = "nitro" === t.flavor ? tg.NitroWheelIcon : (0, rR.LZ)(t.pdp?.icon ?? null),
        a = "nitro" === t.flavor;
    return (0, s.jsx)(rL.A, {
        className: rM.vK,
        color: a ? "nitro-pink" : void 0,
        children: (0, s.jsxs)("div", {
            className: rM.Qs,
            children: [
                null != l && r.createElement(l, { size: "xs", color: "currentColor", className: rM.Kk }),
                (0, s.jsx)(p.E, { variant: "body-sm/normal", color: "currentColor", children: (0, rT.U)(n) }),
            ],
        }),
    });
}
var rD = n(661070);
function rO(e) {
    let { guildOrApplication: t, skuIds: n, destinationGuildId: i, channelId: l, messageId: a } = e,
        d = (0, rd.k)(),
        c = (0, rf._)("SocialLayerStorefrontEmbed"),
        m = "guild" === t.type ? t.guildId : void 0,
        h = "application" === t.type ? t.applicationId : void 0,
        g = (0, rx.A)({ applicationId: h, guildId: m }),
        p = g?.storefront,
        A = h ?? p?.applicationId,
        I = (0, ru.h)(A),
        E = p?.application?.name ?? I?.name ?? null,
        v = "guild" === t.type ? t.guildId : ((0, rh.n5)(A) ?? null),
        C = (0, u.yK)([ew.A], () => (null == A ? [] : n.filter((e) => ew.A.get(e)?.applicationId === A)), [n, A]),
        { analyticsLocations: _ } = (0, x.Ay)(f.A.SLAYER_STOREFRONT_EMBED),
        j = r.useMemo(() => ({ pageSection: "storefront_embed", placement: rg.Ye.MULTI_SKU_EMBED }), []),
        N = r.useCallback(() => {
            (null != A &&
                eH.default.track(es.HAw.SLAYER_STOREFRONT_EMBED_SHOP_ALL_CLICKED, {
                    application_id: A,
                    application_name: E,
                    guild_id: v,
                    destination_guild_id: i,
                    channel_id: l,
                    message_id: a,
                    sku_ids: C,
                    sku_count: C.length,
                }),
                (0, ra.default)("guild" === t.type ? { guildId: t.guildId } : { applicationId: t.applicationId }));
        }, [A, E, l, i, t, a, v, C]),
        y = r.useCallback(
            (e, t) => {
                let { skuId: n, applicationId: i } = t;
                (0, rI.R)({ skuId: n, applicationId: i, isStorefront: !1, analyticsLocations: _, contextKey: d });
            },
            [_, d],
        ),
        b = r.useCallback(
            (e, t, n) => {
                if (null == A) return;
                let i = rA.A.getStorefrontState(A)?.activePage ?? 0;
                (0, rm.bG)(es.BVt.COLLECTIBLES_SHOP_GAME_SHOP(A, i, e, n));
            },
            [A],
        );
    if (!c) return null;
    if (g?.state === "loading")
        return (0, s.jsx)("div", { className: o()(rD.kL, rD.g4), children: (0, s.jsx)(tH.y, {}) });
    if (null == p || null == A || 0 === C.length) return null;
    let T = Object.values(p.promotions)[0] ?? null,
        S = (0, rh.NH)(p),
        R = p.logoAssetId ?? p.lightThemeLogoAssetId,
        k = null != R ? (0, n8.YE)(A, R, 128) : null;
    return (0, s.jsx)(rc.N, {
        theme: es.NJ8.DARK,
        children: (e) =>
            (0, s.jsxs)("div", {
                className: o()(rD.kL, e),
                children: [
                    (0, s.jsx)("div", {
                        "aria-hidden": !0,
                        className: rD.Tp,
                        children:
                            null != S &&
                            (0, s.jsx)("div", { className: rD.iL, style: { backgroundImage: `url(${S})` } }),
                    }),
                    (0, s.jsx)("div", {
                        className: rD.wx,
                        children: (0, s.jsxs)("div", {
                            className: rD.VW,
                            children: [
                                null != k && (0, s.jsx)("img", { className: rD.wm, src: k, alt: "" }),
                                (0, s.jsx)(e6.D, {
                                    className: rD.DD,
                                    variant: "heading-sm/semibold",
                                    color: "text-overlay-light",
                                    lineClamp: 1,
                                    children: p.title,
                                }),
                                (0, s.jsxs)("div", {
                                    className: rD.$s,
                                    children: [
                                        (0, s.jsx)(rb, {
                                            applicationId: A,
                                            skuIds: C,
                                            promotion: T,
                                            analyticsLocations: _,
                                        }),
                                        (0, s.jsx)(eh.$, {
                                            variant: "overlay-secondary",
                                            size: "sm",
                                            icon: eT.ShopIcon,
                                            text: z.intl.string(z.t.RSyoZu),
                                            onClick: N,
                                        }),
                                    ],
                                }),
                            ],
                        }),
                    }),
                    (0, s.jsx)(rg.E9, {
                        newValue: j,
                        children: (0, s.jsx)(rp.J, {
                            viewProductDetails: b,
                            children: (0, s.jsx)("div", {
                                className: o()(rD.Vg, { [rD.Me]: C.length % 2 == 1 }),
                                children: C.map((e, t) =>
                                    (0, s.jsx)(
                                        "div",
                                        {
                                            className: o()(rD.ux, { [rD.Xv]: 0 === t && C.length % 2 == 1 }),
                                            children: (0, s.jsx)(rE.Ay, {
                                                className: rD.Nr,
                                                skuId: e,
                                                positionInSection: t,
                                                variant: rE.s6.SMALL,
                                                onClick: y,
                                                analyticsLocations: _,
                                                disableMultiSelect: !0,
                                            }),
                                        },
                                        e,
                                    ),
                                ),
                            }),
                        }),
                    }),
                    (0, s.jsx)(rP, { promotion: T }),
                ],
            }),
    });
}
var rG = n(50777),
    rU = n(288254),
    rw = n(319060),
    rB = n(812282),
    rH = n(265872),
    rF = n(383055),
    rV = n(188645),
    rK = n(256449),
    rz = n(832628),
    rW = n(148355),
    rY = n(3026),
    rZ = n(862482),
    rX = n(305866),
    rq = n(847374),
    rJ = n(964486),
    r$ = n(235986),
    rQ = n(624793),
    r0 = n(103048),
    r1 = n(87719),
    r2 = n(725807),
    r3 = n(898578),
    r5 = n(850992),
    r6 = n(203982),
    r4 = n(698279),
    r9 = n(665055),
    r8 = n(844749);
function r7(e) {
    (eH.default.track(es.HAw.PREMIUM_PROMOTION_OPENED, {
        location_page: null != e.guild_id ? es.liQ.GUILD_CHANNEL : es.liQ.DM_CHANNEL,
        location_section: es.JJy.STICKER_POPOUT,
    }),
        (0, r1.e)());
}
function ae(e) {
    let { sticker: t, description: n } = e;
    return (0, s.jsxs)(r$.A, {
        children: [
            (0, s.jsx)(rW.A, { sticker: t, size: 48, isInteracting: !0 }),
            (0, s.jsxs)(r$.A, {
                direction: r$.A.Direction.VERTICAL,
                justify: r$.A.Justify.CENTER,
                className: r8.bM,
                children: [
                    (0, s.jsx)(p.E, { variant: "body-md/semibold", children: (0, s.jsx)(rY.A, { children: t.name }) }),
                    null != n && (0, s.jsx)(p.E, { variant: "body-sm/normal", children: n }),
                ],
            }),
        ],
    });
}
function at(e) {
    let { closePopout: t, sticker: n, channel: i, refreshPositionKey: l } = e,
        [a, o, d] = (0, u.yK)(
            [r3.A],
            () => [r3.A.getStickerPack(n.pack_id), !r3.A.hasLoadedStickerPacks, r3.A.isPremiumPack(n.pack_id)],
            [n],
        ),
        c = (function (e) {
            let { sticker: t, stickerPack: n } = e;
            return r.useMemo(
                () =>
                    null == n
                        ? []
                        : n.stickers
                              .slice(0, 4)
                              .reduce((e, n) => (3 !== e.length && n.id !== t.id ? e.concat(n) : e), []),
                [t, n],
            );
        })({ sticker: n, stickerPack: a });
    (0, rK.Sr)(n.pack_id);
    let m = (0, rK.pD)(i),
        h = { refreshPositionKey: l, channel: i },
        g = r.useRef(h);
    return (r.useEffect(() => {
        g.current = h;
    }),
    r.useEffect(() => {
        let { refreshPositionKey: e } = g.current;
        e();
    }, [o]),
    r.useEffect(() => {
        let { channel: e } = g.current;
        eH.default.track(es.HAw.OPEN_POPOUT, {
            type: es.JJy.STICKER_POPOUT,
            guild_id: e.getGuildId(),
            sticker_pack_id: n.pack_id,
            ...(0, n$.dI)(e),
        });
    }, [n.pack_id]),
    o || null == a)
        ? (0, s.jsx)(rV.Y0, { className: r9.v0 })
        : (0, s.jsx)(rX.l, {
              "aria-label": n.name,
              children: (0, s.jsxs)(rV.Uq, {
                  className: r9.Bm,
                  children: [
                      (0, s.jsx)(e6.D, { variant: "heading-sm/semibold", children: n.name }),
                      (0, s.jsx)(p.E, {
                          variant: "body-sm/normal",
                          children: d
                              ? z.intl.format(z.t.auckXz, { stickerPackName: a.name })
                              : z.intl.format(z.t.OzB6e3, { stickerPackName: a.name }),
                      }),
                      (0, s.jsx)("ul", {
                          className: r9.pQ,
                          children: c.map((e) => (0, s.jsx)(rW.A, { isInteracting: !0, size: 80, sticker: e }, e.id)),
                      }),
                      d &&
                          (0, s.jsx)("div", {
                              className: r9.j0,
                              children: (0, s.jsx)(
                                  eh.$,
                                  {
                                      variant: "secondary",
                                      size: "sm",
                                      text: z.intl.string(z.t.GPy3Ar),
                                      autoFocus: !0,
                                      onClick: function () {
                                          null != a &&
                                              (d &&
                                                  (function (e) {
                                                      let { stickerPack: t, stickerPickerCategories: n } = e;
                                                      r6._.dispatchToLastSubscribed(es.jej.OPEN_EXPRESSION_PICKER, {
                                                          activeView: r4.kx.STICKER,
                                                      });
                                                      let i = n.findIndex((e) => e.id === t.id);
                                                      -1 !== i && r5.bM.setActiveCategoryIndex(i);
                                                  })({ stickerPack: a, stickerPickerCategories: m }),
                                              t());
                                      },
                                  },
                                  "view-sticker-pack",
                              ),
                          }),
                  ],
              }),
          });
}
function an(e) {
    let t,
        { sticker: n, channel: i, closePopout: l, refreshPositionKey: a } = e,
        [d, c] = r.useState(null),
        [m, h] = r.useState(!1),
        g = D.default.getCurrentUser(),
        A = tq.Ay.canUseCustomStickersEverywhere(g),
        f = (0, u.bG)([n6.A], () => n6.A.getGuild(n.guild_id)),
        x = null != f,
        [I, E] = r.useState(!1),
        [v, C] = r.useState(null),
        _ = r.useMemo(
            () => ({
                page: null != i.guild_id ? es.liQ.GUILD_CHANNEL : es.liQ.DM_CHANNEL,
                section: es.JJy.STICKER_POPOUT,
            }),
            [i.guild_id],
        ),
        { current: j } = r.useRef({ guild_id: i.getGuildId(), ...(0, n$.dI)(i) }),
        N = { stickerSourceGuild: f, refreshPositionKey: a },
        y = r.useRef(N);
    (r.useEffect(() => {
        y.current = N;
    }),
        r.useEffect(() => {
            let { stickerSourceGuild: e } = y.current;
            !(async function () {
                if (null == e || e.features.has(es.GuildFeatures.DISCOVERABLE)) {
                    var t;
                    c(
                        await ((t = n.id),
                        n4.Bo.get({ url: es.Rsh.STICKER_GUILD_DATA(t), oldFormErrors: !0, rejectWithError: !0 })
                            .then((e) => (e?.body != null ? (0, iG.jE)(e.body) : null))
                            .catch(() => null)),
                    );
                }
                h(!0);
            })();
        }, [n.id, x]));
    let b = n.guild_id === i.getGuildId(),
        T = null != d,
        S = !1,
        R = "Custom Sticker Popout";
    A
        ? (t = x
              ? b
                  ? z.intl.string(z.t.fZ0DiG)
                  : z.intl.string(z.t["1f6D9m"])
              : T
                ? z.intl.string(z.t.yHmoR9)
                : z.intl.string(z.t.vZaScH))
        : x
          ? ((t = b ? z.intl.string(z.t.jNphpt) : z.intl.string(z.t.lyD5ZW)),
            (S = !0),
            (R = "Custom Sticker Popout (Upsell)"))
          : T
            ? ((t = z.intl.string(z.t.IuXYch)), (S = !0), (R = "Custom Sticker Popout (Upsell)"))
            : ((t = z.intl.format(z.t.hGWuxU, {
                  openPremiumSettings: () => {
                      (r7(i), l());
                  },
              })),
              (R = "Custom Sticker Popout (Soft Upsell)"));
    let k = !S && !x && T && A;
    return (r.useEffect(() => {
        let { refreshPositionKey: e } = y.current;
        e();
    }, [m, d]),
    (0, rJ.Ay)(() => {
        eH.default.track(es.HAw.OPEN_POPOUT, { type: R, ...j });
    }),
    m)
        ? (0, s.jsx)(rX.l, {
              "aria-label": n.name,
              children: (0, s.jsxs)(rV.Uq, {
                  className: r8.Bm,
                  children: [
                      (function () {
                          async function e() {
                              if (null == d || x) return;
                              l();
                              let e = d.id;
                              try {
                                  (await iD.A.joinGuild(e), iD.A.transitionToGuildSync(e));
                              } catch {}
                          }
                          return (0, s.jsxs)("div", {
                              className: r8.gH,
                              children: [
                                  (0, s.jsx)(ae, { description: t, sticker: n }),
                                  S &&
                                      (0, s.jsx)(r2.A, {
                                          className: r8.lI,
                                          subscriptionTier: nb.pe.TIER_2,
                                          size: rZ.$n.Sizes.SMALL,
                                          fullWidth: !0,
                                          textOptions: { textOverride: z.intl.string(z.t["gl/XHJ"]) },
                                          onSubscribeModalClose: (t) => (t ? e() : l()),
                                          postSuccessGuild: x || null == d ? void 0 : d,
                                          premiumModalAnalyticsLocation: _,
                                      }),
                                  k &&
                                      (0, s.jsx)("div", {
                                          "data-button-hoisted-classname-wrapper": !0,
                                          className: r8.lI,
                                          children: (0, s.jsx)(eh.$, {
                                              variant: "primary",
                                              size: "sm",
                                              text: z.intl.string(z.t.riu2R5),
                                              fullWidth: !0,
                                              autoFocus: !0,
                                              onClick: e,
                                          }),
                                      }),
                              ],
                          });
                      })(),
                      (null != f || null != d) &&
                          (function () {
                              if (!T && !x) return;
                              let e = (d?.stickers ?? [])
                                      .slice(0, 13)
                                      .filter((e) => e.id !== n.id)
                                      .slice(0, 12),
                                  t = null != d ? rQ.GO.createFromDiscoverableGuild(d) : rQ.GO.createFromGuildRecord(f);
                              return (0, s.jsxs)("div", {
                                  className: r8.tl,
                                  children: [
                                      (0, s.jsx)(p.E, {
                                          variant: "body-sm/normal",
                                          color: "text-subtle",
                                          className: r8.YW,
                                          children: x ? z.intl.string(z.t.kx6pEG) : z.intl.string(z.t.pDE7Gb),
                                      }),
                                      (0, s.jsx)(r0.G7, {
                                          expressionSourceGuild: t,
                                          hasJoinedExpressionSourceGuild: x,
                                          isDisplayingJoinGuildButtonInPopout: k,
                                          closePopout: l,
                                      }),
                                      !x &&
                                          (0, s.jsxs)(s.Fragment, {
                                              children: [
                                                  (0, s.jsx)(eL.D, {
                                                      onClick: function () {
                                                          (a(), E(!I));
                                                      },
                                                      className: r8.wK,
                                                      children: (0, s.jsxs)(r$.A, {
                                                          children: [
                                                              (0, s.jsx)(p.E, {
                                                                  className: r8.__invalid_showMoreEmojisLabel,
                                                                  variant: "body-xs/normal",
                                                                  color: "none",
                                                                  children: z.intl.string(z.t.vtH5hn),
                                                              }),
                                                              (0, s.jsx)(rq.ChevronSmallDownIcon, {
                                                                  size: "md",
                                                                  color: "currentColor",
                                                                  className: o()(r8.ZB, { [r8.cP]: !I }),
                                                              }),
                                                          ],
                                                      }),
                                                  }),
                                                  I &&
                                                      (0, s.jsx)(r$.A, {
                                                          wrap: r$.A.Wrap.WRAP,
                                                          align: r$.A.Align.START,
                                                          justify: r$.A.Justify.START,
                                                          className: r8.LX,
                                                          children: e.map((e) =>
                                                              (0, s.jsx)(
                                                                  tw.m,
                                                                  {
                                                                      text: e.name,
                                                                      ...rV.Uk,
                                                                      children: (0, s.jsx)(
                                                                          "div",
                                                                          {
                                                                              className: o()(r8.Th, {
                                                                                  [r9.vT]: null != v && v !== e.id,
                                                                              }),
                                                                              onMouseEnter: () => {
                                                                                  C(e.id);
                                                                              },
                                                                              onMouseLeave: () => {
                                                                                  C(null);
                                                                              },
                                                                              children: (0, s.jsx)(rW.A, {
                                                                                  size: 32,
                                                                                  enlargeOnInteraction: !0,
                                                                                  enlargeWithName: !1,
                                                                                  enlargeScaleFactor: 2,
                                                                                  isInteracting: v === e.id,
                                                                                  sticker: e,
                                                                              }),
                                                                          },
                                                                          e.id,
                                                                      ),
                                                                  },
                                                                  e.id,
                                                              ),
                                                          ),
                                                      }),
                                              ],
                                          }),
                                  ],
                              });
                          })(),
                  ],
              }),
          })
        : (0, s.jsx)(rV.Y0, { className: r9.v0 });
}
function ai(e) {
    let { channel: t, closePopout: n, sticker: i } = e;
    return (0, s.jsx)(rX.l, {
        "aria-label": i.name,
        children: (0, s.jsx)(rV.Uq, {
            className: r9.Bm,
            children: (0, s.jsx)(ae, {
                sticker: i,
                description: z.intl.format(z.t.hGWuxU, {
                    openPremiumSettings: () => {
                        (n(), r7(t));
                    },
                }),
            }),
        }),
    });
}
let al = function (e) {
    let { renderableSticker: t, channel: n, closePopout: i, refreshPositionKey: l } = e,
        [r, a] = (0, rK.Zq)(t, !0);
    return null != r && (0, sj.FD)(r)
        ? (0, s.jsx)(at, { sticker: r, closePopout: i, channel: n, refreshPositionKey: l })
        : null != r && (0, sj.Xw)(r)
          ? (0, s.jsx)(an, { sticker: r, channel: n, closePopout: i, refreshPositionKey: l })
          : a
            ? (0, s.jsx)(ai, { channel: n, closePopout: i, sticker: t })
            : (0, s.jsx)(rV.Y0, {});
};
var as = n(751686);
let ar = (0, rS.xI)(rw.A.STICKERS_CONSTANTS_STICKER_DIMENSION),
    aa = (e) => {
        let { renderableSticker: t, channel: n, isInteracting: i } = e,
            l = r.useRef(null),
            [a, o] = r.useState(!0),
            [d, c] = r.useState(String(Date.now())),
            [u] = (0, rK.Zq)(t, i),
            { analyticsLocations: m } = (0, x.Ay)(f.A.STICKER_MESSAGE),
            h = (0, s.jsxs)("span", {
                className: as.Zl,
                children: [
                    (0, s.jsx)(rB.StickerSmallIcon, { size: "xs", color: "currentColor", className: as.lA }),
                    (u ?? t).name,
                ],
            });
        return (0, s.jsx)(x.f5, {
            value: m,
            children: (0, s.jsx)("div", {
                className: as.be,
                children: (0, s.jsx)(rH.Y, {
                    align: "center",
                    animation: rH.Y.Animation.TRANSLATE,
                    positionKey: d,
                    onRequestClose: () => {
                        o(!0);
                    },
                    renderPopout: (e) =>
                        (0, s.jsx)(al, {
                            ...e,
                            renderableSticker: t,
                            channel: n,
                            refreshPositionKey: () => c(String(Date.now())),
                        }),
                    targetElementRef: l,
                    children: (e) => {
                        let { onClick: n } = e;
                        return (0, s.jsx)(tw.m, {
                            ...rV.Uk,
                            shouldShow: a,
                            __unsupportedReactNodeAsText: (0, rF.yR)(h),
                            "aria-label": !1,
                            onTooltipShow: () => {
                                var e;
                                null != (e = u) &&
                                    n$.Ay.trackWithMetadata(es.HAw.EXPRESSION_TOOLTIP_VIEWED, {
                                        type: nb.e.STICKER_IN_MESSAGE_HOVER,
                                        expression_id: e.id,
                                        expression_name: e.name,
                                        is_animated: (0, rz.Tw)(e.format_type),
                                        is_custom: (0, rz.zN)(e.type),
                                    });
                            },
                            children: (0, s.jsx)(eL.D, {
                                innerRef: l,
                                className: as.q7,
                                onClick: (e) => {
                                    (o(!a), n(e));
                                },
                                tag: "span",
                                children: (0, s.jsx)(rW.A, { isInteracting: i, size: ar, sticker: u ?? t }),
                            }),
                        });
                    },
                }),
            }),
        });
    };
var ao = n(406704),
    ad = n(531142),
    ac = n(140735),
    au = n(442433),
    am = n(143413),
    ah = n(321045),
    ag = n(456874),
    ap = n(707539),
    aA = n(80682),
    af = n(448368),
    ax = n(943220);
n(838541);
let aI = { formatInline: !0, allowLinks: !0 };
function aE(e) {
    let { message: t, channel: n } = e,
        { isBlocked: i, isIgnored: l } = (0, u.cf)(
            [M.A],
            () => ({ isBlocked: M.A.isBlockedForMessage(t), isIgnored: M.A.isIgnoredForMessage(t) }),
            [t],
        ),
        a = r.useMemo(() => ({ [n.guild_id]: [t.author.id] }), [n.guild_id, t.author.id]);
    (0, aA.Eq)(a, "ThreadMessageAccessoryMessage");
    let { content: o } = (0, ib.A)(t, aI),
        d = null != t.content && "" !== t.content ? o : null,
        c = (0, rU.IL)(n);
    return (0, s.jsxs)("div", {
        className: sV.up,
        children: [
            (0, s.jsx)("img", { alt: "", src: t.author.getAvatarURL(n.guild_id, 16), className: sV.FJ }),
            (0, s.jsx)(ax.A, { message: t, channel: n, compact: !0 }),
            (0, s.jsx)("div", {
                className: sV.Au,
                children: c
                    ? (0, s.jsx)("span", { className: sV.dp, children: z.intl.string(z.t["5uaI/7"]) })
                    : (function (e, t, n, i) {
                          let {
                              contentPlaceholder: l,
                              renderedContent: r,
                              leadingIcon: a,
                              trailingIcon: o,
                          } = (0, af.o)(e, t, n, i, sV.tP, {
                              trailingIconClass: sV._v,
                              leadingIconClass: sV.a5,
                              iconSize: 20,
                          });
                          return (0, s.jsxs)(s.Fragment, {
                              children: [a, r ?? (0, s.jsx)("span", { className: sV.dp, children: l }), o],
                          });
                      })(t, d, i, l),
            }),
        ],
    });
}
var av = n(747926),
    aC = n(650583),
    a_ = n(77462);
function aj(e) {
    let { message: t, compact: n } = e,
        i = (0, u.bG)([L.A], () => L.A.getChannel(ik.default.castMessageIdAsChannelId(t.id)));
    return null == i ? null : (0, s.jsx)(aN, { channel: i, compact: n, isSystemMessage: (0, am.A)(t) });
}
function aN(e) {
    var t;
    let i,
        l,
        r,
        { channel: a, compact: d, isSystemMessage: c } = e,
        m = (0, iS.Ay)(a),
        h = (0, u.bG)([ag.A], () => ag.A.getCount(a.id)),
        g =
            ((t = a),
            (i = (0, u.bG)([ag.A], () => ag.A.getMostRecentMessage(t.id))),
            (l = (0, u.bG)([ag.A], () => ag.A.getCount(t.id))),
            (r = (0, ap.JO)(t)),
            t.threadMetadata?.archived
                ? z.intl.string(z.t.ZTo4HS)
                : null == l || 0 === l
                  ? z.intl.string(z.t.HYtNyE)
                  : null == i
                    ? (0, s.jsxs)(s.Fragment, {
                          children: [
                              (0, s.jsx)("span", { children: z.intl.string(z.t.ZTo4HS) }),
                              (0, s.jsx)("span", { className: a_.vE, children: (0, ap.aK)(r) }),
                          ],
                      })
                    : (0, s.jsxs)(s.Fragment, {
                          children: [
                              (0, s.jsx)(aE, { message: i, channel: t }),
                              (0, s.jsx)("span", { className: a_.vE, children: (0, ap.aK)(r) }),
                          ],
                      })),
        A = null != h && h > 0;
    return (0, s.jsxs)(s.Fragment, {
        children: [
            (0, s.jsx)("div", { className: o()(a_.GI, { [a_.E]: !d, [a_.E_]: c }) }),
            (0, s.jsx)(eL.D, {
                onClick: function (e) {
                    (e.stopPropagation(), (0, av.JA)(a, e.shiftKey));
                },
                onKeyDown: function (e) {
                    e.stopPropagation();
                    let t = !e.altKey && !e.ctrlKey && !e.metaKey && !e.shiftKey,
                        n = e.shiftKey && !(e.altKey || e.ctrlKey || e.metaKey);
                    (e.key === aC.dh.SPACE || e.key === aC.dh.ENTER) &&
                        (e.preventDefault(), (t || n) && (0, av.JA)(a, n));
                },
                onContextMenu: function (e) {
                    (0, au.L3)(e, async () => {
                        let { default: e } = await Promise.all([
                            n.e(926132),
                            n.e(391763),
                            n.e(491001),
                            n.e(575575),
                            n.e(603998),
                            n.e(947502),
                            n.e(691671),
                            n.e(343266),
                            n.e(319390),
                            n.e(965789),
                            n.e(412255),
                            n.e(63340),
                            n.e(896804),
                            n.e(421060),
                            n.e(275289),
                            n.e(697367),
                            n.e(699011),
                            n.e(536478),
                            n.e(231140),
                            n.e(771150),
                            n.e(703869),
                            n.e(426760),
                            n.e(420105),
                        ]).then(n.bind(n, 949488));
                        return (t) => (0, s.jsx)(e, { channel: a, ...t });
                    });
                },
                "aria-roledescription": z.intl.string(z.t["8ipxiY"]),
                className: o()(a_.kL, { [a_.og]: c }),
                children: (0, s.jsxs)(ad.R, {
                    children: [
                        (0, s.jsxs)("div", {
                            className: a_.kq,
                            children: [
                                (0, s.jsx)(ac.A, { children: z.intl.string(z.t["7Xm5QI"]) }),
                                (0, s.jsx)(p.E, {
                                    variant: "body-sm/semibold",
                                    color: "text-strong",
                                    tag: "span",
                                    className: a_.UU,
                                    children: m,
                                }),
                                (0, s.jsx)("span", {
                                    className: a_.lO,
                                    "aria-hidden": !A,
                                    children: (0, ah.ub)(h, a.id),
                                }),
                            ],
                        }),
                        (0, s.jsx)(p.E, {
                            variant: "body-sm/normal",
                            "aria-hidden": !0,
                            lineClamp: 1,
                            color: "text-default",
                            className: a_.sb,
                            children: g,
                        }),
                    ],
                }),
            }),
        ],
    });
}
var ay = n(851767),
    ab = n(215530),
    aT = n(562153),
    aS = n(183555),
    aR = n(527212),
    ak = n(391210),
    aL = n(249790),
    aM = n(254828),
    aP = n(783123),
    aD = n(213994),
    aO = n(753504);
function aG(e) {
    let { userId: t, guildId: n, channelId: i, messageId: l, onReveal: r } = e,
        a = (0, u.bG)([D.default], () => D.default.getUser(t)),
        o = (0, u.bG)([M.A], () => M.A.isBlocked(t)),
        d = aT.Ay.useName(n, i, a),
        c = (0, aR.Ay)(t, n),
        [m, h] = (0, ak.A)(),
        { analyticsLocations: g } = (0, x.Ay)(o ? f.A.BLOCKED_PROFILE_EMBED : f.A.IGNORED_PROFILE_EMBED),
        A = (0, aS.pb)({ layout: "EMBED", userId: t, guildId: n, channelId: i, messageId: l });
    return null == a
        ? null
        : (0, s.jsx)(x.f5, {
              value: g,
              children: (0, s.jsx)(aS.of, {
                  value: A,
                  fetchStartedAt: c?.fetchStartedAt,
                  fetchEndedAt: c?.fetchEndedAt,
                  isLoaded: c?.isLoaded === !0 && m,
                  children: (0, s.jsx)(aD.A, {
                      user: a,
                      displayProfile: null,
                      size: "sm",
                      className: aO.k,
                      containerRef: h,
                      headingText: z.intl.formatToPlainString(z.t["8yRya1"], { name: d }),
                      children: (0, s.jsxs)(iz.B, {
                          align: "center",
                          gap: 16,
                          children: [
                              (0, s.jsxs)(iz.B, {
                                  align: "center",
                                  gap: 8,
                                  children: [
                                      (0, s.jsx)(aL.A, { user: a, guildId: n }),
                                      (0, s.jsx)(e6.D, {
                                          variant: "heading-lg/semibold",
                                          children: z.intl.string(z.t.b33pLD),
                                      }),
                                      (0, s.jsx)(p.E, {
                                          variant: "body-sm/medium",
                                          children: z.intl.format(o ? z.t["8F+WNz"] : z.t["/cZp5s"], { username: d }),
                                      }),
                                  ],
                              }),
                              (0, s.jsxs)(iz.B, {
                                  align: "center",
                                  gap: 8,
                                  children: [
                                      (0, s.jsx)(aP.A, { isBlocked: o, onClick: r }),
                                      (0, s.jsx)(aM.A, { userId: t, onClick: r }),
                                  ],
                              }),
                          ],
                      }),
                  }),
              }),
          });
}
var aU = n(702422),
    aw = (((i = {}).NO_USER_RECORD = "NO_USER_RECORD"), (i.RENDER_ERROR = "RENDER_ERROR"), i);
function aB(e) {
    let { userId: t, reason: n, guildId: i, channelId: l, errorStatus: s } = e;
    n$.Ay.trackWithMetadata(es.HAw.USER_PROFILE_EMBED_RENDER_FAILED, {
        linked_user_id: t,
        failure_reason: n,
        error_status: s,
        guild_id: i ?? void 0,
        channel_id: l ?? void 0,
    });
}
function aH(e) {
    let { userId: t, guildId: n, channelId: i, messageId: l } = e,
        [a, o] = (0, ab.A)(t),
        d = r.useRef(!1),
        c = (0, u.bG)(
            [D.default, ay.A],
            () => {
                if (ay.A.isFetchingProfile(t, n ?? void 0) || null != D.default.getUser(t)) return null;
                let e = ay.A.getUserProfile(t);
                return (e?.fetchEndedAt ?? 0) > 0 ? aw.NO_USER_RECORD : null;
            },
            [t, n],
        ),
        m = r.useRef(!1);
    (r.useEffect(() => {
        m.current = !1;
    }, [t]),
        r.useEffect(() => {
            null == c ||
                m.current ||
                ((m.current = !0),
                aB({
                    userId: t,
                    reason: c,
                    guildId: n,
                    channelId: i,
                    errorStatus: ay.A.getUserProfile(t)?.fetchError?.status,
                }));
        }, [c, t, n, i]));
    let h = r.useCallback((e) => {
            null != e && d.current && ((d.current = !1), e.focus());
        }, []),
        g = r.useCallback(() => {
            ((d.current = !0), o());
        }, [o]);
    return a
        ? (0, s.jsx)(aG, { userId: t, guildId: n, channelId: i, messageId: l, onReveal: g })
        : (0, s.jsx)(aU.G, { userId: t, guildId: n, channelId: i, messageId: l, headingRef: h });
}
class aF extends r.Component {
    state = { hasError: !1 };
    static getDerivedStateFromError() {
        return { hasError: !0 };
    }
    componentDidCatch(e) {
        (ni.A.captureException(e),
            aB({
                userId: this.props.userId,
                reason: aw.RENDER_ERROR,
                guildId: this.props.guildId,
                channelId: this.props.channelId,
            }));
    }
    render() {
        return this.state.hasError ? null : this.props.children;
    }
}
function aV(e) {
    let { userId: t, guildId: n, channelId: i, messageId: l } = e;
    return (0, s.jsx)(aF, {
        userId: t,
        guildId: n,
        channelId: i,
        children: (0, s.jsx)(aH, { userId: t, guildId: n, channelId: i, messageId: l }),
    });
}
var aK = n(383233),
    az = n(834942),
    aW = n(644447),
    aY = n(659674),
    aZ = n(998218),
    aX = n(320889),
    aq = n(294520),
    aJ = n(432005),
    a$ = n(697470),
    aQ = n(863439),
    a0 = n(707985),
    a1 = n(597798),
    a2 = n(265422),
    a3 = n(877126);
function a5(e) {
    let { guild: t, channel: n, message: i } = e,
        l = P.A.getGuildId(),
        a = ea.Ay.getChannelId(l),
        o = r.useCallback(() => {
            (eH.default.track(es.HAw.CHANNEL_LINK_PREVIEW_JOINED, {
                author_id: i.author?.id,
                link_guild_id: t.id,
                link_channel_id: n.id,
                link_channel_type: n.type,
                guild_id: l,
                channel_id: a,
            }),
                (0, a2.i)(t.id, n.id),
                a1.default.selectVoiceChannel(n.id));
        }, [i, t, n, l, a]),
        d = (0, s.jsx)(iJ.A.Channel, { channel: n });
    return (0, s.jsx)(iJ.A, {
        children: (0, s.jsxs)(iJ.A.Body, {
            children: [
                (0, s.jsxs)("div", {
                    className: l0.iH,
                    children: [
                        (0, s.jsx)(iJ.A.Icon, { guild: t }),
                        (0, s.jsx)(iJ.A.Info, {
                            title: d,
                            onClick: o,
                            children: (0, s.jsxs)("span", {
                                className: l0.FA,
                                children: [
                                    z.intl.format(z.t["2wimj5"], { guildName: t.name }),
                                    (0, s.jsx)("span", {
                                        className: l0.E3,
                                        children: (0, s.jsx)(a3.A, { guild: t, isBannerVisible: !1 }),
                                    }),
                                ],
                            }),
                        }),
                    ],
                }),
                (0, s.jsx)("div", {
                    className: l0.UD,
                    children: (0, s.jsx)(eh.$, {
                        fullWidth: !0,
                        onClick: o,
                        variant: "active",
                        text: n.isGuildStageVoice() ? z.intl.string(z.t["7vb2cc"]) : z.intl.string(z.t["96ANUN"]),
                    }),
                }),
            ],
        }),
    });
}
function a6(e) {
    let { code: t, message: n } = e,
        [i, l] = t.split("/"),
        r = L.A.getChannel(l),
        a = n6.A.getGuild(i);
    return null != r && r.isGuildVocal() && null != a && te.A.can(es.xBc.VIEW_CHANNEL, r) && te.A.can(es.xBc.CONNECT, r)
        ? (0, s.jsx)(a5, { guild: a, channel: r, message: n })
        : null;
}
var a4 = n(789645),
    a9 = n(911408),
    a8 = n(953756),
    a7 = n(564107),
    oe = n(216763),
    ot = n(359886);
function on(e) {
    let {
            components: t,
            message: n,
            gifAutoPlay: i,
            getGifFavButton: l,
            getOnMediaItemContextMenu: r,
            shouldHideMediaOptions: a,
            enabledContentHarmTypeFlags: d,
            onSuppressEmbed: c,
            hiddenSpoiler: u = !1,
        } = e,
        [m, h] = (0, a8.zn)();
    return 0 === t.length
        ? null
        : (0, s.jsx)(a7.N, {
              gifAutoPlay: i,
              getGifFavButton: l,
              getOnMediaItemContextMenu: r,
              shouldHideMediaOptions: a,
              enabledContentHarmTypeFlags: d,
              children: (0, s.jsx)(a9.f5, {
                  message: n,
                  shouldDisableInteractiveComponents: !0,
                  children: (0, s.jsx)(a8.O7.Root, {
                      containerInnerWidth: h,
                      children: (0, s.jsx)("div", {
                          style: { width: "100%" },
                          ref: m,
                          children: (0, s.jsx)(a8.O7.AutoMeasuredNestedContainer, {
                              children: (e) =>
                                  (0, s.jsxs)("div", {
                                      ref: e,
                                      "aria-hidden": u,
                                      className: o()(oe.O0, ot.k, ot.z, { [oe.dK]: u }),
                                      children: [
                                          null != c &&
                                              (0, s.jsx)(eL.D, {
                                                  focusProps: { offset: { bottom: 4 } },
                                                  className: oe.PP,
                                                  onClick: c,
                                                  "aria-label": z.intl.string(z.t.GT3fNz),
                                                  children: (0, s.jsx)(a4.XSmallIcon, {
                                                      size: "xs",
                                                      color: "currentColor",
                                                  }),
                                              }),
                                          (0, l4.fD)(t),
                                      ],
                                  }),
                          }),
                      }),
                  }),
              }),
          });
}
var oi = n(451988),
    ol = n(261958),
    os = n(212245),
    or = n(775602),
    oa = n(211449),
    oo = n(550151),
    od = n(392054),
    oc = n(853390),
    ou = n(290863),
    om = n(811024),
    oh = n(487887),
    og = n(555375);
let op = r.memo((e) => {
    let { start: t } = e,
        [n, i] = r.useState(0),
        l = (0, sg.j)(),
        s = (0, u.bG)([or.Ay], () => or.Ay.useReducedMotion),
        a = !1 === l || s;
    return (
        r.useEffect(() => {
            let e = new oi.IX();
            return (
                e.start(a ? 15 * np.A.Millis.SECOND : np.A.Millis.SECOND, () => {
                    i((new Date().getTime() - t) / np.A.Millis.SECOND);
                }),
                () => e.stop()
            );
        }, [a, t]),
        (0, oc.fU)(n)
    );
});
op.displayName = "ActivityRuntimeCounter";
let oA = r.memo(function (e) {
    let t,
        { application: n, channelId: i, guildId: l, message: a } = e,
        { analyticsLocations: d } = (0, x.Ay)(f.A.ACTIVITY_INSTANCE_EMBED),
        c = (0, os.p)(),
        m = (0, u.bG)([L.A], () => L.A.getChannel(i), [i]),
        h = m?.isThread?.() ? m?.parent_id : i,
        g = (0, u.bG)([k.default], () => k.default.getId()),
        {
            embeddedActivity: A,
            currentEmbeddedActivity: I,
            activityLaunchState: E,
        } = (0, u.cf)(
            [eo.Ay],
            () => ({
                embeddedActivity: eo.Ay.getEmbeddedActivitiesForChannelIncludingHidden(h ?? "").find(
                    (e) => e.applicationId === n.id,
                ),
                currentEmbeddedActivity: eo.Ay.getCurrentEmbeddedActivity(),
                activityLaunchState: eo.Ay.getLaunchState(n.id, h ?? void 0),
            }),
            [h, n.id],
        ),
        v = A?.userIds,
        C = (0, u.yK)(
            [D.default],
            () =>
                Array.from(v ?? [])
                    .map((e) => D.default.getUser(e))
                    .filter(lE.Vq),
            [v],
        ),
        _ = (0, u.bG)(
            [ou.A],
            () => {
                if (null == v) return null;
                for (let e of v) {
                    let t = ou.A.findActivity(e, (e) => e.application_id === n.id);
                    if (null != t) return t;
                }
                return null;
            },
            [n.id, v],
        ),
        j = _?.details,
        y = r.useMemo(() => {
            let e = new lU.Ay(n);
            return (null == e.embeddedActivityConfig && (e.embeddedActivityConfig = oh.Gl), e);
        }, [n]),
        b = (0, oo.vG)({ userId: g, channelId: i, application: y }),
        T = null == A,
        S = (function (e) {
            let { embeddedActivity: t, joinability: n, currentEmbeddedActivity: i, channel: l } = e;
            return r.useMemo(
                () =>
                    (function (e) {
                        let { embeddedActivity: t, joinability: n, currentEmbeddedActivity: i, channel: l } = e,
                            s = null == t,
                            r = {
                                disabled: !1,
                                isJoinAction: !s,
                                text: s ? z.intl.string(z.t.RscU7I) : z.intl.string(z.t.sqe0hj),
                                tooltip: void 0,
                            },
                            a = (0, om.pE)(l);
                        if (null != t && null != i && t.launchId === i.launchId)
                            return { ...r, disabled: !0, text: z.intl.string(z.t.DPfdsq), tooltip: void 0 };
                        if (s) return { ...r, disabled: !a, tooltip: a ? void 0 : z.intl.string(z.t.f41E1g) };
                        if (null != n && n !== oo.Gy.CAN_JOIN) {
                            let e;
                            switch (n) {
                                case oo.Gy.NO_USE_EMBEDDED_ACTIVITIES_PERMISSION:
                                    e = z.intl.string(z.t.hHGrWz);
                                    break;
                                case oo.Gy.ACTIVITY_AGE_GATED:
                                    e = z.intl.string(z.t["4WuFRE"]);
                                    break;
                                case oo.Gy.CHANNEL_CONTENT_GATED:
                                    e = z.intl.string(z.t.pKLV22);
                                    break;
                                case oo.Gy.ACTIVITIES_FEATURE_NOT_ENABLED_FOR_OS:
                                    e = z.intl.string(z.t.uGDCcw);
                                    break;
                                case oo.Gy.ACTIVITY_NOT_SUPPORTED_ON_OS:
                                    e = z.intl.string(z.t.UXoQTp);
                                    break;
                                case oo.Gy.CHANNEL_FULL:
                                    e = z.intl.string(z.t.rZfiNq);
                                    break;
                                case oo.Gy.NO_CHANNEL_CONNECT_PERMISSION:
                                    e = z.intl.string(z.t.w5SAps);
                                    break;
                                case oo.Gy.NO_CHANNEL:
                                case oo.Gy.NO_GUILD:
                                case oo.Gy.NO_USER:
                                case oo.Gy.IS_AFK_CHANNEL:
                                    e = z.intl.string(z.t.Etp6uI);
                            }
                            return { ...r, disabled: !0, tooltip: e };
                        }
                        return r;
                    })({ embeddedActivity: t, joinability: n, currentEmbeddedActivity: i, channel: l }),
                [t, n, i, l],
            );
        })({ embeddedActivity: A, joinability: b, currentEmbeddedActivity: I, channel: m }),
        R = r.useId(),
        M = null != E && E.isLaunching && E.componentId === R,
        P = S.disabled ? z.intl.string(z.t.JBnc7N) : z.intl.string(z.t.cX9uLZ),
        G = (0, J.F)(y, () => {
            eH.default.track(es.HAw.ACTIVITY_INSTANCE_EMBED_CLICKED, {
                application_id: n.id,
                channel_id: i,
                channel_type: m?.type,
                cta: "View",
            });
        }),
        U = O.Ay.getApplicationIconURL({ id: n.id, icon: n.icon, bot: n.bot });
    S.disabled && (t = S.tooltip);
    let K = C.length,
        W = _?.timestamps?.start ?? _?.created_at,
        X = (function (e) {
            let { activity: t, activityUsersCount: n } = e;
            switch (t?.type) {
                case B.$.STREAMING:
                    return { text: z.intl.formatToPlainString(z.t.tyCw2q, { count: n }), Icon: H.ScreenStreamIcon };
                case B.$.LISTENING:
                    return { text: z.intl.formatToPlainString(z.t["2l8yka"], { count: n }), Icon: F.MusicIcon };
                default:
                    return { text: z.intl.formatToPlainString(z.t.yJj035, { count: n }), Icon: V.GameControllerIcon };
            }
        })({ activity: _, activityUsersCount: K }),
        q = [
            {
                label: S.text,
                trackingArea: Z.kY.PLAY,
                onClick: async function () {
                    (eH.default.track(es.HAw.ACTIVITY_INSTANCE_EMBED_CLICKED, {
                        application_id: n.id,
                        channel_id: i,
                        channel_type: m?.type,
                        is_activity_start: T,
                        cta: "Play",
                    }),
                        T
                            ? await N.A.launch({
                                  applicationId: n.id,
                                  channelId: i,
                                  locationObject: c.location,
                                  analyticsLocations: d,
                                  componentId: R,
                                  commandOrigin: od.iw.ACTIVITY_INSTANCE_EMBED,
                              })
                            : await (0, oa.A)({
                                  applicationId: A.applicationId,
                                  activityChannelId: i,
                                  locationObject: c.location,
                                  analyticsLocations: d,
                                  componentId: R,
                              }));
                },
                disabled: S.disabled,
                disabledReason: t,
                submitting: M,
            },
        ];
    return (0, s.jsx)(w.h, {
        header: z.intl.string(z.t.pkq6Vq),
        title: n.name,
        iconSrc: U,
        info: (0, s.jsx)("div", {
            className: og.QR,
            children: T
                ? (0, s.jsx)(p.E, { variant: "body-xs/medium", color: "none", children: P })
                : (0, s.jsxs)(s.Fragment, {
                      children: [
                          null != j &&
                              (0, s.jsxs)("div", {
                                  className: og.oL,
                                  children: [
                                      null != W &&
                                          (0, s.jsxs)("div", {
                                              className: og.DT,
                                              children: [
                                                  (0, s.jsx)("div", {
                                                      className: og.y9,
                                                      children: (0, s.jsx)(X.Icon, {
                                                          size: "xxs",
                                                          color: "currentColor",
                                                      }),
                                                  }),
                                                  (0, s.jsx)(p.E, {
                                                      variant: "body-xs/medium",
                                                      color: "none",
                                                      children: (0, s.jsx)(op, { start: W }),
                                                  }),
                                              ],
                                          }),
                                      (0, s.jsxs)("div", {
                                          className: o()(og.DT, og.PK),
                                          children: [
                                              (0, s.jsx)("div", {
                                                  children: (0, s.jsx)(ol.PaperIcon, {
                                                      size: "xxs",
                                                      color: "currentColor",
                                                  }),
                                              }),
                                              (0, s.jsx)(p.E, {
                                                  variant: "body-xs/medium",
                                                  color: "none",
                                                  lineClamp: 1,
                                                  children: j,
                                              }),
                                          ],
                                      }),
                                  ],
                              }),
                          K > 0 && (0, s.jsx)(Y, { activityUsers: C, guildId: l, activityText: X.text }),
                      ],
                  }),
        }),
        actions: q,
        onClickContent: G,
        trackingConfig: {
            id: n.id,
            linkType: $.J.ACTIVITY_INSTANCE,
            guildId: l,
            channelId: i,
            messageId: a.id,
            isDeadEnd: T,
        },
    });
});
var of = n(376767),
    ox = n(439401),
    oI = n(657044),
    oE = n(597770),
    ov = n(863574),
    oC = n(707606),
    o_ = n(456412),
    oj = n(86379),
    oN = n(242874),
    oy = n(153626);
let ob = (0, s2.mj)({
    name: "2026-10-dm-gift-back-button",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
});
var oT = n(620301),
    oS = n(499454),
    oR = n(635676),
    ok = n(928550),
    oL = n(30793),
    oM = n(189081);
function oP(e) {
    let { color: t = "currentColor", foreground: n, ...i } = e;
    return (0, s.jsx)("svg", {
        ...(0, lX.A)(i),
        viewBox: "0 0 136 56",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        children: (0, s.jsxs)("g", {
            className: n,
            fill: t,
            children: [
                (0, s.jsx)("path", {
                    d: "M124.299 22.9512H107.187C106.75 22.9512 106.368 23.2787 106.313 23.7154L105.495 29.3918C105.413 29.9103 105.822 30.4015 106.368 30.4015H109.506C109.834 30.4015 110.025 30.729 109.916 31.0019C109.534 31.9025 109.234 32.9122 109.097 33.9766L107.514 44.9746C106.477 52.343 112.591 56 119.277 56C126.264 56 133.142 52.3157 134.179 44.9746L135.762 33.9766C136.744 26.7719 130.822 23.115 124.299 22.9512ZM127.574 34.0038L125.991 44.7563C125.636 47.2943 122.771 48.4678 120.123 48.4678C117.667 48.4678 115.265 47.2943 115.593 44.9746L117.176 33.9766C117.53 31.575 120.396 30.3469 123.043 30.3469C125.691 30.3469 127.956 31.575 127.574 34.0038Z",
                    fill: t,
                }),
                (0, s.jsx)("path", {
                    d: "M29.3491 22.9512H22.9627C22.526 22.9512 22.1439 23.2787 22.0894 23.7154L20.1243 37.7154V37.7427L20.2062 43.1462C20.2062 43.2553 20.1243 43.3645 20.0151 43.3918L18.1866 36.8694V36.8421L12.4825 23.497C12.346 23.1696 12.0185 22.9512 11.6637 22.9512H5.19545C4.75878 22.9512 4.37668 23.2787 4.3221 23.7154L0.00992229 54.5536C-0.0719545 55.0994 0.364722 55.5633 0.883275 55.5633H7.32425C7.76092 55.5633 8.14302 55.2358 8.1976 54.7992L9.88972 42.5458V42.5185L9.80784 36.2417L9.99889 36.1871L11.9366 42.7095V42.7368L17.2586 55.0448C17.3951 55.3723 17.7226 55.5906 18.0774 55.5906H25.0642C25.5009 55.5906 25.883 55.2631 25.9376 54.8265L30.2497 23.9883C30.3316 23.4425 29.8949 22.9512 29.3491 22.9512Z",
                    fill: t,
                }),
                (0, s.jsx)("path", {
                    d: "M43.322 22.9512H36.8814C36.4448 22.9512 36.0627 23.2787 36.0081 23.7154L31.6962 54.5263C31.6144 55.0721 32.051 55.536 32.5695 55.536H39.0101C39.4467 55.536 39.8288 55.2085 39.8834 54.7719L44.1953 23.961C44.2771 23.4424 43.8678 22.9512 43.322 22.9512Z",
                    fill: t,
                }),
                (0, s.jsx)("path", {
                    d: "M73.5353 22.9512H49.4363C48.9996 22.9512 48.6175 23.2787 48.5629 23.7154L47.7168 29.4736C47.635 30.0194 48.0443 30.4834 48.5902 30.4834H55.3314C55.8772 30.4834 56.2866 30.9473 56.2047 31.4931L53.0388 54.5263C52.957 55.0721 53.3936 55.536 53.9122 55.536H60.435C60.8717 55.536 61.2538 55.2085 61.3084 54.7719L64.5562 31.2475C64.6107 30.8109 64.9928 30.4834 65.4295 30.4834H72.662C73.0986 30.4834 73.4807 30.1559 73.5353 29.7192L74.3814 23.961C74.5178 23.4424 74.0812 22.9512 73.5353 22.9512Z",
                    fill: t,
                }),
                (0, s.jsx)("path", {
                    d: "M91.9575 22.9512H79.7033C79.2666 22.9512 78.8845 23.2787 78.8299 23.7154L74.5177 54.5263C74.4359 55.0721 74.8725 55.536 75.3911 55.536H81.9139C82.3506 55.536 82.7327 55.2085 82.7873 54.7719L84.0427 45.575C84.07 45.3567 84.2611 45.1929 84.4794 45.1929H85.3255C85.4892 45.1929 85.6257 45.2748 85.7076 45.4113L91.9302 55.1539C92.0939 55.3996 92.3669 55.5633 92.6944 55.5633H100.773C101.482 55.5633 101.919 54.7446 101.51 54.1715L94.9596 44.8109C94.7959 44.5925 94.8778 44.2651 95.1234 44.1559C99.2991 42.1091 101.728 40.035 102.52 34.1949C103.448 26.5536 98.6714 22.9512 91.9575 22.9512ZM94.1954 34.3313C93.9771 36.2144 92.5033 38.0974 89.9651 38.0974H86.1715C85.6257 38.0974 85.2163 37.6062 85.2982 37.0877L86.1169 31.4113C86.1715 30.9746 86.5536 30.6471 86.9903 30.6471H91.0568C93.4586 30.6471 94.4411 32.3664 94.1954 34.3313Z",
                    fill: t,
                }),
                (0, s.jsx)("path", {
                    d: "M29.1035 3.43858H33.7428C34.8617 3.43858 35.8169 3.60233 36.581 3.9571C37.2906 4.2573 37.891 4.77581 38.3276 5.43079C38.7097 6.08576 38.928 6.8226 38.9007 7.55944C38.9007 8.32357 38.7097 9.06041 38.3003 9.71539C37.8637 10.3976 37.2087 10.9162 36.4719 11.2437C35.6532 11.6257 34.6161 11.8167 33.4153 11.8167H29.1035V3.43858V3.43858ZM33.3881 9.66081C34.1522 9.66081 34.7253 9.46977 35.1346 9.08771C35.544 8.67835 35.7623 8.13254 35.735 7.53215C35.7623 6.98634 35.5713 6.46782 35.1892 6.08576C34.8345 5.73098 34.2886 5.53995 33.5518 5.53995H32.1054V9.63351H33.3881V9.66081Z",
                    fill: t,
                }),
                (0, s.jsx)("path", {
                    d: "M45.8881 11.7895C45.2877 11.6257 44.6873 11.3801 44.1415 11.0526V9.06043C44.6055 9.4152 45.1513 9.66082 45.6971 9.79727C46.3248 9.9883 46.9525 10.0702 47.6074 10.0975C47.8258 10.0975 48.0441 10.0702 48.2624 9.9883C48.3989 9.90643 48.4807 9.82456 48.4807 9.7154C48.4807 9.60624 48.4534 9.49707 48.3716 9.4152C48.2351 9.30604 48.0714 9.25146 47.9076 9.22417L46.4885 8.89668C45.6698 8.70565 45.0967 8.43275 44.7419 8.10526C44.3872 7.75049 44.1961 7.25926 44.2234 6.76803C44.2234 6.33138 44.3872 5.89473 44.6873 5.56725C45.0421 5.18518 45.4788 4.91228 45.97 4.77583C46.5977 4.58479 47.2527 4.47563 47.9349 4.50292C48.5626 4.50292 49.163 4.5575 49.7634 4.72124C50.2546 4.83041 50.7185 5.02144 51.1552 5.26705V7.1501C50.7458 6.90448 50.3092 6.74074 49.8725 6.63158C49.3813 6.49512 48.8628 6.44054 48.3716 6.44054C47.6347 6.44054 47.2527 6.577 47.2527 6.82261C47.2527 6.93177 47.3072 7.04093 47.4164 7.09551C47.6074 7.17739 47.8258 7.23197 48.0441 7.28655L49.2449 7.50487C50.009 7.64132 50.6094 7.88694 50.9914 8.21442C51.3735 8.54191 51.5645 9.06043 51.5645 9.7154C51.5645 10.4249 51.2098 11.0799 50.6094 11.4347C49.9817 11.8441 49.0811 12.0624 47.9076 12.0624C47.2254 12.0351 46.5431 11.9532 45.8881 11.7895Z",
                    fill: t,
                }),
                (0, s.jsx)("path", {
                    d: "M54.3486 11.5438C53.7209 11.2436 53.1751 10.7797 52.7931 10.1793C52.4383 9.60622 52.2745 8.92396 52.2745 8.2417C52.2745 7.55944 52.4383 6.90447 52.8203 6.33137C53.2024 5.73098 53.7482 5.29433 54.4032 4.99413C55.1946 4.66665 56.0406 4.47562 56.8866 4.50291C58.0874 4.50291 59.0699 4.74852 59.8613 5.26704V7.45027C59.5611 7.25924 59.2336 7.0955 58.8788 6.98634C58.4968 6.87718 58.0874 6.7953 57.678 6.7953C56.9412 6.7953 56.3681 6.93176 55.9315 7.20466C55.3311 7.53215 55.14 8.26899 55.4675 8.86938C55.5767 9.06041 55.7404 9.22415 55.9315 9.33332C56.3408 9.60622 56.9139 9.74267 57.7053 9.74267C58.1147 9.74267 58.4968 9.68809 58.8788 9.57893C59.2336 9.46977 59.5611 9.33332 59.8613 9.14228V11.2436C58.9334 11.7895 57.8964 12.0624 56.832 12.0351C55.986 12.0624 55.1127 11.8986 54.3486 11.5438Z",
                    fill: t,
                }),
                (0, s.jsx)("path", {
                    d: "M62.8365 11.5439C62.1816 11.2437 61.6358 10.7797 61.2537 10.1793C60.8989 9.60624 60.7079 8.92398 60.7079 8.24171C60.7079 7.55945 60.8716 6.90448 61.2537 6.33138C61.6358 5.75828 62.1816 5.29435 62.8365 5.02144C64.3921 4.39376 66.166 4.39376 67.7215 5.02144C68.3492 5.29435 68.895 5.75828 69.2771 6.33138C69.6319 6.90448 69.8229 7.58674 69.8229 8.24171C69.8229 8.92398 69.6319 9.60624 69.2771 10.1793C68.895 10.7797 68.3492 11.2437 67.7215 11.5439C66.1387 12.1988 64.3921 12.1988 62.8365 11.5439ZM66.4389 9.4152C66.7391 9.11501 66.9028 8.67836 66.8755 8.269C66.9028 7.83236 66.7391 7.423 66.4389 7.12281C66.1114 6.82261 65.6747 6.68616 65.2381 6.68616C64.8015 6.65887 64.3648 6.82261 64.0373 7.12281C63.7371 7.423 63.5734 7.83236 63.6007 8.269C63.5734 8.70565 63.7371 9.11501 64.0373 9.4152C64.3648 9.7154 64.8015 9.87914 65.2381 9.85185C65.702 9.87914 66.1387 9.7154 66.4389 9.4152Z",
                    fill: t,
                }),
                (0, s.jsx)("path", {
                    d: "M76.9736 4.93955V7.53214C76.6188 7.31381 76.2095 7.20465 75.8001 7.23194C75.1724 7.23194 74.6812 7.42298 74.3264 7.80504C73.999 8.18711 73.8079 8.7875 73.8079 9.60621V11.7894H70.8878V4.80309H73.7533V7.01362C73.9171 6.19491 74.1627 5.59452 74.5175 5.21245C74.8723 4.83038 75.3635 4.61206 75.882 4.63935C76.2641 4.63935 76.6461 4.74851 76.9736 4.93955Z",
                    fill: t,
                }),
                (0, s.jsx)("path", {
                    d: "M86.6895 3.19298V11.7895H83.7694V10.2339C83.5511 10.7797 83.1418 11.2709 82.6505 11.5711C82.0774 11.8986 81.4497 12.0624 80.7948 12.0351C80.1944 12.0624 79.594 11.8713 79.0755 11.5439C78.5842 11.2164 78.1749 10.7524 77.9293 10.2066C77.6564 9.60623 77.5199 8.95126 77.5199 8.29629C77.4926 7.61403 77.6564 6.93177 77.9293 6.33138C78.2022 5.75828 78.6388 5.29434 79.1573 4.96686C79.7032 4.63937 80.3308 4.47563 80.9585 4.47563C82.3503 4.47563 83.2782 5.07602 83.7694 6.2768V3.19298H86.6895ZM83.3328 9.36062C83.633 9.06042 83.7967 8.65107 83.7694 8.24171C83.7694 7.83235 83.6057 7.423 83.3328 7.15009C82.6505 6.57699 81.6681 6.57699 80.9585 7.15009C80.6583 7.45029 80.4946 7.83235 80.5219 8.24171C80.4946 8.65107 80.6583 9.06042 80.9585 9.36062C81.286 9.66081 81.6954 9.79727 82.132 9.79727C82.5959 9.82456 83.0053 9.66081 83.3328 9.36062Z",
                    fill: t,
                }),
                (0, s.jsx)("path", {
                    d: "M18.3503 1.36452C16.9311 0.736842 15.4301 0.272904 13.8744 0C13.6561 0.382066 13.465 0.764132 13.3013 1.17349C11.6637 0.927875 9.9716 0.927875 8.33407 1.17349C8.17031 0.764132 7.97927 0.382066 7.76093 0C6.23256 0.272904 4.73149 0.736842 3.285 1.39181C0.473899 5.56725 -0.290284 9.63353 0.0918077 13.6725C1.75664 14.9006 3.61251 15.8285 5.57755 16.4288C6.01423 15.8285 6.42361 15.2008 6.75112 14.5458C6.1234 14.3002 5.49567 14 4.89524 13.6725C5.059 13.5633 5.19546 13.4542 5.35921 13.345C8.82533 14.9825 12.8373 14.9825 16.3307 13.345C16.4672 13.4542 16.6309 13.5906 16.7947 13.6725C16.1942 14.0273 15.5938 14.3275 14.9388 14.5458C15.2663 15.2008 15.6757 15.8285 16.1124 16.4288C18.0774 15.8285 19.9333 14.9006 21.5981 13.6725C22.0348 9.00585 20.8066 4.96686 18.3503 1.36452ZM7.21509 11.1891C6.15069 11.1891 5.25004 10.2066 5.25004 9.03314C5.25004 7.85965 6.0961 6.8499 7.18779 6.8499C8.27948 6.8499 9.15284 7.83236 9.15284 9.03314C9.15284 10.2339 8.30678 11.1891 7.21509 11.1891ZM14.4202 11.1891C13.3558 11.1891 12.4825 10.2066 12.4825 9.03314C12.4825 7.85965 13.3285 6.8499 14.4202 6.8499C15.5119 6.8499 16.3853 7.83236 16.358 9.03314C16.358 10.2339 15.5119 11.1891 14.4202 11.1891Z",
                    fill: t,
                }),
                (0, s.jsx)("path", {
                    d: "M41.3849 5.56724C42.1837 5.56724 42.8313 4.98076 42.8313 4.2573C42.8313 3.53384 42.1837 2.94736 41.3849 2.94736C40.5861 2.94736 39.9385 3.53384 39.9385 4.2573C39.9385 4.98076 40.5861 5.56724 41.3849 5.56724Z",
                    fill: t,
                }),
                (0, s.jsx)("path", {
                    d: "M39.9385 6.46785C40.8664 6.84992 41.9307 6.84992 42.8586 6.46785V11.8441H39.9385V6.46785Z",
                    fill: t,
                }),
            ],
        }),
    });
}
var oD = n(292702),
    oO = n(45938),
    oG = n(615396),
    oU = n(427262),
    ow = n(561028),
    oB = n(820284),
    oH = n(674378),
    oF = n(598429),
    oV = n(979604);
function oK(e) {
    let {
            application: t,
            fullWidth: n = !1,
            size: i = "md",
            playButtonVariant: l,
            disabledVariant: r,
            hideNotLaunchable: a,
            tooltipPosition: o,
            onClick: d,
            className: c,
            source: m,
            hover: h,
            innerClassName: g,
        } = e,
        p = {
            fullWidth: n,
            size: i,
            disabledVariant: r,
            tooltipPosition: o,
            onClick: d,
            className: c,
            hover: h,
            innerClassName: g,
        },
        A = (0, u.bG)([oM.A], () => oM.A.getActiveLibraryApplication(t.id)),
        f = null != A ? A.sku.id : null,
        x = null != f ? f : t.primarySkuId,
        I = (0, u.bG)([ew.A], () => null != x && !ew.A.didFetchingSkuFail(x));
    return null != A && (0, oH.XZ)(A)
        ? (0, s.jsx)(oV.A, { ...p, playButtonVariant: l, libraryApplication: A, source: m })
        : I
          ? (0, s.jsx)("div", { children: "deprecated!" })
          : (0, s.jsx)(oF.A, { ...p, variant: l, hideNotLaunchable: a, applicationId: t.id });
}
function oz(e) {
    let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
        n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
    if (!e.available) return z.intl.string(z.t.RWouSQ);
    if (e.premium && !n) return z.intl.string(z.t["QGUSz/"]);
    let i = e.getPrice(null, t);
    if (null != i)
        if (i.amount > 0) return (0, tJ.$g)(i.amount, i.currency);
        else return z.intl.string(z.t.QQsaCc);
    return z.intl.string(z.t.RWouSQ);
}
var oW = n(176140),
    oY =
        (((l = oY || {})[(l.DIRECTORY_HERO = 1)] = "DIRECTORY_HERO"),
        (l[(l.DIRECTORY_TILE = 2)] = "DIRECTORY_TILE"),
        (l[(l.DIRECTORY_SEARCH = 3)] = "DIRECTORY_SEARCH"),
        (l[(l.LISTING = 4)] = "LISTING"),
        (l[(l.EMBED = 5)] = "EMBED"),
        l);
function oZ(e) {
    let { className: t } = e;
    return (0, s.jsxs)("div", {
        className: o()(oW.nM, t),
        children: [
            (0, s.jsx)(oI.InventoryIcon, { size: "md", color: "currentColor", className: oW.Kk }),
            z.intl.string(z.t["7eicAO"]),
        ],
    });
}
function oX(e) {
    let { sku: t, className: n } = e;
    return (0, s.jsxs)("div", {
        className: o()(oW.nM, n),
        children: [(0, s.jsx)(tg.NitroWheelIcon, { size: "md", color: "currentColor", className: oW.Kk }), oz(t)],
    });
}
function oq(e) {
    let { sku: t, className: n } = e;
    return (0, s.jsx)("div", { className: o()(oW.EQ, n), children: t.getDisplaySalePercentage() });
}
function oJ(e) {
    let { sku: t, className: n } = e;
    return (0, s.jsx)("div", { className: o()(oW.I8, n), children: oz(t, !1) });
}
function o$(e) {
    let { sku: t, className: n } = e;
    return (0, s.jsx)("div", { className: n, children: oz(t) });
}
function oQ(e) {
    let { sku: t, className: n } = e;
    return (0, s.jsxs)("div", {
        className: o()(oW.nM, n),
        children: [(0, s.jsx)(oq, { sku: t }), (0, s.jsx)(oJ, { sku: t }), (0, s.jsx)(o$, { sku: t })],
    });
}
function o0(e) {
    let { className: t } = e;
    return (0, s.jsx)("div", { className: t, children: z.intl.string(z.t.QQsaCc) });
}
class o1 extends r.PureComponent {
    static Types = oY;
    getState() {
        let { inLibrary: e, sku: t, hasEntitlementBranch: n } = this.props;
        if (n) return 5;
        if (e) return 1;
        if (!t.available) return 4;
        if (t.premium) return 3;
        if (t.isOnSale) return 2;
        else if (null != t.getPrice()) return 4;
        return null;
    }
    renderGeneric(e, t) {
        let { className: n, sku: i } = this.props;
        switch (e) {
            case 5:
                return (0, s.jsx)(o0, { className: o()(t, n) });
            case 1:
                return (0, s.jsx)(oZ, { className: o()(t, n) });
            case 3:
                return (0, s.jsx)(oX, { sku: i, className: o()(t, n) });
            case 2:
                return (0, s.jsx)(oQ, { sku: i, className: o()(t, n) });
            default:
                return (0, s.jsx)(o$, { className: o()(t, n), sku: i });
        }
    }
    renderDirectoryHero(e) {
        let { className: t, sku: n } = this.props;
        switch (e) {
            case 5:
                return (0, s.jsx)(o0, { className: t });
            case 3:
                return (0, s.jsx)(oX, { sku: n, className: o()(oW.OB, t) });
            case 2:
                return (0, s.jsx)(oQ, { sku: n, className: o()(oW.dk, t) });
            default:
                return (0, s.jsx)(o$, { className: o()(oW.dk, t), sku: n });
        }
    }
    renderListing(e) {
        let t,
            { className: n, sku: i } = this.props;
        switch (e) {
            case 5:
                t = (0, s.jsx)(o0, {});
                break;
            case 2:
                t = (0, s.jsxs)(r.Fragment, {
                    children: [
                        (0, s.jsxs)("div", {
                            className: oW.nM,
                            children: [(0, s.jsx)(o$, { sku: i }), (0, s.jsx)(oq, { sku: i })],
                        }),
                        (0, s.jsx)(oJ, { sku: i }),
                    ],
                });
                break;
            default:
                t = (0, s.jsx)(o$, { sku: i });
        }
        return (0, s.jsx)("div", { className: o()(oW.IH, n), children: t });
    }
    render() {
        let e = this.getState();
        if (null == e) return null;
        switch (this.props.type) {
            case 1:
                return this.renderDirectoryHero(e);
            case 2:
                return this.renderGeneric(e, oW.Pl);
            case 3:
                return this.renderGeneric(e, oW.jh);
            case 4:
                return this.renderListing(e);
            case 5:
                return this.renderGeneric(e, oW.bk);
            default:
                throw Error("Invalid Price Unit Type");
        }
    }
}
var o2 = n(301568);
let o3 = {
    [es.uje.WINDOWS]: {
        icon: function (e) {
            let { width: t = 24, height: n = 24, color: i = "currentColor", foreground: l, ...r } = e;
            return (0, s.jsx)("svg", {
                ...(0, lX.A)(r),
                width: t,
                height: n,
                viewBox: "0 0 24 24",
                children: (0, s.jsxs)("g", {
                    fill: "none",
                    fillRule: "evenodd",
                    children: [
                        (0, s.jsx)("path", {
                            className: l,
                            fill: i,
                            d: "M4 11.526V6.553l5.684-1.25v6.138L4 11.526zM20.105 3v8.29l-9.473.142V5.094L20.105 3zM4 12.474l5.684.085v6.452L4 17.92v-5.447zm16.105.237V21l-9.473-1.81v-6.622l9.473.143z",
                        }),
                        (0, s.jsx)("rect", { width: "24", height: "24" }),
                    ],
                }),
            });
        },
        getLabel: () => z.intl.string(z.t["0/xHFO"]),
    },
    [es.uje.MACOS]: {
        icon: function (e) {
            let { width: t = 24, height: n = 24, color: i = "currentColor", foreground: l, ...r } = e;
            return (0, s.jsx)("svg", {
                ...(0, lX.A)(r),
                width: t,
                height: n,
                viewBox: "0 0 24 24",
                children: (0, s.jsxs)("g", {
                    fill: "none",
                    fillRule: "evenodd",
                    children: [
                        (0, s.jsx)("path", {
                            className: l,
                            fill: i,
                            d: "M18.64 19.499c-.82 1.24-1.687 2.45-3.008 2.47-1.322.03-1.746-.79-3.245-.79-1.508 0-1.972.77-3.224.82-1.292.05-2.268-1.32-3.097-2.53-1.686-2.47-2.978-7.02-1.242-10.08.858-1.52 2.396-2.48 4.063-2.51 1.262-.02 2.465.87 3.244.87.77 0 2.229-1.07 3.757-.91.64.03 2.436.26 3.59 1.98-.09.06-2.14 1.28-2.12 3.81.029 3.02 2.612 4.03 2.642 4.04-.03.07-.414 1.44-1.36 2.83zm-5.631-16c.72-.829 1.913-1.459 2.899-1.499.128 1.17-.336 2.35-1.026 3.19-.68.85-1.804 1.51-2.909 1.42-.148-1.15.404-2.35 1.036-3.11z",
                        }),
                        (0, s.jsx)("rect", { width: "24", height: "24" }),
                    ],
                }),
            });
        },
        getLabel: () => z.intl.string(z.t.E4u4n5),
    },
    [es.uje.LINUX]: {
        icon: function (e) {
            let { width: t = 24, height: n = 24, color: i = "currentColor", foreground: l, ...r } = e;
            return (0, s.jsx)("svg", {
                ...(0, lX.A)(r),
                width: t,
                height: n,
                viewBox: "0 0 24 24",
                children: (0, s.jsxs)("g", {
                    fill: "none",
                    fillRule: "evenodd",
                    children: [
                        (0, s.jsx)("path", {
                            className: l,
                            fill: i,
                            d: "M14.62 8.35c-.42.28-1.75 1.04-1.95 1.19-.39.31-.75.29-1.14-.01-.2-.16-1.53-.92-1.95-1.19-.48-.31-.45-.7.08-.92 1.64-.69 3.28-.64 4.91.03.49.21.51.6.05.9m7.22 7.28c-.93-2.09-2.2-3.99-3.84-5.66a4.31 4.31 0 0 1-1.06-1.88c-.1-.33-.17-.67-.24-1.01-.2-.88-.29-1.78-.7-2.61-.73-1.58-2-2.4-3.84-2.47-1.81.05-3.16.81-3.95 2.4-.21.43-.36.88-.46 1.34-.17.76-.32 1.55-.5 2.32-.15.65-.45 1.21-.96 1.71-1.61 1.57-2.9 3.37-3.88 5.35-.14.29-.28.58-.37.88-.19.66.29 1.12.99.96.44-.09.88-.18 1.3-.31.41-.15.57-.05.67.35.65 2.15 2.07 3.66 4.24 4.5 4.12 1.56 8.93-.66 9.97-4.58.07-.27.17-.37.47-.27.46.14.93.24 1.4.35.49.09.85-.16.92-.64.03-.26-.06-.49-.16-.73",
                        }),
                        (0, s.jsx)("rect", { width: "24", height: "24" }),
                    ],
                }),
            });
        },
        getLabel: () => z.intl.string(z.t.tcawo3),
    },
};
function o5(e) {
    let { operatingSystem: t, className: n } = e,
        i = o3[t];
    if (null == i) throw Error(`Unexpected operating system: ${t}`);
    let l = i.icon;
    return (0, s.jsx)(tw.m, { text: i.getLabel(), children: (0, s.jsx)(l, { className: n }) });
}
function o6(e) {
    let { systems: t, className: n, iconClassName: i } = e;
    return (0, s.jsx)("div", {
        className: o()(o2.I, n),
        children: t.map((e) => (0, s.jsx)(o5, { operatingSystem: e, className: o()(o2.A, i) }, e)),
    });
}
var o4 = n(198985);
let o9 = function (e) {
    let { className: t } = e;
    return (0, s.jsx)("div", {
        className: o()(o4.T, t),
        children: (0, s.jsx)("span", { className: o4.Q, children: z.intl.string(z.t["14lP0W"]) }),
    });
};
var o8 = n(992856);
let o7 = function (e) {
    let { className: t } = e;
    return (0, s.jsx)("div", {
        className: o()(o8.T, t),
        children: (0, s.jsx)("span", { className: o8.Q, children: z.intl.string(z.t["8IfYqa"]) }),
    });
};
var de = n(615300),
    dt = n(628274),
    dn = n(358618),
    di = n(983851),
    dl = n(910915),
    ds = n(607470),
    dr = n(856328);
class da extends r.Component {
    _animatedValue = new de.A.Value(1);
    state = { imageLoadError: !1, imageLoading: !0 };
    componentWillEnter = (e) => {
        (this._animatedValue.setValue(0), de.A.timing(this._animatedValue, { toValue: 1, duration: 400 }).start(e));
    };
    componentWillLeave = (e) => {
        de.A.timing(this._animatedValue, { toValue: 0, duration: 400 }).start(e);
    };
    getImageStyle = () => ({ opacity: this._animatedValue });
    handleImageError = () => {
        this.setState({ imageLoadError: !0, imageLoading: !1 });
    };
    handleImageLoaded = () => {
        this.setState({ imageLoading: !1 });
    };
    renderMedia() {
        let { src: e, className: t, title: n } = this.props,
            { imageLoading: i } = this.state;
        return (0, s.jsx)(de.A.img, {
            className: o()({ [dr.YC]: i }, t),
            src: e,
            alt: n,
            style: this.getImageStyle(),
            onError: this.handleImageError,
            onLoad: this.handleImageLoaded,
        });
    }
    render() {
        let { className: e, title: t, src: n } = this.props,
            { imageLoadError: i, imageLoading: l } = this.state;
        return null == n || i
            ? (0, s.jsx)(de.A.div, { className: o()(dr.gn, e), style: this.getImageStyle(), children: t })
            : (0, s.jsxs)(de.A.div, {
                  className: o()(l ? dr.g4 : null, e),
                  style: this.getImageStyle(),
                  children: [
                      l
                          ? (0, s.jsx)(tH.y, {
                                className: dr.u1,
                                itemClassName: dr.$N,
                                type: tH.y.Type.PULSING_ELLIPSIS,
                                animated: !0,
                            })
                          : null,
                      this.renderMedia(),
                  ],
              });
    }
}
class dd extends r.Component {
    state = { currentIndex: 0, videoLoadError: !1, videoLoaded: !1 };
    _video = r.createRef();
    videoTimeout = new oi.Ep();
    videoPlaying = !1;
    componentWillUnmount() {
        this.videoTimeout.stop();
    }
    componentDidUpdate(e) {
        let { playing: t } = this.props,
            n = this._video.current;
        if (null != n)
            if (t && !e.playing) {
                (this.videoTimeout.stop(),
                    isFinite(n.duration) && isFinite(n.currentTime) && (n.currentTime = 0),
                    (n.volume = 0.3));
                let e = n.play();
                null != e &&
                    e.then(() => {
                        this.videoPlaying = !0;
                    });
            } else
                e.playing &&
                    !t &&
                    this.videoTimeout.start(400, () => {
                        this.videoPlaying && (n.pause(), (this.videoPlaying = !1));
                    });
    }
    handleToggleMute = (e) => {
        (e.stopPropagation(), e.preventDefault());
        let { onToggleMute: t } = this.props;
        t?.(e);
    };
    handleVideoError = () => {
        this.setState({ videoLoadError: !0 });
    };
    handleVideoLoaded = () => {
        this.setState({ videoLoaded: !0 });
    };
    renderTypeVideo = () => {
        let { videoLoaded: e } = this.state,
            {
                video: t,
                image: n,
                title: i,
                playing: l,
                muted: a,
                splashClassName: d,
                splashPlaceholderClassName: c,
                renderMediaOverlay: u,
            } = this.props,
            m = a ? dn.VoiceXIcon : di.VoiceNormalIcon;
        return (0, s.jsxs)(r.Fragment, {
            children: [
                lO.Fr
                    ? null
                    : (0, s.jsx)(ds.A, {
                          className: o()(dr.Yi, d),
                          muted: a,
                          loop: !0,
                          preload: "none",
                          ref: this._video,
                          onLoadedMetadata: this.handleVideoLoaded,
                          onError: this.handleVideoError,
                          children: (0, s.jsx)("source", { src: t, type: "video/mp4" }),
                      }),
                (0, s.jsx)(dt.F, {
                    children: l && e ? null : (0, s.jsx)(da, { className: o()(dr.NB, c), src: n, title: i }, 0),
                }),
                (0, s.jsx)(eL.D, {
                    className: o()(dr.b4, { [dr.HY]: l && e, [dr.Hy]: null != u }),
                    onClick: this.handleToggleMute,
                    children: l && e ? (0, s.jsx)(m, { className: dr.i2 }) : null,
                }),
            ],
        });
    };
    nextItem = () => {
        let { slideImages: e } = this.props;
        null != e && this.setState({ currentIndex: (this.state.currentIndex + 1) % e.length });
    };
    renderSlideItem = (e) => {
        let { image: t, title: n, playing: i, splashClassName: l } = this.props,
            { currentIndex: r } = this.state;
        return i
            ? (0, s.jsx)(da, { className: o()(dr.Yi, l), src: e[r], title: n }, r)
            : (0, s.jsx)(da, { className: o()(dr.Yi, l), src: t, title: n }, "image");
    };
    renderTypeImage() {
        let { playing: e, slideImages: t, image: n, title: i, splashClassName: l } = this.props;
        return null == t
            ? (0, s.jsx)(da, { className: o()(dr.Yi, l), src: n, title: i }, "image")
            : (0, s.jsx)(dl.A, {
                  onInterval: this.nextItem,
                  interval: 2e3,
                  className: dr.mZ,
                  disable: !e,
                  children: (0, s.jsx)(dt.F, { children: this.renderSlideItem(t) }),
              });
    }
    render() {
        let { video: e, className: t, placeholder: n, renderMediaOverlay: i, playing: l } = this.props,
            { videoLoadError: r, videoLoaded: a } = this.state;
        return n
            ? (0, s.jsx)("div", { className: t })
            : (0, s.jsxs)("figure", {
                  className: o()(dr.__invalid_tileMedia, t),
                  children: [null == e || r ? this.renderTypeImage() : this.renderTypeVideo(), null != i && i(l && a)],
              });
    }
}
var dc = n(366523),
    du = n(622413),
    dm = n(435919);
class dh extends r.PureComponent {
    static defaultProps = {
        showMediaPlaceholder: !1,
        isMouseOver: !1,
        showBuyInline: !1,
        isHorizontal: !1,
        isEmbed: !1,
    };
    renderActions = () => {
        let { inLibrary: e, sku: t, renderCustomActions: n, isMouseOver: i, showBuyInline: l } = this.props,
            r = (l || !t.requiresPayment) && !e;
        return null != n
            ? n()
            : (0, s.jsxs)("div", {
                  className: dm.ED,
                  children: [
                      (0, s.jsx)(o1, {
                          type: o1.Types.DIRECTORY_TILE,
                          sku: t,
                          inLibrary: e,
                          className: r && i ? dm.ae : dm.Ek,
                      }),
                      (0, s.jsx)(o6, { systems: [es.uje.WINDOWS], className: dm.iD }),
                      r ? (0, s.jsx)("div", { children: "deprecated!" }) : null,
                  ],
              });
    };
    renderMedia = () => {
        let {
            playing: e,
            muted: t,
            showMediaPlaceholder: n,
            onToggleMute: i,
            sku: l,
            isHorizontal: a,
            storeListing: d,
        } = this.props;
        return (0, rh.bF)(l)
            ? (0, s.jsx)(dc.e, {
                  sku: l,
                  shape: "custom",
                  containerClassName: dm.A$,
                  backgroundImageClassName: dm.iZ,
                  foregroundImageClassName: dm.O7,
              })
            : (0, s.jsxs)(r.Fragment, {
                  children: [
                      (0, s.jsx)(dd, {
                          className: o()(dm.H1, { [dm.ZC]: a }),
                          video: null != d.previewVideo ? (0, n8.YE)(l.applicationId, d.previewVideo) : void 0,
                          image: null != d.thumbnail ? (0, n8.YE)(l.applicationId, d.thumbnail, 600) : void 0,
                          title: l.name,
                          playing: e,
                          muted: t,
                          placeholder: n,
                          onToggleMute: i,
                          splashClassName: dm.ZI,
                          splashPlaceholderClassName: dm.NB,
                      }),
                      l.exclusive
                          ? (0, s.jsx)(o7, { className: o()(dm.LJ, { [dm.V9]: e }) })
                          : l.isTheGameAwardsWinner
                            ? (0, s.jsx)(o9, { className: o()(dm.LJ, { [dm.V9]: e }) })
                            : null,
                  ],
              });
    };
    render() {
        let {
                sku: e,
                storeListing: t,
                isHorizontal: n,
                className: i,
                renderCustomTagline: l,
                renderCustomTitle: r,
                renderCustomMedia: a,
                isEmbed: o,
            } = this.props,
            d = o ? ov.u : du.A;
        return (0, s.jsx)(d, {
            className: i,
            renderMedia: null != a ? a : this.renderMedia,
            renderTitle: null != r ? r : () => e.name,
            renderTagline: null != l ? l : () => t.tagline,
            renderActions: this.renderActions,
            isHorizontal: n,
        });
    }
}
var dg = n(587895),
    dp = n(976150);
class dA extends r.Component {
    static defaultProps = { renderFallback: es.tEg };
    state = { playing: !1, muted: !0 };
    get analyticsLocation() {
        let {
            analyticsContext: { location: e },
            analyticsSection: t,
        } = this.props;
        return { ...e, section: null != t ? t : es.JJy.APPLICATION_EMBED, object: es.ZSU.CARD };
    }
    componentDidMount() {
        let { sku: e, skuId: t, storeListing: n } = this.props;
        (null == e || null == n) && (0, eP.QB)(t);
    }
    handleToggleMute = () => {
        this.setState({ muted: !this.state.muted });
    };
    handleMouseEnter = () => {
        this.setState({ playing: !0 });
    };
    handleMouseLeave = () => {
        this.setState({ playing: !1 });
    };
    handleActionButtonClick = (e) => e.preventDefault();
    handleBuyButtonClick = (e) => e.preventDefault();
    handleLinkClick = (e) => {
        let { onEmbedClick: t } = this.props;
        null != t && t(e);
    };
    renderViewInStoreButton() {
        return (0, s.jsx)("div", {
            className: dp.h,
            children: (0, s.jsx)(eh.$, {
                role: "link",
                variant: "active",
                size: "sm",
                text: z.intl.string(z.t["W+NB90"]),
                onClick: () => {
                    (0, rm.pX)(es.BVt.APPLICATION_STORE);
                },
            }),
        });
    }
    renderApplicationTile = (e, t) => {
        let {
                inLibrary: n,
                width: i,
                renderCustomTitle: l,
                renderCustomTagline: r,
                renderCustomMedia: a,
                className: o,
            } = this.props,
            { playing: d, muted: c } = this.state;
        return (0, s.jsx)(dh, {
            className: o,
            sku: e,
            storeListing: t,
            playing: d,
            muted: c,
            inLibrary: n,
            onToggleMute: this.handleToggleMute,
            renderCustomActions: () => this.renderActions(e),
            renderCustomTitle: l,
            renderCustomTagline: r,
            renderCustomMedia: a,
            isHorizontal: i > 660,
            isEmbed: !0,
        });
    };
    renderActions = (e) => {
        let { inLibrary: t, application: n, skuId: i, libraryApplication: l, renderCustomActions: r } = this.props;
        if (null != r) return (0, s.jsx)("div", { className: dp.i, children: r() });
        if (null == n) return null;
        let a = null != n && n.primarySkuId === i,
            o = null != l && l.hasFlag(es.hM6.HIDDEN);
        return (0, s.jsxs)("div", {
            className: dp.i,
            children: [
                !a || o
                    ? this.renderViewInStoreButton()
                    : (0, s.jsx)(oK, {
                          application: n,
                          disabledVariant: "primary",
                          size: "sm",
                          className: dp.h,
                          source: es.ThZ.MESSAGE_EMBED,
                          onClick: this.handleActionButtonClick,
                      }),
                (t && !o) || e.premium ? null : (0, s.jsx)(o1, { type: o1.Types.EMBED, sku: e, inLibrary: !1 }),
            ],
        });
    };
    render() {
        let { sku: e, storeListing: t, width: n, fetchFailed: i, renderFallback: l } = this.props;
        return null == e || null == t
            ? i
                ? l()
                : (0, s.jsx)(ov.W, { isHorizontal: n > 660 })
            : e.productLine === es.EZt.PREMIUM
              ? (0, s.jsx)(oB.A, {
                    section: es.JJy.APPLICATION_EMBED,
                    children: (0, s.jsx)(ow.N_, {
                        onClick: this.handleLinkClick,
                        to: es.BVt.APPLICATION_STORE,
                        onMouseEnter: this.handleMouseEnter,
                        onMouseLeave: this.handleMouseLeave,
                        children: this.renderApplicationTile(e, t),
                    }),
                })
              : (0, s.jsx)(oB.A, { section: es.JJy.APPLICATION_EMBED, children: this.renderApplicationTile(e, t) });
    }
}
let df = [ew.A, oM.A, eB.A];
function dx(e) {
    let { skuId: t } = e,
        n = ew.A.get(t),
        i = null != n ? dg.A.getApplication(n.applicationId) : null;
    return {
        sku: n,
        application: i,
        fetchFailed: ew.A.didFetchingSkuFail(t),
        inLibrary: null != n && oM.A.hasApplication(n.applicationId, n.applicationId, !0),
        storeListing: null != n ? eB.A.getForSKU(n.id) : null,
        libraryApplication: null != n ? oM.A.getLibraryApplication(n.applicationId, n.applicationId, !0) : null,
    };
}
let dI = (0, o_.A)((0, oC.A)(dA)),
    dE = u.Ay.connectStores(df, dx)(dI),
    dv = (0, oC.A)(u.Ay.connectStores(df, dx)(dA));
var dC = n(896314),
    d_ = n(866022);
function dj(e) {
    let { onClick: t, libraryApplication: n } = e;
    return (0, s.jsxs)(eL.D, {
        className: d_.kP,
        onClick: t,
        children: [
            (0, s.jsx)(oI.InventoryIcon, { size: "md", color: "currentColor", className: d_.dy }),
            (0, s.jsx)("div", { children: n.isHidden() ? z.intl.string(z.t.Wi99Ro) : z.intl.string(z.t["+tXad7"]) }),
        ],
    });
}
let dN = {
        page: es.liQ.DM_CHANNEL,
        section: es.JJy.GIFT_CODE_EMBED,
        object: es.ZSU.BUTTON_CTA,
        objectType: es.btD.GIFT,
    },
    dy = (e) => {
        let { giftRecipient: t, isPrimary: n, onBeforeOpen: i } = e,
            { analyticsLocations: l } = (0, x.Ay)(f.A.GIFT_CODE_EMBED),
            { openGiftModal: a } = (0, oT.$)({
                giftRecipient: t,
                analyticsLocations: l,
                analyticsObject: dN,
                location: "gift-back-button",
            }),
            o = r.useCallback(
                (e) => {
                    (e.preventDefault(), e.stopPropagation(), i(), a());
                },
                [i, a],
            );
        return (0, s.jsx)("div", {
            className: d_.Kq,
            children: (0, s.jsx)(eh.$, {
                variant: n ? "primary" : "secondary",
                size: "sm",
                text: z.intl.string(z.t["8NN5eX"]),
                icon: oE.GiftIcon,
                onClick: o,
            }),
        });
    };
class db extends r.PureComponent {
    get isHorizontal() {
        let { width: e } = this.props;
        return e >= 660;
    }
    get isClientUpdateRequired() {
        return this.props.resolveErrorCode === es.t02.INVALID_GIFT_REDEMPTION_CLIENT_UPDATE_REQUIRED;
    }
    handleViewInventory() {
        (0, eE.openUserSettings)(eI.WebUserSettings.GIFT_PANEL);
    }
    renderTitle = () => (this.props.isSelfGift ? z.intl.string(z.t.mT9B49) : z.intl.string(z.t.Vo5yHw));
    renderActions = () => {
        let { isSelfGift: e, giftBackButton: t } = this.props,
            n = e
                ? (0, s.jsx)(eh.$, {
                      variant: "primary",
                      size: "sm",
                      text: z.intl.string(z.t["jcSP+g"]),
                      onClick: this.handleViewInventory,
                  })
                : (0, s.jsx)(eh.$, {
                      variant: null != t ? "secondary" : "primary",
                      size: "sm",
                      text: z.intl.string(z.t.bUvv1f),
                      disabled: !0,
                  });
        return null != t ? (0, s.jsxs)(r$.A, { wrap: r$.A.Wrap.WRAP, className: d_.pF, children: [n, t] }) : n;
    };
    renderTagline = () =>
        this.isClientUpdateRequired
            ? z.intl.string(z.t.QXgO5w)
            : this.props.isSelfGift
              ? z.intl.string(z.t.eEM3dq)
              : z.intl.string(z.t.tB8S6u);
    render() {
        return (0, s.jsx)(ov.u, {
            isHorizontal: this.isHorizontal,
            renderTitle: this.renderTitle,
            renderTagline: this.renderTagline,
            renderActions: this.renderActions,
        });
    }
}
class dT extends r.Component {
    get analyticsLocation() {
        let {
            analyticsContext: { location: e },
        } = this.props;
        return { ...e, section: es.JJy.GIFT_CODE_EMBED };
    }
    handleViewLibrary = (e) => {
        let { libraryApplication: t } = this.props;
        (e.preventDefault(),
            null != t && t.isHidden()
                ? (0, rm.pX)(es.BVt.APPLICATION_LIBRARY_SETTINGS)
                : (0, rm.pX)(es.BVt.APPLICATION_LIBRARY, { state: { applicationId: null != t ? t.id : void 0 } }));
    };
    handleVerificationClick = (e) => {
        (e.stopPropagation(), e.preventDefault(), (0, eE.openUserSettings)(eI.WebUserSettings.ACCOUNT_PANEL));
    };
    handleAccept = (e) => {
        let { channelId: t, code: n, content: i, type: l, giftInfo: s } = this.props;
        (e.preventDefault(),
            e.stopPropagation(),
            eH.default.track(es.HAw.OPEN_MODAL, {
                type: "gift_accept",
                location: { ...this.analyticsLocation, object: es.ZSU.BUTTON_CTA },
            }));
        let r = l !== es.lAJ.CUSTOM_GIFT ? void 0 : i;
        (0, oS.h)({ processedCode: n, channelContext: t, customGiftMessage: r, giftInfo: s });
    };
    handleGiftBack = () => {
        eH.default.track(es.HAw.OPEN_MODAL, {
            type: "gift_back",
            location: { ...this.analyticsLocation, object: es.ZSU.BUTTON_CTA },
        });
    };
    handleLaunchGame = (e) => {
        (e.preventDefault(), e.stopPropagation());
        let { skuApplication: t, sku: n, isSelfGift: i } = this.props;
        null != t &&
            (eH.default.track(es.HAw.SLAYER_STOREFRONT_GAME_LAUNCH_CLICKED, {
                location_stack: [f.A.GIFT_CODE_EMBED],
                sku_id: n?.id,
                application_id: t.id,
                is_gift: !i,
            }),
            oD.A.launchGame(t.id));
    };
    handleEmbedClick = (e) => {
        let { giftCode: t, sku: n, skuApplication: i } = this.props;
        null != n && (0, rh.bF)(n) && null != i && null != i.guildId
            ? (e.preventDefault(),
              (0, rI.R)({
                  skuId: n.id,
                  applicationId: i.id,
                  isStorefront: !1,
                  analyticsLocations: [f.A.GIFT_CODE_EMBED],
              }))
            : null != t &&
              t.isSubscription &&
              (e.preventDefault(), (0, eE.openUserSettings)(eI.WebUserSettings.NITRO_PANEL));
    };
    handleClaimPromotion = (e) => {
        (e.stopPropagation(), e.preventDefault());
        let t = this.props.giftCode?.code;
        null != t && window.open(es.BVt.BILLING_PROMOTION_REDEMPTION(t));
    };
    renderExpiration(e) {
        let { libraryApplication: t, isSelfGift: n } = this.props;
        if (e.redeemed || e.isClaimed || null != t || null == e.expiresAt) return null;
        let i = n && (0, oy.mn)(e) ? dC.default.P9ZU7b : z.t.nZBvUR;
        return z.intl.format(i, { hours: e.expiresAt.diff(sG()(), "h") });
    }
    renderTagline(e) {
        let t = this.renderBody(e),
            n = null != this.props.giftBackRecipient ? this.renderExpiration(e) : null;
        return null == n
            ? t
            : (0, s.jsxs)(s.Fragment, { children: [t, (0, s.jsx)("div", { className: d_.q0, children: n })] });
    }
    renderActions(e) {
        let { libraryApplication: t, giftBackRecipient: n } = this.props,
            i = null != n,
            l = i ? null : this.renderExpiration(e);
        return (0, s.jsxs)(r$.A, {
            justify: r$.A.Justify.BETWEEN,
            children: [
                (0, s.jsxs)(r$.A, {
                    wrap: i ? r$.A.Wrap.WRAP : r$.A.Wrap.NO_WRAP,
                    className: i ? d_.pF : void 0,
                    children: [
                        this.renderButton(e),
                        this.renderGiftBackButton(this.isGiftBackPrimary(e)),
                        null == t || e.isSubscription
                            ? null
                            : (0, s.jsx)(dj, { onClick: this.handleViewLibrary, libraryApplication: t }),
                    ],
                }),
                (0, s.jsxs)(r$.A, {
                    align: r$.A.Align.END,
                    justify: r$.A.Justify.END,
                    className: d_.yu,
                    direction: r$.A.Direction.VERTICAL,
                    children: [
                        e.hasMultipleCopies ? (0, s.jsx)("div", { children: this.renderGiftCodeCopiesLeft(e) }) : null,
                        null != l ? (0, s.jsx)("div", { children: l }) : null,
                    ],
                }),
            ],
        });
    }
    renderGiftCodeCopiesLeft(e) {
        let t = e.isSubscription ? z.t["4iHwKT"] : z.t.YeLq88;
        return z.intl.format(t, { remaining: e.remainingUses, total: e.maxUses });
    }
    isAcceptDisabled(e) {
        let { libraryApplication: t, currentUser: n, isSelfGift: i } = this.props,
            l =
                (!e.isSubscription && null != t) ||
                (!e.isSelfRedeemable && i) ||
                (e.isExistingPremiumSubscriptionDisallowed && (0, tq.TW)(n));
        return e.redeemed || l || e.isClaimed || !n.verified;
    }
    isGiftBackPrimary(e) {
        let { giftBackRecipient: t, canLaunchRedeemedSlayerGameItem: n } = this.props;
        return null != t && !0 !== n && this.isAcceptDisabled(e);
    }
    renderButton(e) {
        if (this.props.canLaunchRedeemedSlayerGameItem)
            return (0, s.jsx)("div", {
                children: (0, s.jsx)(eh.$, {
                    variant: "primary",
                    size: "sm",
                    text: z.intl.string(z.t["s+J8Dl"]),
                    onClick: this.handleLaunchGame,
                }),
            });
        let t = this.isAcceptDisabled(e),
            n = e.redeemed
                ? z.intl.string(z.t.BTihou)
                : null != e.giftStyle
                  ? z.intl.string(z.t.TiZFqX)
                  : z.intl.string(z.t.bUvv1f),
            i = this.isGiftBackPrimary(e) ? "secondary" : "primary";
        return (0, s.jsx)("div", {
            className: (0, t2.hU)(e) ? d_.UQ : void 0,
            children: (0, s.jsx)(eh.$, { variant: i, size: "sm", text: n, onClick: this.handleAccept, disabled: t }),
        });
    }
    renderGiftBackButton(e) {
        let { giftBackRecipient: t } = this.props;
        return null == t ? null : (0, s.jsx)(dy, { giftRecipient: t, isPrimary: e, onBeforeOpen: this.handleGiftBack });
    }
    isCustomGiftMessage() {
        let { type: e } = this.props;
        return e === es.lAJ.CUSTOM_GIFT;
    }
    renderTitle(e) {
        let { currentUser: t, isSelfGift: n, sku: i } = this.props;
        return this.isCustomGiftMessage() && !n
            ? z.intl.formatToPlainString(z.t.t1SOId, { recipientDisplayName: oU.Ay.getName(t) })
            : null == i
              ? null
              : e.isSubscription
                ? n
                    ? z.intl.string(z.t["2PJ1NP"])
                    : z.intl.string(z.t.hrnGng)
                : n
                  ? z.intl.string(z.t.QLEMld)
                  : z.intl.string(z.t.W4DBcy);
    }
    renderBody(e) {
        let {
            libraryApplication: t,
            isSelfGift: n,
            sku: i,
            gifter: l,
            subscriptionPlan: s,
            currentUser: r,
        } = this.props;
        if (null == i) return z.intl.string(z.t.ZTNur7);
        if (!n && this.isCustomGiftMessage() && !e.redeemed) return (0, rh.bF)(i) ? this.props.content : void 0;
        let a = i.isPreorder() ? z.intl.formatToPlainString(z.t.evinTd, { name: i.name }) : i.name;
        if (e.redeemed)
            return e.isSubscription || (0, t2.hU)(e) || (0, rh.bF)(i)
                ? z.intl.string(z.t.mVC3Cv)
                : z.intl.format(z.t["ss/L+/"], { skuName: a, onViewInLibrary: this.handleViewLibrary });
        if (!e.isSubscription && null != t)
            return z.intl.format(z.t.UdXO8P, { skuName: a, onViewInLibrary: this.handleViewLibrary });
        if (e.isClaimed) return z.intl.string(z.t.ARWFQX);
        if (!r.verified) return z.intl.format(z.t.GQxl7v, { onClick: this.handleVerificationClick });
        if (n)
            return e.isSelfRedeemable
                ? z.intl.string(z.t["lQI+cB"])
                : z.intl.formatToPlainString(z.t["A+etHx"], { skuName: a });
        if (e.isExistingPremiumSubscriptionDisallowed) return z.intl.string(z.t.UCIU9y);
        if (e.hasMultipleCopies)
            return null != l
                ? e.isSubscription
                    ? z.intl.format(z.t.l3VxgG, { username: oU.Ay.getUserTag(l), maxUses: e.maxUses, skuName: a })
                    : z.intl.format(z.t["9cYrw5"], {
                          username: oU.Ay.getUserTag(l),
                          totalCopies: e.maxUses,
                          skuName: a,
                      })
                : e.isSubscription
                  ? z.intl.formatToPlainString(z.t.svrO3W, { maxUses: e.maxUses, skuName: a })
                  : z.intl.formatToPlainString(z.t["3AgAn3"], { totalCopies: e.maxUses, skuName: a });
        if (e.isSubscription) {
            if (null == s) return z.intl.string(z.t.ZTNur7);
            if (null != l) {
                let e = s.interval === nb.WT.MONTH ? z.t["/RDIEA"] : z.t["3CX6Ev"];
                return z.intl.format(e, { username: oU.Ay.getUserTag(l), skuName: a, intervalCount: s.intervalCount });
            }
            let e = s.interval === nb.WT.MONTH ? z.t["2O4lo5"] : z.t["+XjmsR"];
            return z.intl.format(e, { skuName: a, intervalCount: s.intervalCount });
        }
        return null != l ? z.intl.format(z.t["3HsdQ/"], { username: oU.Ay.getUserTag(l) }) : z.intl.string(z.t.Jdnjjj);
    }
    renderCustomGiftBox = (e) => {
        let { width: t } = this.props;
        if (null == e || null == e.giftStyle) return null;
        let n = nb.Wx.includes(e.giftStyle),
            i = o()(d_.gB, { [d_.El]: n, [d_.by]: t >= 660 }),
            l = o()({ [d_.gc]: n, [d_.Ei]: n && t >= 660, [d_.ww]: !n, [d_.wy]: !n && t >= 660 });
        return (0, s.jsxs)("div", {
            className: i,
            children: [
                n && (0, s.jsx)(oP, { className: d_.nr }),
                null != e.giftStyle &&
                    (0, s.jsx)(oR.A, {
                        defaultAnimationState: e.redeemed ? oN.oA.LOOP : oN.oA.IDLE,
                        giftStyle: e.giftStyle,
                        className: l,
                    }),
            ],
        });
    };
    renderPromotionActions() {
        return (0, s.jsx)(eh.$, {
            variant: "primary",
            size: "sm",
            text: z.intl.string(z.t["71nuwc"]),
            onClick: this.handleClaimPromotion,
        });
    }
    renderEmbed() {
        let { giftCode: e, width: t, sku: n, giftBackRecipient: i } = this.props;
        if (null == e) return null;
        let l = null != e.giftStyle && !(0, rh.bF)(n),
            r = null != i,
            a = t > 660,
            d = (0, s.jsx)(dv, {
                className: o()({ [d_.al]: r && !a, [d_.yA]: r && a }),
                skuId: e.skuId,
                onEmbedClick: this.handleEmbedClick,
                analyticsSection: es.JJy.GIFT_CODE_EMBED,
                renderCustomActions: () => this.renderActions(e),
                renderCustomTitle: () => this.renderTitle(e),
                renderCustomTagline: () => this.renderTagline(e),
                renderCustomMedia: l ? () => this.renderCustomGiftBox(e) : void 0,
                width: t,
            });
        return r ? (0, s.jsx)("div", { className: d_.$F, children: d }) : d;
    }
    render() {
        let { giftCode: e, resolved: t, resolveErrorCode: n, width: i, isSelfGift: l } = this.props;
        if (null != e && null != e.promotion)
            return (0, s.jsx)(dv, {
                skuId: e.skuId,
                onEmbedClick: this.handleClaimPromotion,
                analyticsSection: es.JJy.GIFT_CODE_EMBED,
                renderCustomActions: () => this.renderPromotionActions(),
                renderCustomTitle: () => z.intl.string(z.t.X4p5uH),
                renderCustomTagline: () => z.intl.string(z.t.VIuwD7),
                width: i,
            });
        if (null == e || e.revoked)
            if (t)
                return (0, s.jsx)(db, {
                    isSelfGift: l,
                    width: i,
                    resolveErrorCode: n,
                    giftBackButton: this.renderGiftBackButton(!0),
                });
            else return (0, s.jsx)(ov.W, { isHorizontal: i >= 660 });
        return (0, t2.hU)(e)
            ? (0, s.jsx)("div", { className: d_.mp, children: this.renderEmbed() })
            : this.renderEmbed();
    }
}
let dS = (0, o_.A)((0, oC.A)(dT)),
    dR = function (e) {
        let { code: t, author: n, channelId: i } = e,
            {
                giftCode: l,
                resolved: r,
                resolveErrorCode: a,
            } = (0, u.cf)([oL.A], () => {
                let e = oL.A.getError(t);
                return { giftCode: oL.A.get(t), resolved: oL.A.getIsResolved(t), resolveErrorCode: e?.code ?? null };
            }),
            o = (0, u.bG)([D.default], () => (null != l && null != l.userId ? D.default.getUser(l.userId) : null)),
            d = (0, u.bG)([ew.A], () => (null != l ? ew.A.get(l.skuId) : null)),
            c = (0, u.bG)([oM.A], () =>
                null != d && l?.entitlementBranches != null ? oO.YI(l.entitlementBranches, d, oM.A) : null,
            ),
            m = (0, ru.h)(d?.applicationId),
            h = null != d && (0, rh.bF)(d) && l?.redeemed === !0,
            [g] = (0, ok.L_)(h ? m?.id : null),
            p = (0, oG.zz)(l?.subscriptionPlanId),
            A = (0, u.bG)([k.default], () => (null != l ? k.default.getId() === l.userId : k.default.getId() === n.id)),
            f = (0, u.bG)([L.A], () => {
                let e = L.A.getChannel(i);
                return null != e && e.isDM() && !e.isSystemDM() ? e.getRecipientId() : null;
            }),
            x = (0, u.bG)([M.A], () => null != f && M.A.isBlocked(f)),
            I = (0, oj.dw)(),
            E = null != f && n.id === f ? n : null,
            v = null != E && (null != l || r) && l?.promotion == null && !A && !I && !x && (0, tq.Rb)(E),
            { enabled: C } = ob.useConfig({ location: "dm_gift_embed_gift_back" }, { autoTrackExposure: v });
        return (0, s.jsx)(dS, {
            ...e,
            giftBackRecipient: v && C ? E : null,
            skuApplication: m,
            canLaunchRedeemedSlayerGameItem: g,
            giftCode: l,
            resolved: r,
            resolveErrorCode: a,
            gifter: o,
            libraryApplication: c,
            subscriptionPlan: p,
            sku: d,
            isSelfGift: A,
        });
    };
var dk = n(287912),
    dL = n(107123),
    dM = n(698441),
    dP = n(427080),
    dD = n(346542),
    dO = n(916988),
    dG = n(963055),
    dU = n(95701),
    dw = n(299091),
    dB = n(537975),
    dH = n(294630),
    dF = n(713654),
    dV = n(624394);
function dK(e) {
    let { members: t, membersOnline: n, textColor: i } = e,
        l = [];
    return (
        null != n &&
            n > 0 &&
            l.push(
                (0, s.jsxs)(
                    "div",
                    {
                        className: dV.MY,
                        children: [
                            (0, s.jsx)("i", { className: dV.QD }),
                            (0, s.jsx)(p.E, {
                                variant: "body-xs/normal",
                                className: dV.U9,
                                color: i,
                                children: z.intl.format(z.t["LC+S+m"], { membersOnline: n }),
                            }),
                        ],
                    },
                    "onlineCount",
                ),
            ),
        null != t &&
            l.push(
                (0, s.jsxs)(
                    "div",
                    {
                        className: dV.MY,
                        children: [
                            (0, s.jsx)("i", { className: dV.o6 }),
                            (0, s.jsx)(p.E, {
                                variant: "body-xs/normal",
                                className: dV.U9,
                                color: i,
                                children: z.intl.format(z.t.zRl6XR, { count: t }),
                            }),
                        ],
                    },
                    "memberCount",
                ),
            ),
        (0, s.jsx)("div", { className: dV.rc, children: l })
    );
}
function dz(e) {
    let { channel: t, guild: n, hasEnded: i, textColor: l } = e,
        r = (0, iS.Ay)(t);
    if (null != t && null != n) {
        let e = (0, dF.gU)(t, n);
        return (0, s.jsxs)("div", {
            className: o()(dV.Ix, { [dV.v6]: i }),
            children: [
                null != e ? (0, s.jsx)(e, { className: dV.p, size: "xs", color: "currentColor" }) : null,
                (0, s.jsx)(rY.A, {
                    children: (0, s.jsx)(p.E, {
                        variant: "body-xs/normal",
                        color: l,
                        children: z.intl.format(z.t["dc+LW4"], { channelName: r ?? "", serverName: n.name }),
                    }),
                }),
            ],
        });
    }
    return null != n
        ? (0, s.jsx)("div", {
              className: o()(dV.Ix, { [dV.v6]: i }),
              children: (0, s.jsx)(rY.A, {
                  children: (0, s.jsx)(p.E, {
                      variant: "body-xs/normal",
                      color: l,
                      children: z.intl.format(z.t.u0vaDE, { guildName: n.name }),
                  }),
              }),
          })
        : null;
}
function dW(e) {
    let { invite: t, message: n, getAcceptInviteContext: i } = e,
        { target_type: l, target_application: r } = t;
    ey()(l === dH.y.EMBEDDED_APPLICATION && null != r, "invalid application invite");
    let a = t.channel?.id,
        o = (0, u.bG)([L.A], () => L.A.getChannel(a), [a]);
    return null == o
        ? null
        : (0, s.jsx)(e0.O, {
              applicationId: r.id,
              channel: o,
              variant: "game_invite",
              children: (e) =>
                  (0, s.jsx)(dY, { invite: t, message: n, getAcceptInviteContext: i, application: e, channel: o }),
          });
}
function dY(e) {
    let t,
        n,
        { invite: i, message: l, getAcceptInviteContext: a, application: o, channel: d } = e,
        { approximate_member_count: c, approximate_presence_count: m, target_application: h } = i;
    ey()(null != h, "invalid application invite");
    let g = r.useCallback(() => {
            eH.default.track(es.HAw.EMBEDDED_APPLICATION_INVITE_EMBED_VIEWED, {
                application_id: h.id,
                invite_inviter_id: i.inviter?.id,
            });
        }, [i.inviter?.id, h.id]),
        p = (0, u.bG)([n6.A], () => (null != i.guild ? n6.A.getGuild(i.guild.id) : null), [i]),
        A = (0, u.bG)(
            [eo.Ay],
            () => i?.channel != null && eo.Ay.getSelfEmbeddedActivityForChannel(i.channel.id)?.applicationId === h.id,
        ),
        I = (0, u.bG)([eo.Ay], () =>
            (i.channel?.id != null ? eo.Ay.getEmbeddedActivitiesForChannelIncludingHidden(i.channel.id) : []).some(
                (e) => {
                    let { applicationId: t } = e;
                    return h.id === t;
                },
            ),
        ),
        E = (0, u.bG)([te.A], () => null != d && te.A.can(es.xBc.USE_EMBEDDED_ACTIVITIES, d), [d]),
        { analyticsLocations: v } = (0, x.Ay)(f.A.INVITE_EMBED),
        C = (0, u.yK)(
            [eo.Ay],
            () =>
                null != d
                    ? eo.Ay.getEmbeddedActivitiesForChannelIncludingHidden(d.id)
                          .filter((e) => e.applicationId === h.id)
                          .flatMap((e) => Array.from(e.userIds))
                    : [],
            [d, h.id],
        ),
        _ = (0, u.yK)([D.default], () => C.map((e) => D.default.getUser(e)).filter((e) => null != e), [C]),
        j = r.useCallback(() => {
            ((0, dk.he)(
                {
                    invite: i,
                    action: "accept",
                    inviter_id: l.author.id,
                    invite_message_id: l.id,
                    invite_instance_id: (0, l2._U)(i.code, l.id),
                },
                v,
            ),
                dk.Ay.acceptInviteAndTransitionToInviteChannel({
                    inviteKey: i.code,
                    context: a("Invite Button Embed", i.code),
                    analyticsLocations: v,
                }));
        }, [i, l, v, a]),
        N = i.state === es.elq.ACCEPTING,
        y = null != p;
    if (null == p) {
        if (null == i.guild) return (0, s.jsx)(i$, {});
        p = (0, dB.DY)(i.guild);
    }
    t = y
        ? A
            ? z.intl.string(z.t.DPfdsq)
            : I
              ? z.intl.string(z.t.sqe0hj)
              : z.intl.string(z.t.RscU7I)
        : z.intl.string(z.t["2BP08E"]);
    let b = (y && !E) || (y && A);
    return (E || (n = z.intl.string(z.t.hHGrWz)), null == i.code || "" === i.code)
        ? null
        : (0, s.jsx)(x.f5, {
              value: v,
              children: (0, s.jsx)(dZ, {
                  app: o,
                  activityUsers: _,
                  isMember: y,
                  channel: d,
                  guild: p,
                  message: l,
                  members: c,
                  membersOnline: m,
                  isActivityActive: I,
                  submitting: N,
                  buttonLabel: t,
                  disabled: b,
                  disabledReason: n,
                  handleAcceptInvite: j,
                  onView: g,
              }),
          });
}
function dZ(e) {
    let {
            app: t,
            activityUsers: n,
            isMember: i,
            channel: l,
            guild: a,
            message: o,
            members: d,
            membersOnline: c,
            isActivityActive: u,
            submitting: m,
            buttonLabel: h,
            disabled: g,
            disabledReason: p,
            handleAcceptInvite: A,
            onView: f,
        } = e,
        { bot: x, icon: I } = t,
        E = O.Ay.getApplicationIconURL({ id: t.id, icon: I, bot: x }),
        v = (0, J.F)(t),
        C = (0, q.f)(t),
        _ = n.length,
        j = r.useMemo(
            () => [
                {
                    label: h,
                    trackingArea: i ? Z.kY.PLAY : Z.kY.JOIN_SERVER,
                    submitting: m,
                    disabled: g,
                    disabledReason: g && null != p ? p : void 0,
                    onClick: A,
                },
            ],
            [h, i, m, g, p, A],
        );
    return (0, s.jsx)(w.h, {
        header: t.name,
        title: z.intl.string(z.t["7vb6nw"]),
        iconSrc: E,
        ...C,
        onClickBanner: v,
        info: (0, s.jsxs)("div", {
            className: dV.QR,
            children: [
                (0, s.jsx)(dz, { channel: l, guild: a, hasEnded: !u, textColor: "none" }),
                i
                    ? _ > 0 &&
                      (0, s.jsx)(Y, {
                          activityUsers: n,
                          guildId: a.id,
                          activityText: z.intl.formatToPlainString(z.t.yJj035, { count: _ }),
                      })
                    : (0, s.jsx)(dK, { members: d, membersOnline: c, textColor: "none" }),
            ],
        }),
        actions: j,
        onClickContent: v,
        trackingConfig: {
            id: t.id,
            linkType: $.J.ACTIVITY_INVITE,
            onView: f,
            guildId: a.id,
            channelId: l?.id,
            messageId: o.id,
            isDeadEnd: !u,
        },
    });
}
var dX = n(4274);
function dq(e) {
    let { author: t, inviteError: n } = e,
        i =
            (0, u.bG)([k.default], () => k.default.getId()) === t.id
                ? z.intl.string(z.t.C89OLE)
                : z.intl.string(z.t.YVub5y),
        l = (0, dX.g3)(n?.code);
    return (0, s.jsxs)(iJ.A, {
        children: [
            (0, s.jsx)(iJ.A.Header, { text: i }),
            (0, s.jsxs)(iJ.A.Body, {
                children: [
                    (0, s.jsx)(iJ.A.Icon, { expired: !0 }),
                    (0, s.jsx)(iJ.A.Info, {
                        expired: !0,
                        title: l?.title ?? z.intl.string(z.t["Jhx/ud"]),
                        children: l?.description ?? n?.message,
                    }),
                ],
            }),
        ],
    });
}
var dJ = n(308528),
    d$ = n(619019);
function dQ(e) {
    let { invite: t, message: n, getAcceptInviteContext: i } = e,
        l = (0, u.bG)([k.default], () => k.default.getId()),
        a = t.inviter?.id === l,
        o = t.state === es.elq.ACCEPTING,
        { analyticsLocations: d } = (0, x.Ay)(f.A.INVITE_EMBED),
        c = (0, u.bG)([M.A], () => null != t.inviter && M.A.isFriend(t.inviter?.id)),
        m = r.useCallback(() => {
            let e = "noop";
            (null != t.inviter &&
                null != L.A.getDMFromUserId(t.inviter.id) &&
                ((e = "transition"), dJ.default.openPrivateChannel({ recipientIds: [t.inviter.id] })),
                (0, dk.he)(
                    {
                        invite: t,
                        action: e,
                        inviter_id: n.author.id,
                        invite_message_id: n.id,
                        invite_instance_id: (0, l2._U)(t.code, n.id),
                    },
                    d,
                ));
        }, [t, n, d]),
        h = r.useCallback(() => {
            (0, dk.he)(
                {
                    invite: t,
                    action: "accept",
                    inviter_id: n.author.id,
                    invite_message_id: n.id,
                    invite_instance_id: (0, l2._U)(t.code, n.id),
                },
                d,
            );
            let e = i("Invite Button Embed", t.code);
            dk.Ay.acceptInviteAndTransitionToInviteChannel({ inviteKey: t.code, context: e });
        }, [t, n, d, i]);
    if (null == t.inviter) return null;
    let g = c ? m : h,
        p = z.intl.string(z.t.ib7Ng1),
        A = "active";
    c
        ? ((p = z.intl.string(z.t.xhxnPn)), (A = "secondary"))
        : a && ((p = z.intl.string(z.t.ib7Ng1)), (A = "secondary"));
    let I = a ? z.intl.string(z.t.eQyu1F) : z.intl.string(z.t.PYJHW6),
        E = null != t.inviter ? `${t.inviter.username}` : "",
        v = null != t.inviter ? oU.Ay.getUserTag(t.inviter) : "";
    return (0, s.jsxs)(iJ.A, {
        children: [
            (0, s.jsx)(iJ.A.Header, { text: I }),
            (0, s.jsxs)(iJ.A.Body, {
                children: [
                    (0, s.jsxs)("div", {
                        className: l0.iH,
                        children: [
                            (0, s.jsx)(iJ.A.Icon, { user: new d$.A(t.inviter), onClick: c ? g : void 0 }),
                            (0, s.jsx)(iJ.A.Info, { title: E, onClick: c ? g : void 0, children: v }),
                        ],
                    }),
                    (0, s.jsx)(eh.$, { onClick: g, text: p, loading: o, disabled: a, variant: A }),
                ],
            }),
        ],
    });
}
var d0 = n(342952);
function d1(e) {
    let { invite: t, message: n, currentUserId: i, onTransitionToInviteChannel: l, onAcceptInstantInvite: a } = e,
        o = i === n.author.id,
        d = t.state === es.elq.ACCEPTING,
        c = (0, u.bG)([L.A], () => (null != t.channel ? L.A.getChannel(t.channel.id) : null), [t]);
    ey()(null == c || c.isPrivate(), "must be a private channel");
    let { analyticsLocations: m } = (0, x.Ay)(f.A.INVITE_EMBED),
        h = null != c,
        g = r.useRef(null),
        A = r.useCallback(() => {
            let e = "noop";
            (h ? (l(), (e = "transition")) : (a(), (e = "accept")),
                (0, dk.he)(
                    {
                        invite: t,
                        action: e,
                        inviter_id: n.author.id,
                        invite_message_id: n.id,
                        invite_instance_id: (0, l2._U)(t.code, n.id),
                    },
                    m,
                ));
        }, [t, n, m, h, l, a]),
        I = (function (e, t) {
            if (null == t && null == e.channel) return null;
            let n = [];
            if (null == t && null != e.channel) {
                let t = (0, dU.OY)(e.channel),
                    i = (0, iS.Bi)(t);
                return {
                    channel: t,
                    recipients: (n = null != e.channel.recipients ? e.channel.recipients : []),
                    customGroupName: i,
                };
            }
            if (null != t) {
                n =
                    t.recipients?.reduce((e, t) => {
                        let n = D.default.getUser(t);
                        return (null != n && e.push(n), e);
                    }, []) ?? [];
                let e = (0, iS.Bi)(t),
                    i = D.default.getCurrentUser();
                return (null != i && n.push(i), { channel: t, recipients: n, customGroupName: e });
            }
            return null;
        })(t, c ?? null);
    if (null == I) return (0, s.jsx)(i$, {});
    let {
            bodyTitle: E,
            headerText: v,
            buttonText: C,
            buttonVariant: _,
        } = (function (e, t, n) {
            let i,
                { recipients: l, customGroupName: s } = e,
                r =
                    null != s
                        ? s
                        : 0 ===
                            (i = l
                                .map((e) => {
                                    let t = M.A.getNickname(e.id);
                                    if (null != t && "" !== t) return t;
                                    let n = e instanceof d$.A ? e : D.default.getUser(e.id);
                                    if (null != n) {
                                        let e = oU.Ay.getName(n);
                                        if (null != e) return e;
                                    }
                                    return e.username;
                                })
                                .filter((e) => "" !== e)).length
                          ? z.intl.string(z.t.LJpTRF)
                          : 1 === i.length
                            ? i[0]
                            : 2 === i.length
                              ? z.intl.formatToPlainString(z.t.gwRP0Y, { first: i[0], second: i[1] })
                              : 3 === i.length
                                ? z.intl.formatToPlainString(z.t["/KSOKY"], { first: i[0], second: i[1], third: i[2] })
                                : z.intl.formatToPlainString(z.t.m5uYso, { first: i[0], second: i[1] }),
                a = z.intl.string(z.t.gVDdRn),
                o = "active";
            return (
                n && ((a = z.intl.string(z.t.cEnaWx)), (o = "secondary")),
                {
                    bodyTitle: r,
                    headerText: t ? z.intl.string(z.t.Fyamu8) : z.intl.string(z.t["2tr5Qz"]),
                    buttonText: a,
                    buttonVariant: o,
                }
            );
        })(I, o, h),
        { channel: j, recipients: N } = I,
        y = N.map((e) =>
            e instanceof d$.A
                ? e
                : (D.default.getUser(e.id) ?? new d$.A({ id: e.id, username: e.username, avatar: e.avatar ?? null })),
        ),
        b = null != j.icon,
        T = z.intl.format(z.t.zRl6XR, { count: N.length });
    return (0, s.jsxs)(iJ.A, {
        className: l0.TV,
        children: [
            (0, s.jsx)(p.E, {
                variant: "body-sm/medium",
                color: "text-muted",
                className: l0.JO,
                lineClamp: 1,
                children: v,
            }),
            (0, s.jsxs)(iJ.A.Body, {
                children: [
                    (0, s.jsxs)("div", {
                        className: `${l0.iH} ${l0.mx}`,
                        children: [
                            b &&
                                (0, s.jsx)(iJ.A.Icon, {
                                    channel: j,
                                    onClick: h ? A : void 0,
                                    channelIconSize: tA._3.SIZE_48,
                                }),
                            (0, s.jsx)(iJ.A.Info, {
                                title: (0, s.jsx)(rY.A, { children: E }),
                                onClick: h ? A : void 0,
                                titleVariant: "heading-sm/medium",
                                detailVariant: "body-sm/medium",
                                children: (0, s.jsx)("div", {
                                    className: l0.er,
                                    children:
                                        y.length > 0
                                            ? (0, s.jsx)(eL.D, {
                                                  className: l0.N_,
                                                  onClick: (e) => {
                                                      g.current?.openUserList(e.currentTarget);
                                                  },
                                                  children: T,
                                              })
                                            : T,
                                }),
                            }),
                            y.length > 0 &&
                                (0, s.jsx)(d0.A, {
                                    ref: g,
                                    className: l0.t2,
                                    users: y,
                                    maxUsers: 3,
                                    size: tA._3.SIZE_32,
                                    channelId: j.id,
                                    popoutClassName: l0.BV,
                                }),
                        ],
                    }),
                    (0, s.jsx)(eh.$, { onClick: A, loading: d, disabled: h, variant: _, text: C, fullWidth: !0 }),
                ],
            }),
        ],
    });
}
var d2 = n(821418),
    d3 = n(340837);
let d5 = function (e, t) {
    let [n] = e,
        { guild: i } = t;
    return (
        !(null != i && (0, c.Lt)(n.getSelfMember(i.id)?.flags ?? 0, d3.D.IS_GUEST)) ||
        (0, c.Lt)(t.flags ?? 0, d2.Q.IS_GUEST_INVITE)
    );
};
var d6 = n(517905);
function d4(e) {
    let t,
        i,
        l,
        {
            onTransitionToInviteChannel: a,
            onAcceptInstantInvite: o,
            guild: d,
            invite: m,
            message: g,
            currentUserId: A,
        } = e,
        I = A === g.author.id,
        { channel: E, approximate_member_count: v, approximate_presence_count: C } = m,
        _ = m.state === es.elq.ACCEPTING,
        j = null != E ? (0, dU.OY)(E) : null,
        N = null != d,
        y = null != j,
        b = null != j && j.isGuildStageVoice(),
        T = (0, c.Lt)(m.flags ?? 0, d2.Q.IS_GUEST_INVITE),
        S = j?.isGuildVoiceOrThread() ?? !1,
        R = d?.features.has(es.GuildFeatures.HUB) ?? !1,
        k = d?.id,
        { analyticsLocations: L } = (0, x.Ay)(f.A.INVITE_EMBED);
    (0, e2.A)({
        name: e1.ImpressionNames.INVITE_EMBED,
        type: e1.ImpressionTypes.VIEW,
        properties: {
            invite_code: m.code,
            invite_guild_id: m.guild?.id,
            invite_channel_id: E?.id,
            invite_instance_id: (0, l2._U)(m.code, g.id),
            invite_channel_type: E?.type,
            embed_type: "guild_invite",
            location_stack: L,
        },
    });
    let [M, P] = r.useState(!1),
        D = r.useCallback(() => P(!1), []),
        O = r.useRef(null),
        G = (0, u.bG)([sh.Ay], () => d5([sh.Ay], m)),
        U = r.useCallback(() => {
            (P(!0), (0, dk.Pq)(k, "show profile", L));
        }, [k, L]),
        w = r.useCallback(() => {
            let e = "noop";
            (N ? (a(), (e = "transition")) : (o(), (e = "accept")),
                (0, dk.he)(
                    {
                        invite: m,
                        action: e,
                        inviter_id: g.author.id,
                        invite_message_id: g.id,
                        invite_instance_id: (0, l2._U)(m.code, g.id),
                    },
                    L,
                ));
        }, [m, g, L, N, a, o]);
    if (null == d) {
        if (null == m.guild) return (0, s.jsx)(i$, {});
        (d = dB.DY(m.guild)).premiumTier = m.guild.premium_tier ?? es.TVA.NONE;
    }
    let B = (function (e) {
        let { isVoiceChannel: t, isHubGuild: n, isOwnInvite: i, isGuest: l, isStage: s, isStream: r } = e;
        if (t)
            if (i)
                if (r) return z.intl.string(z.t.N85DCl);
                else if (s) return z.intl.string(z.t.TJQcNv);
                else if (l) return z.intl.string(z.t.mJyBir);
                else return z.intl.string(z.t.lxTgP9);
            else if (r) return z.intl.string(z.t.Mnvc3C);
            else if (s) return z.intl.string(z.t.FdPNr5);
            else if (l) return z.intl.string(z.t.f4gmrf);
            else return z.intl.string(z.t.H39rEY);
        return n
            ? i
                ? z.intl.string(z.t.UxmnHx)
                : z.intl.string(z.t.sigPEf)
            : i
              ? z.intl.string(z.t["oU/lsl"])
              : z.intl.string(z.t.BoQUFf);
    })({ isVoiceChannel: S, isOwnInvite: I, isGuest: T, isHubGuild: R, isStage: b, isStream: !1 });
    return (
        (i = (0, s.jsxs)("span", {
            className: l0.FA,
            children: [
                (0, s.jsx)(d6.A, {
                    guildId: d.id,
                    name: d.name,
                    shouldShow: M,
                    onRequestClose: D,
                    targetElementRef: O,
                    children: () => (0, s.jsx)(iJ.A.GuildName, { guild: d, ref: O }),
                }),
                (0, s.jsx)("span", {
                    className: l0.E3,
                    children: (0, s.jsx)(a3.A, { guild: d, isBannerVisible: !1, disableBoostClick: !0 }),
                }),
            ],
        })),
        T &&
            (l = (0, s.jsx)(tw.m, {
                asContainer: !0,
                text: z.intl.string(z.t["/FeTK6"]),
                children: (0, s.jsx)(ip.CircleInformationIcon, { size: "md", color: "currentColor", className: l0.G }),
            })),
        S
            ? ((i = (0, s.jsx)(iJ.A.Channel, { channel: j })),
              (t = (0, s.jsxs)("span", {
                  className: l0.FA,
                  children: [
                      z.intl.format(z.t["2wimj5"], { guildName: d.name }),
                      (0, s.jsx)("span", {
                          className: l0.E3,
                          children: (0, s.jsx)(a3.A, { guild: d, isBannerVisible: !1 }),
                      }),
                  ],
              })))
            : (null != v && v >= 5) || (null != C && C > 0)
              ? (t = (0, s.jsx)(iJ.A.Data, { members: v, membersOnline: C }))
              : y && (t = (0, s.jsx)(iJ.A.Channel, { channel: j, guild: d })),
        (0, s.jsxs)(iJ.A, {
            children: [
                (0, s.jsx)(iJ.A.GuildSplash, { guild: d }),
                (0, s.jsx)(iJ.A.Header, { text: B, extra: l }),
                (0, s.jsxs)(iJ.A.Body, {
                    children: [
                        (0, s.jsxs)("div", {
                            className: l0.iH,
                            children: [
                                (0, s.jsx)(iJ.A.Icon, { guild: d }),
                                (0, s.jsx)(iJ.A.Info, { title: i, onClick: U, children: t }),
                            ],
                        }),
                        (0, s.jsx)("div", {
                            className: l0.UD,
                            children: (0, s.jsx)(eh.$, {
                                onClick: w,
                                loading: _,
                                variant: "active",
                                fullWidth: S,
                                disabled: !G,
                                text: S
                                    ? b
                                        ? z.intl.string(z.t["7vb2cc"])
                                        : z.intl.string(z.t.gpqgah)
                                    : N
                                      ? z.intl.string(z.t.cEnaWx)
                                      : z.intl.string(z.t.XpeFYr),
                            }),
                        }),
                    ],
                }),
                d.features.has(es.GuildFeatures.HUB) &&
                    (0, s.jsxs)(s.Fragment, {
                        children: [
                            (0, s.jsx)("div", { className: l0.me }),
                            (0, s.jsx)(p.E, {
                                variant: "body-sm/normal",
                                color: "text-default",
                                children: z.intl.format(z.t["/o1IfA"], {
                                    onClick: () =>
                                        (0, h.mM)(async () => {
                                            let { default: e } = await Promise.all([
                                                n.e(342525),
                                                n.e(197804),
                                                n.e(807265),
                                                n.e(797641),
                                                n.e(169555),
                                            ]).then(n.bind(n, 500126));
                                            return (t) => (0, s.jsx)(e, { ...t });
                                        }),
                                }),
                            }),
                        ],
                    }),
            ],
        })
    );
}
var d9 = n(9994),
    d8 = n(461888),
    d7 = n(136696),
    ce = n(123213),
    ct = n(86376),
    cn = n(42780),
    ci = n(897288),
    cl = n(151101);
function cs(e) {
    let { invite: t, isMemberOfGuild: n, message: i, onTransitionToInviteChannel: l, onAcceptInstantInvite: a } = e,
        d = r.useRef(null),
        c = r.useId(),
        [m, h] = r.useState(!0),
        [g, p] = r.useState(!1),
        A = t.state === es.elq.ACCEPTING,
        I = (0, u.bG)([or.Ay], () => or.Ay.useReducedMotion),
        { analyticsLocations: E } = (0, x.Ay)(f.A.INVITE_EMBED);
    ((0, e2.A)({
        name: e1.ImpressionNames.INVITE_EMBED,
        type: e1.ImpressionTypes.VIEW,
        properties: {
            invite_code: t.code,
            invite_guild_id: t.guild?.id,
            invite_channel_id: t.channel?.id,
            invite_instance_id: (0, l2._U)(t.code, i.id),
            invite_channel_type: t.channel?.type,
            embed_type: "guild_invite_v2",
            location_stack: E,
        },
    }),
        r.useLayoutEffect(() => {
            p((d.current?.clientHeight ?? 0) > 292);
        }, [p]));
    let v = (0, d9.oO)(t),
        C = r.useCallback(() => {
            !g || (m && h(!1));
        }, [m, g]),
        _ = r.useCallback(() => {
            !g || m || h(!0);
        }, [m, g]),
        j = r.useMemo(
            () =>
                g && d.current?.clientHeight != null
                    ? {
                          height: m ? 292 : d.current.clientHeight + 36 + 48,
                          transition: I ? void 0 : "height 0.2s ease",
                      }
                    : {},
            [m, g, I],
        );
    if (null == v) return (0, s.jsx)(i$, {});
    let N = (0, s.jsxs)(s.Fragment, {
        children: [
            (0, s.jsxs)("div", {
                className: cl.uY,
                ref: d,
                children: [
                    (0, s.jsx)(cn.J$, { profile: v, className: cl.vK }),
                    (0, s.jsx)(cn.CG, { profile: v }),
                    (0, s.jsx)(ct.A, { profile: v, disableGuildNameClick: !g, guildNameId: c }),
                    (0, s.jsx)(d7.P, { profile: v, className: cl.rb }),
                    (0, s.jsx)(ci.A, {
                        guild: null != t.guild ? (0, dB.DY)(t.guild) : null,
                        roles: t.roles,
                        className: cl.Ei,
                    }),
                ],
            }),
            g && !m
                ? (0, s.jsx)("div", {
                      className: cl.Se,
                      children: (0, s.jsx)(sQ.Q, {
                          textVariant: "body-xs/medium",
                          variant: "secondary",
                          size: "sm",
                          onClick: _,
                          text: z.intl.string(z.t.xdCLeM),
                      }),
                  })
                : null,
            (0, s.jsxs)("div", {
                className: o()(cl.qr, { [cl.iK]: g }),
                children: [
                    g && m ? (0, s.jsx)("div", { className: cl.D7 }) : null,
                    (0, s.jsx)("div", {
                        className: o()(cl.z8, { [cl.it]: g && m }),
                        children: (0, s.jsx)("div", {
                            className: cl.UD,
                            children: (0, s.jsx)(cr, {
                                invite: t,
                                profile: v,
                                isMemberOfGuild: n,
                                message: i,
                                submitting: A,
                                onTransitionToInviteChannel: l,
                                onAcceptInstantInvite: a,
                            }),
                        }),
                    }),
                ],
            }),
        ],
    });
    return g
        ? (0, s.jsx)(tU.s, {
              className: o()(cl.Gg, { [cl.vk]: m }),
              onClick: C,
              style: j,
              "aria-label": z.intl.string(z.t.dcl9MQ),
              children: N,
          })
        : (0, s.jsx)("div", { className: cl.Gg, role: "group", "aria-labelledby": c, children: N });
}
function cr(e) {
    let {
            invite: t,
            profile: n,
            isMemberOfGuild: i,
            message: l,
            submitting: a,
            onTransitionToInviteChannel: o,
            onAcceptInstantInvite: d,
        } = e,
        { guildId: c, ctaType: u } = (0, d8.Ay)(n, d8.cn.INVITE, t.code),
        { analyticsLocations: m } = (0, x.Ay)(f.A.INVITE_EMBED),
        h = r.useCallback(() => {
            let e = i ? "transition" : "accept";
            (0, dk.he)(
                {
                    invite: t,
                    action: e,
                    inviter_id: l.author.id,
                    invite_message_id: l.id,
                    invite_instance_id: (0, l2._U)(t.code, l.id),
                },
                m,
            );
        }, [t, l, m, i]);
    return null == u
        ? null
        : (0, s.jsx)(ce.Y, {
              guildId: c,
              ctaType: u,
              submitting: a,
              onGoToGuild: o,
              onAcceptInvite: d,
              onStartApplication: d,
              onComplete: h,
          });
}
function ca(e) {
    let t,
        n,
        { author: i, banned: l } = e,
        a = r.useId();
    return (
        (0, u.bG)([k.default], () => k.default.getId()) === i.id
            ? ((n = z.intl.string(z.t.HfUzlI)), (t = z.intl.string(z.t.y7uT5j)))
            : l
              ? ((n = z.intl.string(z.t.OMfs8i)), (t = z.intl.string(z.t["57nBty"])))
              : ((n = z.intl.string(z.t.OMfs8i)), (t = z.intl.string(z.t["p/zTYn"]))),
        (0, s.jsxs)(iJ.A, {
            className: l0.TV,
            role: "group",
            "aria-labelledby": a,
            children: [
                (0, s.jsx)(p.E, {
                    variant: "body-sm/medium",
                    color: "text-muted",
                    className: l0.JO,
                    lineClamp: 1,
                    children: n,
                }),
                (0, s.jsx)(iJ.A.Body, {
                    children: (0, s.jsxs)("div", {
                        className: l0.iH,
                        children: [
                            (0, s.jsx)(iJ.A.Icon, { expired: !0 }),
                            (0, s.jsx)(iJ.A.Info, {
                                expired: !0,
                                title: z.intl.string(z.t["Jhx/ud"]),
                                titleId: a,
                                titleVariant: "heading-sm/medium",
                                children: t,
                            }),
                        ],
                    }),
                }),
            ],
        })
    );
}
var co = n(616356);
function cd(e) {
    let t,
        {
            invite: n,
            currentUserId: i,
            guild: l,
            message: a,
            onTransitionToInviteChannel: o,
            onAcceptInstantInvite: d,
        } = e,
        c = l?.id,
        m = (0, u.bG)([P.A], () => P.A.getGuildId()),
        h = (0, u.bG)(
            [co.A],
            () => (null != n && null != n.target_user ? co.A.getActiveStreamForUser(n.target_user.id, c) : null),
            [n, c],
        ),
        g = (0, u.bG)(
            [co.A],
            () => (null != n && null != n.target_user ? co.A.getStreamForUser(n.target_user.id, c) : null),
            [n, c],
        ),
        { analyticsLocations: p } = (0, x.Ay)(f.A.INVITE_EMBED);
    (0, e2.A)({
        name: e1.ImpressionNames.INVITE_EMBED,
        type: e1.ImpressionTypes.VIEW,
        properties: {
            invite_code: n.code,
            invite_guild_id: n.guild?.id,
            invite_channel_id: n.channel?.id,
            invite_instance_id: (0, l2._U)(n.code, a.id),
            invite_channel_type: n.channel?.type,
            embed_type: "streaming_invite",
            location_stack: p,
        },
    });
    let A = null != n && n.target_type === dH.y.STREAM && null != n.target_user && null != h,
        I =
            null != n &&
            null != g &&
            null != n.channel &&
            null != n.guild &&
            g.channelId === n.channel.id &&
            g.guildId === n.guild.id;
    ey()(null != n, "Invite cannot be null");
    let { target_type: E, target_user: v } = n;
    ey()(E === dH.y.STREAM && null != v, "invalid streaming invite");
    let C = i === v.id,
        _ = n.state === es.elq.ACCEPTING,
        j = r.useCallback(() => {
            let e = "noop";
            (A ? (o(), (e = "transition")) : (d(), (e = "accept")),
                (0, dk.he)(
                    {
                        invite: n,
                        action: e,
                        inviter_id: a.author.id,
                        invite_message_id: a.id,
                        invite_instance_id: (0, l2._U)(n.code, a.id),
                    },
                    p,
                ));
        }, [n, a, p, A, o, d]),
        N = null != l;
    if (null == l) {
        if (null == n.guild) return (0, s.jsx)(i$, {});
        l = (0, dB.DY)(n.guild);
    }
    let y = null != n.channel ? (0, dU.OY)(n.channel) : null,
        b = oU.Ay.getName(v),
        T = A || (!I && N),
        S = z.intl.string(z.t.I6JG46),
        R = "active";
    N && !I
        ? ((t = C ? z.intl.string(z.t.oBLoZJ) : z.intl.formatToPlainString(z.t["0QJmA+"], { name: b })),
          (S = z.intl.string(z.t.Wdi5E1)))
        : ((R = "active"),
          A && ((S = z.intl.string(z.t.Q1W99y)), (R = "secondary")),
          (t = C ? z.intl.string(z.t["4hyaHu"]) : z.intl.formatToPlainString(z.t.QmlLEq, { name: b })));
    let k =
        m === l.id && null != y
            ? (0, s.jsx)(iJ.A.Channel, { channel: y })
            : z.intl.formatToPlainString(z.t.u0vaDE, { guildName: l.name });
    return (0, s.jsxs)(iJ.A, {
        children: [
            (0, s.jsx)(iJ.A.Header, { text: z.intl.string(z.t["wS+5Wb"]) }),
            (0, s.jsxs)(iJ.A.Body, {
                children: [
                    (0, s.jsxs)("div", {
                        className: l0.iH,
                        children: [
                            (0, s.jsx)(iJ.A.Icon, { guild: l, onClick: N && I ? j : void 0 }),
                            (0, s.jsx)(iJ.A.Info, { title: t, onClick: N && I ? j : void 0, children: k }),
                        ],
                    }),
                    (0, s.jsx)(eh.$, { onClick: j, loading: _, disabled: T, variant: R, text: S }),
                ],
            }),
        ],
    });
}
var cc = n(952270),
    cu = n(652896),
    cm = n(834757),
    ch = n(812020),
    cg = n(607567),
    cp = n(323605);
function cA(e) {
    let { className: t, channel: n, guild: i, onClick: l } = e,
        r = (0, dF.gU)(n, i),
        a = (0, iS.Ay)(n);
    return (0, s.jsxs)(eL.D, {
        onClick: l,
        className: o()(cp.UP, t),
        children: [
            null != r &&
                (0, s.jsx)(r, { className: cp.p, color: "currentColor", size: "custom", width: 12, height: 12 }),
            (0, s.jsx)(p.E, {
                variant: "body-xs/medium",
                lineClamp: 1,
                color: "currentColor",
                children: (0, s.jsxs)(rY.A, { children: [i.name, " / ", a] }),
            }),
            (0, s.jsx)(iC.ChevronSmallRightIcon, {
                className: cp.t4,
                color: "currentColor",
                size: "custom",
                width: 12,
                height: 12,
            }),
        ],
    });
}
var cf = n(156150),
    cx = n(717421),
    cI = n(95362),
    cE = n(297413),
    cv = n(528944);
function cC(e) {
    let { user: t, guildId: n, channelId: i, nick: l } = e,
        a = r.useRef(null);
    return (0, s.jsx)(sm.A, {
        targetElementRef: a,
        user: t,
        guildId: n,
        channelId: i,
        position: "left",
        children: (e) => {
            let { onClick: i, ...r } = e;
            return (0, s.jsxs)(eL.D, {
                ...r,
                innerRef: a,
                className: cv.nM,
                onClick: i,
                children: [
                    (0, s.jsx)(tp.eu, {
                        src: t.getAvatarURL(n, (0, tA.FT)(tA._3.SIZE_24)),
                        className: cv.my,
                        "aria-label": t.username,
                        size: tA._3.SIZE_24,
                    }),
                    (0, s.jsx)(p.E, {
                        className: cv.Tc,
                        variant: "body-sm/medium",
                        color: "text-default",
                        children: (0, s.jsx)(cE.A, { user: t, nick: l, hideDiscriminator: !0 }),
                    }),
                ],
            });
        },
    });
}
var c_ = n(480887);
function cj(e) {
    let { guildId: t, channelId: n, users: i, onHoverOrFocus: l, ...a } = e,
        o = r.useCallback((e) => (0, s.jsx)(cN, { users: e, guildId: t, channelId: n, onHoverOrFocus: l }), [t, n, l]);
    return (0, s.jsx)(rH.Y, { renderPopout: () => o(i), ...a });
}
function cN(e) {
    let { users: t, guildId: n, channelId: i, onHoverOrFocus: l } = e,
        a = r.useRef(null),
        { isHoveringOrFocusing: o } = (0, tV.A)(a);
    return (
        r.useEffect(() => {
            l?.(o);
        }, [l, o]),
        (0, s.jsx)("div", {
            ref: a,
            className: c_.o,
            style: { "--custom-popover-width": "200px" },
            children: (0, s.jsx)(cI.Ip, {
                className: c_.G,
                children: t.map((e) =>
                    (0, s.jsx)(
                        cC,
                        { user: e, guildId: n ?? void 0, channelId: i, nick: aT.Ay.getNickname(n, i, e) },
                        e.id,
                    ),
                ),
            }),
        })
    );
}
var cy = n(768920);
let cb = { mass: 1, tension: 170, friction: 26 };
function cT(e) {
    let { className: t, guildId: n, channelId: i, members: l, ref: a, motion: d } = e,
        c = l.length > 4,
        u = c ? l.slice(0, 3) : l,
        m = c ? l.length - 4 + 1 : 0,
        h = Math.min(c ? u.length + 1 : u.length, 4),
        g = (d?.percentX ?? 0) * 6,
        p = (d?.percentY ?? 0) * 6,
        A = 1 + ((d?.proximity ?? 0) / 2) * 0.08,
        [f, x] = (0, cx.z)(() => ({ x: 0, y: 0, scale: 1, config: cb }));
    return (
        r.useEffect(() => {
            x({ x: g, y: p, scale: A });
        }, [g, p, A, x]),
        (0, s.jsxs)(cf.animated.div, {
            ref: a,
            className: o()(cy.gg, t),
            "data-count": h,
            "aria-hidden": !0,
            style: {
                transform: (0, cf.to)([f.x, f.y, f.scale], (e, t, n) => `translate3d(${e}px, ${t}px, 0) scale(${n})`),
            },
            children: [
                u.map((e, t) =>
                    (0, s.jsx)(
                        "div",
                        {
                            className: cy.my,
                            children: (0, s.jsx)(tw.m, {
                                text: aT.Ay.getName(n, i, e),
                                asContainer: !0,
                                tag: "div",
                                children: (0, s.jsx)(tp.eu, {
                                    src: (function (e, t, n) {
                                        let i = sh.Ay.getMember(t, e.id);
                                        if (null != i) {
                                            let e = (0, O.xT)(i);
                                            if (null != e) return e;
                                        }
                                        return e.getAvatarURL(t, n);
                                    })(e, n, 0 === t ? 80 : 60),
                                    size:
                                        1 === h
                                            ? tA._3.SIZE_80
                                            : 2 === h && 0 === t
                                              ? tA._3.DEPRECATED_SIZE_60
                                              : 2 === h && 1 === t
                                                ? tA._3.SIZE_40
                                                : h > 2 && 0 === t
                                                  ? tA._3.DEPRECATED_SIZE_60
                                                  : h > 2 && 1 === t
                                                    ? tA._3.SIZE_48
                                                    : h > 2
                                                      ? tA._3.SIZE_40
                                                      : tA._3.SIZE_48,
                                    "aria-hidden": !0,
                                }),
                            }),
                        },
                        e.id,
                    ),
                ),
                c && (0, s.jsx)(cS, { guildId: n, channelId: i, members: l, count: m }, "overflow"),
            ],
        })
    );
}
function cS(e) {
    let { guildId: t, channelId: n, members: i, count: l } = e,
        {
            triggerRef: a,
            shouldShow: d,
            onPopoutHoverOrFocus: c,
        } = (function () {
            let e = r.useRef(null),
                { isHoveringOrFocusing: t } = (0, tV.A)(e),
                [n, i] = r.useState(!1),
                l = t || n,
                [s, a] = r.useState(!1),
                o = r.useRef(null);
            return (
                r.useEffect(
                    () => (l || (o.current = setTimeout(() => a(!1), 300)), () => clearTimeout(o.current)),
                    [l],
                ),
                l && !s && a(!0),
                { triggerRef: e, shouldShow: l || s, onPopoutHoverOrFocus: i }
            );
        })();
    return (0, s.jsx)(cj, {
        targetElementRef: a,
        guildId: t,
        channelId: n,
        users: i,
        shouldShow: d,
        onHoverOrFocus: c,
        children: (e) =>
            (0, s.jsx)("div", {
                className: o()(cy.my, cy.k2),
                ref: a,
                ...e,
                children: (0, s.jsx)(p.E, {
                    variant: "body-sm/semibold",
                    color: "text-default",
                    children: l > 99 ? ">99" : `+${l}`,
                }),
            }),
    });
}
var cR = n(183751);
function ck(e) {
    let { invite: t, message: n, guild: i, onTransitionToInviteChannel: l, onAcceptInstantInvite: a } = e,
        d = r.useRef(null),
        c = i ?? null;
    null == c && null != t.guild && (c = dB.DY(t.guild));
    let m = null != t.channel ? (0, dU.OY)(t.channel) : null;
    (ey()(null != c, "Voice Invite Embed must be used in context of a guild."),
        ey()(null != m, "Voice Invite Embed must be able to resolve an invite channel."));
    let h = (0, u.bG)(
            [te.A, L.A],
            () => {
                let e = L.A.getChannel(m.id);
                return null == e || te.A.canBasicChannel(es.hVb.VIEW_CHANNEL, e);
            },
            [m.id],
        ),
        g = (0, u.bG)([cg.Ay], () => (h ? cg.Ay.getVoiceStatesForChannelAlt(m.id, c.id) : []), [m.id, c.id, h]),
        { label: A, sublabel: I } = (function (e) {
            let { currentUserId: t, author: n, voiceStates: i } = e,
                l = n.id === t,
                s = i.length > 0,
                r = i.some((e) => e.user?.id === n.id),
                a = i.length - !!r;
            if (!s)
                return {
                    label: l ? z.intl.string(z.t.DVDvCD) : z.intl.string(z.t.TY77rq),
                    sublabel: z.intl.string(z.t.wM2WTM),
                };
            let o = r ? z.t["2RWMFV"] : z.t.IWXzHV,
                d = r ? z.t.Da7tZx : z.t["3VbQvv"];
            return { label: l ? z.intl.format(o, { othersCount: a }) : z.intl.format(d, { othersCount: a }) };
        })({ currentUserId: (0, u.bG)([k.default], () => k.default.getId()), author: n.author, voiceStates: g }),
        E = (0, u.bG)([n6.A], () => null != n6.A.getGuild(c.id), [c.id]),
        v = (0, u.bG)([ea.Ay], () => ea.Ay.getVoiceChannelId() === m.id, [m.id]),
        C = (0, u.bG)([sh.Ay], () => d5([sh.Ay], t), [t]),
        _ = t.state === es.elq.ACCEPTING,
        { analyticsLocations: j } = (0, x.Ay)(f.A.INVITE_EMBED),
        N = (0, l2._U)(t.code, n.id),
        y = (function (e) {
            let { invite: t, message: n, voiceStates: i, guildId: l, channelId: s } = e;
            return (0, u.bG)(
                [co.A, ch.A],
                () => {
                    if ((0, dD.G4)(t) && null != t.target_user) {
                        let e = co.A.getStreamForUser(t.target_user.id, l);
                        if (null != e && e.channelId === s) return e;
                    }
                    let e = n.author.id;
                    if (i.some((t) => t.voiceState.userId === e && t.voiceState.selfStream)) {
                        let t = co.A.getStreamForUser(e, l);
                        if (null != t && t.channelId === s) return t;
                    }
                    let r = i
                        .filter((t) => t.voiceState.selfStream && t.voiceState.userId !== e)
                        .map((e) => e.voiceState.userId);
                    if (0 === r.length) return null;
                    for (let e of [...r].sort((e, t) => {
                        let n = ch.A.getUserAffinity(e)?.vcProbability ?? 0;
                        return (ch.A.getUserAffinity(t)?.vcProbability ?? 0) - n;
                    })) {
                        let t = co.A.getStreamForUser(e, l);
                        if (null != t && t.channelId === s) return t;
                    }
                    return null;
                },
                [t, n, i, l, s],
            );
        })({ invite: t, message: n, voiceStates: g, guildId: c.id, channelId: m.id }),
        b = (0, cm.AO)(y),
        T = null != y,
        S = r.useCallback(() => {
            let e = E ? "transition" : "accept";
            (E ? l() : a(),
                (0, dk.he)(
                    {
                        invite: t,
                        action: e,
                        inviter_id: n.author.id,
                        invite_message_id: n.id,
                        invite_instance_id: N,
                        application_id: b?.id ?? void 0,
                        stream_key: null != y ? (0, cu._z)(y) : void 0,
                        number_of_users_in_channel: g.length,
                    },
                    j,
                ));
        }, [t, n, j, N, E, b, y, g.length, l, a]),
        R = r.useCallback(() => {
            (E ? (0, sM.iN)(m.id) : a({ autoJoin: !1 }),
                eH.default.track(es.HAw.VOICE_INVITE_EMBED_BREADCRUMB_CLICKED, {
                    invite_code: t.code,
                    invite_guild_id: c.id,
                    invite_channel_id: m.id,
                    invite_instance_id: N,
                    is_member: E,
                    application_id: b?.id ?? null,
                    stream_key: null != y ? (0, cu._z)(y) : null,
                    number_of_users_in_channel: g.length,
                    location_stack: j,
                }));
        }, [m.id, c.id, t.code, N, E, b, y, g.length, j, a]);
    (0, e2.A)({
        name: e1.ImpressionNames.VOICE_INVITE_EMBED,
        type: e1.ImpressionTypes.VIEW,
        properties: {
            invite_code: t.code,
            invite_guild_id: c.id,
            invite_channel_id: m.id,
            invite_instance_id: N,
            has_active_stream: T,
            location_stack: j,
        },
    });
    let M = (0, u.bG)([or.Ay], () => or.Ay.useReducedMotion),
        P = r.useRef(null),
        [D, O] = r.useState({ percentX: 0, percentY: 0, proximity: 0 }),
        G = (0, u.bG)(
            [ch.A],
            () => {
                let e = g.map((e) => e.user),
                    t = e.find((e) => e.id === n.author.id),
                    i = e
                        .filter((e) => e.id !== n.author.id)
                        .sort((e, t) => {
                            let n = ch.A.getUserAffinity(e.id)?.vcProbability ?? 0;
                            return (ch.A.getUserAffinity(t.id)?.vcProbability ?? 0) - n;
                        });
                return null != t ? [t, ...i] : i;
            },
            [g, n.author.id],
        ),
        U = r.useMemo(() => tm().throttle(O, 20), [O]);
    r.useEffect(() => () => U.cancel(), [U]);
    let w = r.useCallback(
            (e) => {
                if (M) return;
                let t = P.current?.getBoundingClientRect();
                if (null == t) return;
                let n = ((e.clientX - t.left) / t.width) * 2 - 1,
                    i = ((e.clientY - t.top) / t.height) * 2 - 1,
                    l = 0,
                    s = d.current?.getBoundingClientRect();
                if (null != s) {
                    let n = s.left + s.width / 2,
                        i = s.top + s.height / 2,
                        r = e.clientX - n,
                        a = e.clientY - i;
                    l = 2 * Math.exp(-Math.sqrt(r * r + a * a) / (0.2 * Math.sqrt(t.width ** 2 + t.height ** 2)));
                }
                U({ percentX: n, percentY: i, proximity: l });
            },
            [M, U],
        ),
        B = r.useCallback(() => {
            (U.cancel(), O({ percentX: 0, percentY: 0, proximity: 0 }));
        }, [U]);
    return (0, s.jsxs)("div", {
        className: cR.kL,
        children: [
            (0, s.jsxs)("div", {
                ref: P,
                className: cR.hw,
                onMouseMove: w,
                onMouseLeave: B,
                children: [
                    (0, s.jsx)("div", { className: cR.ys }),
                    (0, s.jsx)("div", { className: cR.r$, style: { "--custom-number-of-dots": 20 } }),
                    (0, s.jsxs)("div", {
                        className: cR.rf,
                        children: [
                            (0, s.jsxs)("div", {
                                className: o()(cR.Qs, { [cR.tE]: 0 === G.length }),
                                children: [
                                    (0, s.jsx)(cA, { channel: m, guild: c, onClick: R }),
                                    (0, s.jsxs)("div", {
                                        className: cR.WD,
                                        children: [
                                            (0, s.jsx)(p.E, {
                                                variant: "body-md/medium",
                                                children: (0, s.jsx)(rY.A, { lineClamp: 3, delay: 150, children: A }),
                                            }),
                                            null != I
                                                ? (0, s.jsx)(p.E, {
                                                      variant: "body-sm/normal",
                                                      className: cR.$B,
                                                      children: (0, s.jsx)(rY.A, { delay: 150, children: I }),
                                                  })
                                                : null,
                                        ],
                                    }),
                                ],
                            }),
                            G.length > 0
                                ? (0, s.jsx)("div", {
                                      className: cR.RE,
                                      children: (0, s.jsx)(cT, {
                                          ref: d,
                                          guildId: c.id,
                                          channelId: m.id,
                                          members: G,
                                          motion: D,
                                      }),
                                  })
                                : null,
                        ],
                    }),
                    (0, s.jsx)("div", {
                        className: cR.xk,
                        children: (0, s.jsx)(eh.$, {
                            onClick: S,
                            loading: _,
                            variant: v ? "secondary" : "active",
                            fullWidth: !0,
                            disabled: !C,
                            text: v ? z.intl.string(z.t["3xjX0U"]) : z.intl.string(z.t.gpqgah),
                        }),
                    }),
                ],
            }),
            (0, s.jsxs)("div", {
                className: cR.qr,
                children: [
                    (0, s.jsx)(cc.EyeSlashIcon, { size: "custom", color: "currentColor", className: cR.Dq }),
                    (0, s.jsx)(p.E, {
                        variant: "body-sm/medium",
                        color: "currentColor",
                        lineClamp: 1,
                        children: z.intl.string(z.t.fkg9mQ),
                    }),
                ],
            }),
        ],
    });
}
function cL(e) {
    let { code: t, message: n, getAcceptInviteContext: i } = e,
        {
            invite: l,
            inviteError: a,
            transientResolveFailure: o,
        } = (0, u.cf)(
            [dw.A],
            () => ({
                invite: dw.A.getInvite(t),
                inviteError: dw.A.getInviteError(t),
                transientResolveFailure: dw.A.isTransientResolveFailure(t),
            }),
            [t],
        ),
        [d, c] = r.useState(() => ({ code: t, pending: (0, dO.Gz)(t) })),
        m = d.pending;
    d.code !== t && ((m = (0, dO.Gz)(t)), c({ code: t, pending: m }));
    let h = r.useEffectEvent(() => ({ inviteInstanceId: (0, l2._U)(t, n.id) })),
        g = r.useRef(null);
    r.useEffect(
        () => () => {
            (g.current?.(), (g.current = null));
        },
        [t],
    );
    let p = null == l;
    r.useEffect(() => {
        if (!p || null != g.current) return;
        function e(e) {
            c((n) => (n.code !== t || n.pending === e ? n : { code: t, pending: e }));
        }
        let n = (0, dO.WL)(
            t,
            h(),
            (t) => {
                t && g.current === n && (e(!1), (g.current = null), n());
            },
            e,
        );
        g.current = n;
    }, [t, p]);
    let A = l ?? { state: es.elq.RESOLVING, code: "" },
        { analyticsLocations: f } = (0, x.Ay)(),
        I = (0, u.bG)([n6.A], () => (l?.guild != null ? n6.A.getGuild(l.guild.id) : null), [l]),
        E = (0, u.bG)(
            [L.A, te.A],
            () => {
                let e = l?.channel?.id;
                if (null == e) return !1;
                let t = L.A.getChannel(e);
                return null != t && te.A.canBasicChannel(es.hVb.VIEW_CHANNEL, t);
            },
            [l],
        ),
        v = (0, u.bG)([k.default], () => k.default.getId()),
        C = (0, u.bG)([dM.Ay], () => dM.Ay.getGuildScheduledEvent(A.guild_scheduled_event?.id), [A]);
    function _() {
        null != A.channel && dk.Ay.transitionToInvite(A, { forceTransition: !0 });
    }
    function j() {
        let { autoJoin: e } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        function n() {
            dk.Ay.acceptInviteAndTransitionToInviteChannel({
                inviteKey: t,
                context: i("Invite Button Embed", t),
                autoJoin: e,
            });
        }
        let s = null == I && l?.guild != null ? dB.DY(l.guild) : I;
        (0, dG.g0)({
            guildId: l?.guild?.id ?? null,
            guild: s,
            isMember: null != I,
            analyticsLocations: f,
            onGateConfirm: n,
        }) === dG.Wx.PROCEED && n();
    }
    let N = (0, s.jsx)(d4, {
        onTransitionToInviteChannel: _,
        onAcceptInstantInvite: j,
        currentUserId: v,
        guild: I,
        invite: A,
        message: n,
    });
    switch (A.state) {
        case es.elq.RESOLVING:
            N = (0, s.jsx)(i$, {});
            break;
        case es.elq.EXPIRED:
        case es.elq.BANNED:
            N = (0, s.jsx)(ca, { banned: A.state === es.elq.BANNED, author: n.author });
            break;
        case es.elq.ERROR:
            if (o) return null;
            N = (0, s.jsx)(dq, { author: n.author, inviteError: a });
            break;
        default:
            switch ((0, dD.On)(A)) {
                case dD.Xd.GROUP_DM:
                    N = (0, s.jsx)(d1, {
                        onTransitionToInviteChannel: _,
                        onAcceptInstantInvite: j,
                        currentUserId: v,
                        invite: A,
                        message: n,
                    });
                    break;
                case dD.Xd.FRIEND:
                    N = (0, s.jsx)(dQ, { invite: A, message: n, getAcceptInviteContext: i });
                    break;
                default:
                    if ((0, dD.G4)(A)) {
                        if (null != A.channel && (0, dU.OY)(A.channel).isGuildVoice() && null != A.guild && E) {
                            N = (0, s.jsx)(ck, {
                                onTransitionToInviteChannel: _,
                                onAcceptInstantInvite: j,
                                guild: I,
                                invite: A,
                                message: n,
                            });
                            break;
                        }
                        N = (0, s.jsx)(cd, {
                            onTransitionToInviteChannel: _,
                            onAcceptInstantInvite: j,
                            currentUserId: v,
                            message: n,
                            guild: I,
                            invite: A,
                        });
                        break;
                    }
                    if ((0, dD.ly)(A)) {
                        N = (0, s.jsx)(dP.Ay, {
                            guildScheduledEvent: C,
                            guild: A.guild,
                            channel: A.channel,
                            isMember: null != I,
                            onAcceptInstantInvite: j,
                            onTransitionToInviteChannel: _,
                        });
                        break;
                    }
                    if ((0, dD.oK)(A)) {
                        N = (0, s.jsx)(dW, { invite: A, getAcceptInviteContext: i, message: n });
                        break;
                    }
                    if (null != A.channel && (0, dU.OY)(A.channel).isGuildVoice() && null != A.guild && E) {
                        N = (0, s.jsx)(ck, {
                            onTransitionToInviteChannel: _,
                            onAcceptInstantInvite: j,
                            guild: I,
                            invite: A,
                            message: n,
                        });
                        break;
                    }
                    (0, dL.v)(A) &&
                        (N = (0, s.jsx)(cs, {
                            onTransitionToInviteChannel: _,
                            onAcceptInstantInvite: j,
                            isMemberOfGuild: null != I,
                            invite: A,
                            message: n,
                        }));
            }
    }
    return null != l || m ? (0, s.jsx)(oB.A, { section: es.JJy.INVITE_LINK, children: N }) : null;
}
var cM = n(450568),
    cP = n(860227),
    cD = n(656941),
    cO = n(503002),
    cG = n(123791),
    cU = n(627363);
function cw(e) {
    let { applicationId: t, guildId: n } = e,
        { data: i } = (0, cU.YY)(t);
    return null == i ? null : (0, s.jsx)(cB, { app: i, guildId: n });
}
function cB(e) {
    let { app: t, guildId: i } = e;
    (0, cG.C)(t.id);
    let l = r.useCallback(() => {
        (0, h.mM)(async () => {
            let { default: e } = await Promise.all([
                n.e(538855),
                n.e(406322),
                n.e(309702),
                n.e(168031),
                n.e(99534),
                n.e(320428),
            ]).then(n.bind(n, 719847));
            return (n) => (0, s.jsx)(e, { appId: t.id, guildId: i, ...n });
        });
    }, [t, i]);
    return (0, s.jsx)(eh.$, {
        size: "sm",
        onClick: l,
        icon: cO.ShopSparkleIcon,
        text: z.intl.format(z.t.XDRjs5, { appName: t.name }),
    });
}
var cH = n(349878),
    cF = n(96782),
    cV = n(367790),
    cK = n(861986),
    cz = n(87221),
    cW = n(313433);
function cY(e) {
    let { count: t } = e;
    return (0, s.jsxs)("div", {
        className: cW.kL,
        children: [
            Array.from({ length: t }, (e, t) =>
                (0, s.jsxs)(
                    "div",
                    {
                        className: cW.Yf,
                        children: [
                            (0, s.jsx)(cz.ImageWarningIcon, { size: "lg", color: nq.A.colors.TEXT_MUTED }),
                            (0, s.jsx)(p.E, {
                                variant: "body-sm/medium",
                                color: "text-muted",
                                children: z.intl.string(z.t.B2xSxL),
                            }),
                        ],
                    },
                    t,
                ),
            ),
            (0, s.jsxs)("div", {
                className: cW.Fj,
                children: [
                    (0, s.jsx)(ip.CircleInformationIcon, { size: "sm", color: nq.A.colors.TEXT_MUTED }),
                    (0, s.jsx)(p.E, {
                        variant: "body-sm/normal",
                        color: "text-muted",
                        children: z.intl.string(z.t["VGf+K3"]),
                    }),
                ],
            }),
        ],
    });
}
var cZ = n(269849),
    cX = n(343552),
    cq = n(371803),
    cJ = n(581619),
    c$ = n(803931);
function cQ(e) {
    return (0, rF.$o)({ ...e, showPlaybackSpeedControl: !0 });
}
let c0 = [es.Auw.GIFV],
    c1 = 15 * np.A.Millis.MINUTE,
    c2 = new Set(["discord-developers", "discord-testers", "discord-townhall", "discordgameslab"]),
    c3 = (e) => () => {
        let t = (0, cq.A)(e);
        return null == t
            ? null
            : (0, s.jsx)(ox.A, {
                  width: t.width,
                  height: t.height,
                  src: t.src,
                  url: t.url,
                  format: t.format,
                  className: c$.jj,
              });
    };
function c5(e) {
    let { url: t, image: n, video: i, thumbnail: l, providerName: a, children: o } = e,
        d = r.useMemo(() => (0, cX.bu)(t, n, i, l, a), [t, n, i, l, a]);
    return (0, s.jsx)(lD.G.Provider, { value: d, children: o });
}
class c6 extends r.Component {
    static defaultProps = { renderEmbeds: !0, compact: !1, hideInviteEmbedBanner: !1, hideActivityInvite: !1 };
    state = { showSuppressModal: !1, showRemoveAttachmentModal: !1, attachmentToDelete: null };
    getAcceptInviteContext = (e, t) => {
        let { channel: n, message: i } = this.props;
        return {
            location: e,
            location_guild_id: n.getGuildId(),
            location_channel_id: n.id,
            location_channel_type: n.type,
            location_message_id: i.id,
            ...(null != t ? { invite_instance_id: (0, l2._U)(t, i.id) } : {}),
        };
    };
    shouldRenderInvite(e) {
        let { channel: t } = this.props;
        return !(t.isDM() && !t.isSystemDM() && !t.isGroupDM() && c2.has(e));
    }
    shouldComponentUpdate(e, t) {
        var n, i;
        let { channel: l, message: s, poll: r } = this.props,
            { channel: a, message: o, poll: d } = e;
        return (
            !(0, m.A)(this.state, t) ||
            !(0, m.A)(this.props, e, ["message", "channel"]) ||
            l.type !== a.type ||
            d !== r ||
            o.codedLinks !== s.codedLinks ||
            o.flags !== s.flags ||
            o.giftCodes !== s.giftCodes ||
            o.attachments !== s.attachments ||
            o.embeds !== s.embeds ||
            o.components !== s.components ||
            o.activity !== s.activity ||
            ((n = o.reactions) !== (i = s.reactions) &&
                (n.length !== i.length ||
                    !!n.some((e, t) => {
                        let { emoji: n, count: l, burst_count: s } = e,
                            { emoji: r, count: a, burst_count: o } = i[t];
                        return s !== o || l !== a || n.id !== r.id || n.name !== r.name;
                    })))
        );
    }
    renderCtaButtons() {
        let { message: e, channel: t, ctaButtonType: n } = this.props,
            i = null;
        switch (n) {
            case aX.xC.MARK_AS_FALSE_POSITIVE:
                i = (0, s.jsx)(iv, { messageId: e.id, channelId: t.id });
                break;
            case aX.xC.AGE_VERIFICATION_RETRY:
                i = (0, s.jsxs)(s.Fragment, {
                    children: [
                        (0, s.jsx)(ef, { channelId: t.id, messageId: e.id }),
                        (0, em.cc)(t.id, e.id) ? (0, s.jsx)(ej, { channelId: t.id }) : null,
                    ],
                });
                break;
            case aX.xC.CONNECT_TO_TEEN:
                i = (0, s.jsx)(ev, { channelId: t.id });
                break;
            default:
                return null;
        }
        return (0, s.jsx)("div", { className: c$.od, children: i });
    }
    renderCodedLinks(e) {
        if (0 === e.codedLinks.length) return null;
        let { channel: t } = this.props;
        return e.codedLinks.map((n) => {
            let { type: i, code: l, url: r } = n;
            if ((0, tS.Yf)(i)) {
                let n = (0, tS.kK)(i, l, r);
                if (null == n) return null;
                let { applicationId: a } = n;
                return (0, s.jsx)(
                    e0.O,
                    {
                        applicationId: a,
                        channel: t,
                        variant: "app_embed",
                        children: (t) => {
                            switch (n.type) {
                                case tR.I.APP_DIRECTORY_PROFILE:
                                    return (0, s.jsx)(lF, { code: a, message: e });
                                case tR.I.ACTIVITY_BOOKMARK:
                                    let { params: i } = n;
                                    return (0, s.jsx)(eu, { application: t, message: e, params: i });
                                case tR.I.APP_DIRECTORY_STOREFRONT:
                                    return (0, s.jsx)(eJ, { application: t, message: e });
                                case tR.I.APP_DIRECTORY_STOREFRONT_SKU:
                                    let { skuId: l } = n;
                                    return (0, s.jsx)(e$, { application: t, message: e, skuId: l });
                                case tR.I.APP_OAUTH2_LINK:
                                    return (0, s.jsx)(e3, { application: t, message: e });
                                default:
                                    return null;
                            }
                        },
                    },
                    l,
                );
            }
            switch (i) {
                case tR.I.INVITE:
                    if (!this.shouldRenderInvite(l)) return null;
                    return (0, s.jsx)(
                        cL,
                        { code: l, message: e, getAcceptInviteContext: this.getAcceptInviteContext },
                        l,
                    );
                case tR.I.TEMPLATE:
                    return (0, s.jsx)(l1, { code: l }, l);
                case tR.I.EVENT:
                    return (0, s.jsx)(lZ.A, { code: l }, l);
                case tR.I.CHANNEL_LINK:
                    return (0, s.jsx)(a6, { code: l, message: e }, l);
                case tR.I.GUILD_PRODUCT:
                    return (0, s.jsx)(lY, { code: l }, l);
                case tR.I.SERVER_SHOP:
                    return (0, s.jsx)(iu, { guildId: l }, l);
                case tR.I.SOCIAL_LAYER_STOREFRONT: {
                    let n = (0, ro.rg)(l);
                    if (null == n) return null;
                    let i = n.scopeId;
                    if (n.skuIds.length > 1)
                        return (0, s.jsx)(
                            rO,
                            {
                                guildOrApplication: { type: "guild", guildId: i },
                                skuIds: n.skuIds,
                                destinationGuildId: t.getGuildId() ?? null,
                                channelId: t.id,
                                messageId: e.id,
                            },
                            l,
                        );
                    let [r] = n.skuIds;
                    return (0, s.jsx)(
                        rG.A,
                        {
                            guildId: i,
                            skuId: r,
                            channel: t,
                            customNavigateToSocialLayerStorefront: () => {
                                (0, ra.navigateToSocialLayerStorefrontWithGuildPreview)({ guildId: i });
                            },
                        },
                        l,
                    );
                }
                case tR.I.SOCIAL_LAYER_STOREFRONT_APP: {
                    let n = (0, ro.rg)(l);
                    if (null == n) return null;
                    let i = n.scopeId;
                    if (n.skuIds.length > 1)
                        return (0, s.jsx)(
                            rO,
                            {
                                guildOrApplication: { type: "application", applicationId: i },
                                skuIds: n.skuIds,
                                destinationGuildId: t.getGuildId() ?? null,
                                channelId: t.id,
                                messageId: e.id,
                            },
                            l,
                        );
                    let [r] = n.skuIds;
                    return (0, s.jsx)(rG.I, { applicationId: i, skuId: r, channel: t }, l);
                }
                case tR.I.QUESTS_EMBED:
                    return (0, s.jsx)(sb.A, { questId: l }, l);
                case tR.I.GAME_PROFILE:
                    return (0, s.jsx)(lu, { gameId: l, sourceUserId: e.author.id }, l);
                case tR.I.GAME_SERVER_SHARE:
                    return (0, s.jsx)(lP, { code: l }, l);
                case tR.I.USER_PROFILE:
                    return (0, s.jsx)(aV, { userId: l, guildId: t.guild_id, channelId: t.id, messageId: e.id }, l);
                case tR.I.COLLECTIBLES_SHOP: {
                    if (!t.isPrivate()) return null;
                    let e = (function (e) {
                        let t = e.lastIndexOf("-"),
                            n = t >= 0 ? e.slice(t + 1) : "";
                        if ("" === n) return null;
                        let i = t > 0 ? e.slice(0, t) : "";
                        return { skuId: n, tab: tL.has(i) ? i : void 0 };
                    })(l);
                    if (null == e) return null;
                    return (0, s.jsx)(nD, { skuId: e.skuId, tab: e.tab, channel: t }, l);
                }
                case tR.I.EXPERIMENT:
                case tR.I.USER_WISHLIST:
                    return null;
                case tR.I.GAME_ORGANIZATION_INVITE:
                    return (0, s.jsx)(ln, { code: l }, l);
                case tR.I.CONJURE_PROJECT:
                    return (0, s.jsx)(
                        nW,
                        { applicationId: l, guildId: t.guild_id ?? null, channelId: t.id, ticket: (0, nO.iW)(r) },
                        l,
                    );
                default:
                    throw Error(`Unknown coded link type: ${i}`);
            }
        });
    }
    renderGiftCodes(e) {
        let { giftCodes: t, author: n, channel_id: i, type: l, content: r, giftInfo: a } = e,
            o = D.default.getCurrentUser();
        return null != o && t.length > 0
            ? t.map((e) =>
                  (0, s.jsx)(
                      "div",
                      {
                          className: c$.zv,
                          children: (0, s.jsx)(dR, {
                              code: e,
                              author: n,
                              channelId: i,
                              currentUser: o,
                              type: l,
                              content: r,
                              giftInfo: a,
                          }),
                      },
                      e,
                  ),
              )
            : null;
    }
    renderReactions(e) {
        let {
            disableReactionCreates: t,
            disableReactionReads: n,
            disableReactionUpdates: i,
            isLurking: l,
            isPendingMember: r,
            channel: a,
        } = this.props;
        return n
            ? null
            : (0, s.jsx)(cV.A, {
                  message: e,
                  channel: a,
                  disableReactionCreates: t,
                  disableReactionUpdates: i,
                  isLurking: l,
                  isPendingMember: r,
                  useChatFontScaling: !0,
              });
    }
    renderAttachments(e) {
        var t;
        let n,
            i,
            {
                channel: l,
                gifAutoPlay: r,
                canDeleteAttachments: a,
                inlineAttachmentMedia: o,
                onMediaItemContextMenu: d,
                enabledContentHarmTypeFlags: u,
                shouldHideMediaOptions: m,
            } = this.props,
            { attachments: h, flags: g } = e;
        if (0 === h.length || e.isPoll() || (0, aK._c)(e)) return null;
        let p = h.filter((e) => null == e.flags || !(0, c.Lt)(e.flags, es.sbO.IS_THUMBNAIL));
        if (0 === p.length) return null;
        let {
                srcToOnClickOverride: A,
                srcToHandlePreloadImage: f,
                srcToSeekOverride: x,
                srcToOpenAtTime: I,
            } = ((t = { enabledContentHarmTypeFlags: u, shouldHideMediaOptions: m }),
            (n = p
                .map((t) => ({
                    ...(0, l7.Rr)(t, e),
                    original: t.url,
                    srcIsAnimated: (0, c.Lt)(t.flags ?? 0, es.sbO.IS_ANIMATED),
                }))
                .filter((e) => "INVALID" !== e.type)),
            (i = (0, cZ.o)(n, t, "Media Mosaic")),
            { ...(n.length > 1 ? i : (0, cZ.o)([], t, "Media Mosaic")), srcToOpenAtTime: i.srcToSeekOverride }),
            E = (0, c.Lt)(g, es.pr7.IS_VOICE_MESSAGE);
        function v(e, t) {
            let n = (0, c.Lt)(e.originalItem.flags ?? 0, es.sbO.IS_SPOILER) || (0, rU.BV)(l);
            return (0, aq.iW)(e.originalItem, t, n);
        }
        let C = p.map((t) => {
            let n = (0, l7.aG)(t),
                i = {
                    message: e,
                    item: (0, cF.rC)(t, o),
                    autoPlayGif: r,
                    canRemoveItem: a && (p.length > 1 || "" !== e.content),
                    onRemoveItem: this.handleRemoveAttachment,
                    canEditItem: a,
                    onEditItem: this.handleEditAttachment,
                    getObscureReason: v,
                    onContextMenu:
                        null != d
                            ? (e) => {
                                  (e.stopPropagation(), e.preventDefault(), d(e, n));
                              }
                            : void 0,
                    renderAudioComponent: E ? cM.SX : cM.Nj,
                    renderImageComponent: cM.Cr,
                    renderVideoComponent: cM.I1,
                    renderPlaintextFilePreview: cM.R6,
                    renderGenericFileComponent: cM.UB,
                    onPlay: function (n, i, s) {
                        eH.default.track(es.HAw.MEDIA_ATTACHMENT_PLAYBACK_STARTED, {
                            guild_id: l.guild_id,
                            channel_id: l.id,
                            channel_type: l.type,
                            type: t.content_type,
                            flags: t.flags,
                            size: t.size,
                            attachment_id: t.id,
                            message_id: e.id,
                            duration: s,
                        });
                    },
                    gifFavoriteButton: c3(n),
                    allowFullScreen: this.props.allowFullScreen ?? !this.props.disableComponentInteractivity,
                },
                s = (0, aW.E)({ proxyURL: t.proxy_url, url: t.url });
            return (
                (i.onOpenInMediaViewer = I[s]),
                s in A && ((i.onClick = A[s]), (i.handlePreloadImage = f[s]), (i.onSeekRequest = x[s])),
                i
            );
        });
        return (0, s.jsx)(cH.A, { items: C });
    }
    renderEmbed = (e, t, n, i) => {
        let {
                gifAutoPlay: l,
                inlineEmbedMedia: r,
                canSuppressEmbeds: a,
                hasSpoilerEmbeds: o,
                enabledContentHarmTypeFlags: d,
                shouldAgeVerify: c,
            } = this.props,
            u = (0, aq.sC)(e, i, o, d);
        if (e.type === es.Auw.GIFT) return null;
        let m = c0.includes(e.type) ? e.url : (e.image?.url ?? e.video?.url);
        return (0, s.jsx)(
            c5,
            {
                url: m,
                image: e.image,
                video: e.video,
                thumbnail: e.thumbnail,
                providerName: e.provider?.name,
                children: (0, s.jsx)(tc.Ay, {
                    embed: e,
                    obscureReason: u ?? void 0,
                    autoPlayGif: l,
                    hideMedia: !r,
                    allowFullScreen: this.props.allowFullScreen ?? !this.props.disableComponentInteractivity,
                    onSuppressEmbed: a ? this.handleEmbedSuppressed : void 0,
                    onMediaContextMenu:
                        null != this.props.onMediaItemContextMenu ? this.handleEmbedMediaContextMenu : void 0,
                    renderTitle: this.renderEmbedTitle,
                    renderDescription: this.renderEmbedDescription,
                    message: i,
                    embedIndex: t,
                    shouldAgeVerify: c ?? !1,
                    ...n,
                }),
            },
            e.id,
        );
    };
    handleEmbedMediaContextMenu = (e) => {
        (e.stopPropagation(), e.preventDefault(), this.props.onMediaItemContextMenu?.(e));
    };
    renderEmbedTitle = (e, t) =>
        e.type !== es.Auw.RICH
            ? t
            : (null != e.url && "" !== e.url ? l8.A.parseEmbedTitleWithoutLinks : l8.A.parseEmbedTitle)(t, !0, {
                  channelId: this.props.channel.id,
              });
    renderEmbedDescription = (e, t, n) =>
        e.type === es.Auw.RICH
            ? l8.A.parseRichEmbedText(t, !0, {
                  channelId: this.props.channel.id,
                  allowLinks: !0,
                  allowEmojiLinks: !0,
                  allowList: this.props.showListsAndHeaders,
                  allowHeading: !n && this.props.showListsAndHeaders,
                  previewLinkTarget: this.props.showMaskedLinks,
              })
            : t;
    handleEmbedSuppressed = (e) => {
        let { channel: t, message: n } = this.props;
        e.shiftKey ? A.A.suppressEmbeds(t.id, n.id) : this.setState({ showSuppressModal: !0 });
    };
    handleRemoveAttachment = (e) => {
        let t = e.originalItem;
        this.setState({ showRemoveAttachmentModal: !0, attachmentToDelete: t });
    };
    handleEditAttachment = (e) => {
        let t = e.originalItem;
        (0, h.mM)(async () => {
            let { ModifyMosaicAttachmentModal: i } = await Promise.all([n.e(547827), n.e(570698)]).then(
                n.bind(n, 427281),
            );
            return (n) =>
                (0, s.jsx)(i, {
                    ...n,
                    item: e,
                    onSubmit: (e) => {
                        let { description: n, spoiler: i } = e,
                            { channel: l, message: s } = this.props,
                            r = s.attachments.map((e) => ({ id: e.id })),
                            a = r.find((e) => e.id === t.id);
                        null != a &&
                            ((a.description = n), (a.is_spoiler = i), A.A.patchMessageAttachments(l.id, s.id, r));
                    },
                });
        });
    };
    renderEmbeds(e) {
        let { renderEmbeds: t, hasBailedAst: n } = this.props;
        return 0 === e.embeds.length || !t || n
            ? null
            : e.embeds.map((t, n) => {
                  let i;
                  if (
                      cJ.zx.has(t.type) ||
                      (0, aY.p6)(t) ||
                      ((0, c.Lt)(t.flags ?? 0, es.iSj.IS_CONTENT_INVENTORY_ENTRY) &&
                          !(
                              0 ===
                                  (i = (e.components ?? []).filter((e) => e.type === l5.I5.CONTENT_INVENTORY_ENTRY))
                                      .length ||
                              i.some((e) => {
                                  let { contentInventoryEntry: t } = e;
                                  return !l6.has(t.content_type);
                              })
                          )) ||
                      (0, aY.V)(t) ||
                      (0, aY.G8)(t) ||
                      (0, aY.Xk)(t) ||
                      (function (e) {
                          let { type: t, url: n } = e;
                          if (t === es.Auw.RICH || null == n) return !1;
                          try {
                              return null != (0, nO.tY)(new URL(n));
                          } catch {
                              return !1;
                          }
                      })(t) ||
                      (0, aY.nL)(t)
                  )
                      return null;
                  if (t.type === es.Auw.COMPONENTS && null != t.components && t.components.length > 0) {
                      var l = this;
                      let {
                              gifAutoPlay: n,
                              enabledContentHarmTypeFlags: i,
                              shouldHideMediaOptions: r,
                              onMediaItemContextMenu: a,
                              canSuppressEmbeds: o,
                              hasSpoilerEmbeds: d,
                          } = this.props,
                          c = (0, aq.sC)(t, e, d, i),
                          u = function () {
                              let d = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                              return (0, s.jsx)(
                                  on,
                                  {
                                      components: t.components ?? [],
                                      message: e,
                                      gifAutoPlay: n,
                                      getGifFavButton: c3,
                                      getOnMediaItemContextMenu:
                                          null == a
                                              ? void 0
                                              : (e) => (t) => {
                                                    (t.stopPropagation(), t.preventDefault(), a?.(t, e));
                                                },
                                      shouldHideMediaOptions: r,
                                      enabledContentHarmTypeFlags: i,
                                      onSuppressEmbed: o ? l.handleEmbedSuppressed : void 0,
                                      hiddenSpoiler: d,
                                  },
                                  t.id,
                              );
                          };
                      return null != c
                          ? (0, s.jsx)(
                                sJ.Ay,
                                {
                                    type: sJ.Ay.Types.EMBED,
                                    reason: c,
                                    isSingleMosaicItem: !0,
                                    containerStyles: { width: "fit-content" },
                                    children: (e) => u(e),
                                },
                                t.id,
                            )
                          : u();
                  }
                  let r = { renderImageComponent: rF.LL, renderVideoComponent: cQ, renderLinkComponent: rF.bU };
                  if (
                      t.type === es.Auw.ARTICLE &&
                      null != t.url &&
                      /^https?:\/\/(?:canary|ptb|www)?\.discord(?:app)?\.com\/store\/skus\/(?:[0-9]+)/.test(t.url) &&
                      null != t.provider &&
                      "Discord" === t.provider.name
                  ) {
                      let i = aZ.A.safeParseWithQuery(t.url);
                      if (null != i && null != i.pathname) {
                          let l = i.pathname.split("/")[3];
                          if (null != l)
                              return (0, s.jsx)(
                                  dE,
                                  { skuId: l, renderFallback: () => this.renderEmbed(t, n, r, e) },
                                  t.id,
                              );
                      }
                  }
                  return this.renderEmbed(t, n, r, e);
              });
    }
    renderComponentAccessories(e) {
        if (0 === e.components.length) return null;
        let {
            gifAutoPlay: t,
            enabledContentHarmTypeFlags: n,
            shouldHideMediaOptions: i,
            disableComponentInteractivity: l,
            onMediaItemContextMenu: r,
        } = this.props;
        return (0, s.jsx)(a7.N, {
            gifAutoPlay: t,
            getGifFavButton: c3,
            getOnMediaItemContextMenu:
                null == r
                    ? void 0
                    : (e) => (t) => {
                          (t.stopPropagation(), t.preventDefault(), r?.(t, e));
                      },
            shouldHideMediaOptions: i,
            enabledContentHarmTypeFlags: n,
            children: (0, s.jsx)(l4.Ay, { message: e, shouldDisableInteractiveComponents: l }),
        });
    }
    renderActivityInvite(e) {
        if (null == e.activity) return null;
        let { channel: t, hideInviteEmbedBanner: n, hideActivityInvite: i } = this.props;
        return i ? null : (0, s.jsx)(cD.A, { channel: t, message: e, hideParty: !1, hideInviteEmbedBanner: n });
    }
    renderPublishBump(e) {
        return this.props.channel.type !== es.rbe.GUILD_ANNOUNCEMENT || this.props.isMessageSnapshot
            ? null
            : (0, s.jsx)(td, { channelId: e.channel_id, messageId: e.id });
    }
    renderEphemeralAccessories(e) {
        return (0, aJ.ec)(e)
            ? (0, s.jsx)(of.A, {
                  message: e,
                  onDeleteMessage: () => {
                      A.A.dismissAutomatedMessage(e);
                  },
              })
            : null;
    }
    renderStickersAccessories(e) {
        let t = (0, sj.o6)(e),
            { channel: n, isInteracting: i } = this.props;
        return 0 === t.length
            ? null
            : t.map((e) => (0, s.jsx)(aa, { channel: n, isInteracting: i, renderableSticker: e }, e.id));
    }
    renderThreadAccessories(e) {
        if (e.hasFlag(es.pr7.HAS_THREAD) && !1 !== this.props.renderThreadAccessory)
            return (0, s.jsx)(aj, { message: e, compact: this.props.compact });
    }
    renderThreadRoleMentionWarning(e) {
        if (
            e.hasFlag(es.pr7.FAILED_TO_MENTION_SOME_ROLES_IN_THREAD) &&
            this.props.isCurrentUser &&
            !(Date.now() - ik.default.extractTimestamp(e.id) >= c1)
        )
            return (0, s.jsx)("div", { className: c$.xM, children: z.intl.string(z.t.ma8Rs0) });
    }
    renderSuppressConfirmModal() {
        let { channel: e, message: t } = this.props;
        return (0, s.jsxs)(g.M, {
            dismissable: !0,
            header: z.intl.string(z.t.VL1KOk),
            confirmText: z.intl.string(z.t.YEHppG),
            cancelText: z.intl.string(z.t["ETE/oC"]),
            onCancel: () => this.setState({ showSuppressModal: !1 }),
            onConfirm: () => {
                (A.A.suppressEmbeds(e.id, t.id), this.setState({ showSuppressModal: !1 }));
            },
            children: [
                (0, s.jsx)(p.E, {
                    variant: "body-md/normal",
                    color: "text-default",
                    className: c$.IX,
                    children: z.intl.string(z.t["vXZ+Fo"]),
                }),
                (0, s.jsx)(p.E, {
                    variant: "body-md/normal",
                    color: "text-muted",
                    children: z.intl.string(z.t["5j2by3"]),
                }),
            ],
        });
    }
    renderRemoveAttachmentConfirmModal() {
        let { channel: e, message: t } = this.props,
            { attachmentToDelete: n } = this.state;
        return null == n
            ? void this.setState({ showRemoveAttachmentModal: !1 })
            : (0, s.jsx)(g.M, {
                  dismissable: !0,
                  header: z.intl.string(z.t.CbTIEo),
                  confirmText: z.intl.string(z.t.kFwAsa),
                  cancelText: z.intl.string(z.t["ETE/oC"]),
                  onCancel: () => this.setState({ showRemoveAttachmentModal: !1, attachmentToDelete: null }),
                  onConfirm: () => {
                      let i = t.attachments.filter((e) => e.id !== n.id);
                      (A.A.patchMessageAttachments(e.id, t.id, i),
                          this.setState({ showRemoveAttachmentModal: !1, attachmentToDelete: null }));
                  },
                  children: (0, s.jsx)(p.E, {
                      variant: "body-md/normal",
                      color: "text-default",
                      className: c$.IX,
                      children: z.intl.string(z.t.faHmO3),
                  }),
              });
    }
    renderInteractionPremiumUpsell(e) {
        let t = e.applicationId;
        return e.type !== d.l.INTERACTION_PREMIUM_UPSELL || null == t
            ? null
            : (0, s.jsx)(cw, { applicationId: t, guildId: this.props.channel.guild_id });
    }
    renderEmbeddedApplicationInstanceEmbed(e) {
        let { application: t, activityInstance: n } = e;
        return null == t || null == n
            ? null
            : (0, s.jsx)(e0.c, {
                  contentClassification: t.content_classification,
                  channel: this.props.channel,
                  variant: "app_embed",
                  children: (0, s.jsx)(oA, {
                      application: t,
                      channelId: this.props.channel.id,
                      guildId: this.props.channel.guild_id,
                      message: e,
                  }),
              });
    }
    renderMediaPostEmbeds(e) {
        return e.embeds.flatMap((t) =>
            t.type !== es.Auw.POST_PREVIEW || null == t.url
                ? []
                : (0, s.jsx)(s_, { embedUrl: t.url, message: e, channel: this.props.channel }, t.id),
        );
    }
    renderSafetyPolicyNotice(e) {
        return 1 === e.embeds.length && e.embeds[0].type === es.Auw.SAFETY_POLICY_NOTICE
            ? (0, s.jsx)(s9, { message: e })
            : null;
    }
    renderSafetySystemNotification(e) {
        return 1 === e.embeds.length && e.embeds[0].type === es.Auw.SAFETY_SYSTEM_NOTIFICATION
            ? (0, s.jsx)(rr, { embed: e.embeds[0] })
            : null;
    }
    renderMediaObscureNotice(e) {
        return (0 !== e.attachments.length || 0 !== e.embeds.length || 0 !== e.components.length) && (0, ih.KM)(e)
            ? (0, s.jsx)(ix, { message: e })
            : null;
    }
    renderPoll(e, t) {
        if (null != t) return (0, s.jsx)(sy.A, { message: e, poll: t, className: c$.PM });
    }
    renderShareClientTheme(e) {
        return null != e.sharedClientTheme ? (0, s.jsx)(tb, { message: e }) : null;
    }
    renderReportedMessage(e) {
        if (e.messageSnapshots.length > 0 && (0, sT.Mn)(e, this.props.channel))
            return (0, s.jsx)(sq, { message: e, renderAccessories: this.props.renderAccessories });
    }
    renderForwardedMessage(e) {
        if (e.messageSnapshots.length > 0 && !(0, sT.Mn)(e, this.props.channel))
            return (0, s.jsx)(iV, {
                message: e,
                renderAccessories: this.props.renderAccessories,
                disableComponentInteractivity: this.props.disableComponentInteractivity,
                allowFullScreen: this.props.allowFullScreen,
                onMediaItemContextMenu: this.props.onMediaItemContextMenu,
            });
    }
    renderEditedTag(e, t) {
        return (0, s.jsx)(cK.A, { message: e, compact: t, location: cK.O.AFTER_ACCESSORIES });
    }
    renderRestrictedHiddenMedia(e) {
        let t,
            n,
            i =
                (n =
                    null !=
                    (t = (function (e) {
                        if (!(0, iL.A)(e)) return;
                        let t = e.messageSnapshots[0];
                        if (null != t) return new iP(e, t, 0);
                    })(e))
                        ? t.messageSnapshot.message
                        : e).attachments.length +
                n.embeds.length +
                (0, sj.o6)(n).length;
        return 0 === i
            ? null
            : (0, s.jsx)("div", {
                  id: (0, cP.XL)(e),
                  className: o()(this.props.className, c$.kL),
                  children: (0, s.jsx)(cY, { count: i }),
              });
    }
    render() {
        let { className: e, message: t, poll: n, compact: i } = this.props,
            { showSuppressModal: l, showRemoveAttachmentModal: r } = this.state;
        if (!0 === this.props.restrictedPreview) {
            let n = this.renderForwardedMessage(t);
            return null != n
                ? (0, s.jsx)("div", { id: (0, cP.XL)(t), className: o()(e, c$.kL), children: n })
                : this.renderRestrictedHiddenMedia(t);
        }
        let a = this.renderEditedTag(t, i),
            d = this.renderCodedLinks(t),
            c = this.renderGiftCodes(t),
            u = this.renderAttachments(t),
            m = this.renderCtaButtons(),
            h = this.renderEmbeds(t),
            g = this.renderActivityInvite(t),
            p = this.renderReactions(t),
            A = this.renderPublishBump(t),
            f = this.renderEphemeralAccessories(t),
            x = this.renderStickersAccessories(t),
            I = this.renderThreadAccessories(t),
            E = this.renderComponentAccessories(t),
            v = this.renderThreadRoleMentionWarning(t),
            C = this.renderEmbeddedApplicationInstanceEmbed(t),
            _ = this.renderInteractionPremiumUpsell(t),
            j = this.renderMediaPostEmbeds(t),
            N = this.renderSafetyPolicyNotice(t),
            y = this.renderSafetySystemNotification(t),
            b = this.renderMediaObscureNotice(t),
            T = 0 === t.attachments.length && 0 === t.embeds.length,
            S = this.renderPoll(t, n),
            R = this.renderForwardedMessage(t),
            k = this.renderReportedMessage(t),
            L = this.renderShareClientTheme(t);
        return null == d &&
            null == u &&
            null == h &&
            null == g &&
            null == p &&
            null == c &&
            null == A &&
            null == f &&
            null == x &&
            null == I &&
            null == E &&
            null == C &&
            null == v &&
            null == j &&
            null == N &&
            null != _ &&
            null == S &&
            null == R &&
            null == k &&
            null == L
            ? null
            : (0, s.jsxs)("div", {
                  id: (0, cP.XL)(t),
                  className: o()(e, c$.kL),
                  children: [
                      k,
                      R,
                      v,
                      S,
                      L,
                      d,
                      c,
                      j,
                      u,
                      m,
                      h,
                      !T && b,
                      g,
                      x,
                      E,
                      T && b,
                      C,
                      _,
                      a,
                      p,
                      A,
                      f,
                      l && this.renderSuppressConfirmModal(),
                      r && this.renderRemoveAttachmentConfirmModal(),
                      I,
                      N,
                      y,
                  ],
              });
    }
}
function c4(e) {
    let t,
        {
            channel: n,
            message: i,
            renderSuppressEmbeds: l,
            isMessageSnapshot: r,
            hideInviteEmbedBanner: a,
            hideActivityInvite: o,
        } = e,
        d = (0, u.bG)([k.default], () => k.default.getId()),
        m = iT.X6.useSetting(),
        h = iT.hD.useSetting(),
        g = iT.rs.useSetting() && !(0, am.A)(e.message),
        p = iT.jW.useSetting() && !1 !== e.renderReactions,
        A = iT.kt.useSetting(),
        f = (0, u.bG)([az.A], () => null == n.guild_id || az.A.canChatInGuild(n.guild_id), [n]),
        x = (0, u.bG)([l9.A], () => null != n.guild_id && l9.A.isLurking(n.guild_id), [n]),
        I = (0, u.bG)([sh.Ay, D.default], () => {
            let e = D.default.getCurrentUser();
            return (null != n.guild_id && null != e ? sh.Ay.getMember(n.guild_id, e.id)?.isPending : null) ?? !1;
        }),
        { canAddNewReactions: E, canManageMessages: v } = (0, u.cf)(
            [te.A],
            () => ({
                canAddNewReactions: f && te.A.can(es.xBc.ADD_REACTIONS, n),
                canManageMessages: te.A.can(es.xBc.MANAGE_MESSAGES, n),
            }),
            [f, n],
        ),
        C = (0, lV.ix)(n.guild_id),
        [, _] = (0, lK.c)(n.guild_id),
        j = (0, ao.Id)(n),
        N =
            (d === i.author.id || v) &&
            "1" !== i.author.id &&
            !1 !== l &&
            !(0, c.Lt)(i.flags, es.pr7.EPHEMERAL) &&
            j &&
            ((t = 0),
            "" !== i.content && t++,
            null != i.activity && t++,
            (i.stickers.length > 0 || i.stickerItems.length > 0) && t++,
            i.components.length > 0 && t++,
            i.messageSnapshots.length > 0 && t++,
            null != i.poll && t++,
            t >= 1),
        y = d === i.author.id && j && !r && !(0, a$.x)(i),
        b = i.author.id === d,
        T = i.isFirstMessageInForumPost(n),
        S = (0, a0.A)({
            channel: n,
            canChat: f,
            renderReactions: p,
            canAddNewReactions: E,
            isLurking: x,
            communicationDisabled: _,
            isActiveChannelOrUnarchivableThread: j,
            isAutomodQuarantined: C,
        }),
        R = (0, ij.S)((i.editedTimestamp ?? i.timestamp).valueOf()),
        L = (0, se.A)(n?.id),
        M = (0, sN.A)(i),
        P = (0, ig.P)(i),
        O = (0, aQ.z)(n),
        G = (0, aX._f)(i.id, i.channel_id),
        U = (0, im._R)(),
        w = (0, iN.U)();
    return (0, s.jsx)(c6, {
        canSuppressEmbeds: N,
        canDeleteAttachments: y,
        ...S,
        disableReactionReads: !!T || S.disableReactionReads,
        ...e,
        hasSpoilerEmbeds: e.hasSpoilerEmbeds && O,
        hasBailedAst: e.hasBailedAst,
        isLurking: x && f,
        isPendingMember: I && f,
        isCurrentUser: b,
        inlineAttachmentMedia: m,
        inlineEmbedMedia: h,
        renderEmbeds: g,
        gifAutoPlay: A,
        canRenderReferralEmbed: n.isDM(),
        poll: M,
        showListsAndHeaders: R,
        showMaskedLinks: R,
        shouldHideMediaOptions: L,
        enabledContentHarmTypeFlags: P,
        ctaButtonType: G,
        shouldAgeVerify: U,
        hideInviteEmbedBanner: a,
        hideActivityInvite: o,
        restrictedPreview: w,
    });
}
function c9(e) {
    let {
            message: t,
            channel: n,
            disableReactionReads: i = !1,
            renderThreadAccessory: l = !1,
            disableReactionCreates: r = !0,
            disableReactionUpdates: a = !0,
            disableComponentInteractivity: o = !0,
            ...d
        } = e,
        c = iT.X6.useSetting(),
        u = iT.hD.useSetting(),
        m = iT.rs.useSetting(),
        h = iT.kt.useSetting(),
        g = (0, iN.U)(),
        p = (0, ij.S)((t.editedTimestamp ?? t.timestamp).valueOf()),
        A = (0, se.A)(n?.id),
        f = (0, ig.P)(t),
        x = (0, aX._f)(t.id, t.channel_id),
        I = (0, sN.A)(t);
    return (0, s.jsx)(c6, {
        ...d,
        message: t,
        channel: n,
        disableReactionReads: i,
        disableReactionCreates: r,
        disableReactionUpdates: a,
        disableComponentInteractivity: o,
        canSuppressEmbeds: !1,
        canDeleteAttachments: !1,
        renderThreadAccessory: l,
        inlineAttachmentMedia: c,
        inlineEmbedMedia: u,
        renderEmbeds: m,
        gifAutoPlay: h,
        poll: I,
        showListsAndHeaders: p,
        showMaskedLinks: p,
        shouldHideMediaOptions: A,
        enabledContentHarmTypeFlags: f,
        ctaButtonType: x,
        restrictedPreview: g,
    });
}
