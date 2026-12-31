(n.d(t, { iV: () => c7, OC: () => ut, Ay: () => ue }), n(938796));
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
    O = n(287809),
    D = n(486020),
    G = n(48726),
    U = n(725606),
    w = n(572211),
    B = n(350835),
    H = n(500060),
    F = n(432017),
    V = n(687966),
    z = n(104171),
    K = n(146587),
    W = n(852575);
function Y(e) {
    let { activityUsers: t, guildId: n, activityText: i } = e;
    return (0, s.jsxs)("div", {
        className: W.i,
        children: [
            (0, s.jsx)(z.Ay, { guildId: n, users: t, max: 6, size: z.DN.SIZE_16 }),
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
        p = D.Ay.getApplicationIconURL({ id: t.id, icon: t.icon, bot: m }),
        { staticBannerSrc: A, videoBannerSrc: E, bannerAspectRatio: v } = (0, q.f)(t),
        C = (0, u.bG)([k.default], () => l ?? k.default.getId(), [l]),
        { analyticsLocations: _ } = (0, x.Ay)(f.A.APP_MESSAGE_EMBED),
        { currentChannelId: j, instanceId: b, isCurrentlyInInstance: S, canLaunchInChannel: R } = (0, U.w)(t.id),
        M = (0, y.Vr)({ context: { type: "contextless" }, applicationId: t.id, botUserId: m?.id }),
        P = null != h && g && M,
        O = R && g,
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
                              label: K.intl.string(K.t.RscU7I),
                              trackingArea: Z.kY.PLAY,
                              onClick() {
                                  n(null);
                              },
                          })
                        : (O &&
                              e.push({
                                  label:
                                      null == b
                                          ? K.intl.string(K.t.RscU7I)
                                          : S
                                            ? K.intl.string(K.t.DPfdsq)
                                            : K.intl.string(K.t.sqe0hj),
                                  trackingArea: Z.kY.PLAY,
                                  onClick() {
                                      n(j);
                                  },
                                  disabled: S,
                              }),
                          !O &&
                              P &&
                              e.push({
                                  label: K.intl.string(K.t.JeK1Wg),
                                  trackingArea: Z.kY.PLAY,
                                  onClick() {
                                      n(null);
                                  },
                              }))
                    : null != H && e.push(H),
                e
            );
        }, [g, H, G, t, O, P, b, S, j, i, a, C, _]),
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
            return 0 === l ? null : K.intl.format(K.t["6IW6Wi"], { guildCount: e.format(l) });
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
            [O.default, M.A],
            () => {
                let e = [];
                for (let [t, n] of a.entries()) {
                    if (t >= 5) break;
                    let i = O.default.getUser(n.author_id),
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
                    activityText: K.intl.formatToPlainString(K.t["IJa+46"], { count: o.length }),
                });
            if (a.some((e) => (0, b.CZ)(e) === v.m.GLOBAL))
                return (0, s.jsxs)(s.Fragment, {
                    children: [
                        (0, s.jsx)(_.FireIcon, { size: "xxs", color: "currentColor" }),
                        K.intl.string(K.t.TsWCdW),
                    ],
                });
            let e = i > 0 ? K.intl.format(K.t.z8EAJW, { count: i }) : K.intl.string(K.t.RjceQU);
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
              label: K.intl.string(K.t.RscU7I),
              trackingArea: Z.kY.PLAY,
              onClick() {
                  _(h);
              },
          })
        : (E &&
              j.push({
                  label:
                      null == p ? K.intl.string(K.t.RscU7I) : v ? K.intl.string(K.t.DPfdsq) : K.intl.string(K.t.sqe0hj),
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
                  label: K.intl.string(K.t.JeK1Wg),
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
        iconSrc: D.Ay.getApplicationIconURL({ id: t.id, icon: t.icon, bot: t.bot }),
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
        text: K.intl.string((0, em.FQ)(t, n) ? K.t.DVywUB : K.t["/nicWo"]),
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
    return (0, s.jsx)(eh.$, { variant: "primary", text: K.intl.string(K.t.n8a49k), onClick: n });
}
var eC = n(277861),
    e_ = n(324792);
function ej(e) {
    let { channelId: t } = e,
        n = (0, eA.n2)(),
        i = r.useCallback(() => {
            ((0, eC.Vq)(), (0, ep.UT)(ep.Im.MANUAL_REVIEW, t));
        }, [t]);
    return (0, s.jsx)(eh.$, { variant: "secondary", text: K.intl.string(e_.default.Z61nkt), onClick: i, disabled: !n });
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
    eO = n(163437),
    eD = n(185438),
    eG = n(97352),
    eU = n(791878),
    ew = n(67480),
    eB = n(328968),
    eH = n(129230),
    eF = n(957565),
    eV = n(943775),
    ez = n(997997),
    eK = n(658575),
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
        a = (0, eK.G)(l),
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
                    ? K.intl.formatToPlainString(K.t["jA648+"], { subCount: g, itemCount: p })
                    : g > 0
                      ? K.intl.formatToPlainString(K.t.GSfibA, { count: g })
                      : p > 0
                        ? K.intl.formatToPlainString(K.t.j7Go5A, { count: p })
                        : K.intl.string(K.t.rMA98g),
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
        title: K.intl.formatToPlainString(K.t.XDRjs5, { appName: t.name }),
        description: A,
        link: `${location.protocol}//${location.host}${es.BVt.GLOBAL_DISCOVERY_APPS_PROFILE_SECTION(t.id, eY.GlobalDiscoveryAppsSections.STORE)}`,
        onLinkCopy: function () {
            (0, ez.K)(l, ez.C.STORE_EMBED);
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
                text: K.intl.string(K.t.kRvlKJ),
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
        p = (0, eK.G)(t.id),
        { openModal: A, subscriptionPurchaseButtonState: f } = (0, eD.A)({ skuId: i, initialSubscribeForGuild: m });
    if (!p || null == o) return null;
    let x = o.type === es.Puh.SUBSCRIPTION,
        I = !!x && (0, eO.bg)(o.flags);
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
                          K.intl.string(K.t.wnifjC),
                      ],
                  })
                : (0, s.jsxs)(s.Fragment, {
                      children: [
                          (0, s.jsx)(eb.ServerIcon, { size: "custom", width: 12, height: 12 }),
                          " ",
                          K.intl.string(K.t.NRC3ar),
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
                (0, ez.K)(t.id, ez.C.SKU_EMBED, i);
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
                        text: K.intl.string(K.t.DXYfjO),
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
                            : (0, s.jsx)(eh.$, { variant: "primary", text: K.intl.string(K.t.uuzaAK), onClick: v })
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
                            "aria-label": K.intl.string(K.t.WqhZss),
                            icon: () => (0, s.jsx)(eR.LinkIcon, { size: "xs" }),
                            size: "sm",
                            onClick: () => {
                                (0, eF.C)(l, () => {
                                    ((0, ek.P0)({ text: K.intl.string(K.t["L/PwZf"]), variant: "success" }), o());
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
    e1 = n(404598),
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
        (this.waitFor(k.default, L.A, te.A, O.default), (ti = new Set(e8.w.get(tn))));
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
            s = O.default.getCurrentUser(),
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
                              children: K.intl.string(K.t.hasZoU),
                          }),
                          (0, s.jsx)(p.E, {
                              color: "text-brand",
                              className: to.mk,
                              variant: "body-sm/normal",
                              children: (0, s.jsx)(eL.D, { onClick: l, children: K.intl.string(K.t.MFGE51) }),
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
                      children: (0, s.jsx)(eL.D, { onClick: o, children: K.intl.string(K.t.efSkDm) }),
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
    tj = n(667978),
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
                      text: K.intl.string(K.t.SKNnqq),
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
                              children: [K.intl.string(tj.default.KSBBpC), " ", (0, s.jsx)(tg.NitroWheelIcon, {})],
                          }),
                          (0, s.jsx)(p.E, {
                              variant: "body-sm/medium",
                              color: "text-subtle",
                              className: tN.Tb,
                              children:
                                  ((t = `${K.intl.format(tj.default.fQPSEf, { username: "__USERNAME__" })}`),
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
    tO = n(612324),
    tD = n(575593),
    tG = n(318254),
    tU = n(890856),
    tw = n(866665),
    tB = n(825484),
    tH = n(289873),
    tF = n(444927),
    tV = n(713517),
    tz = n(427209),
    tK = n(44120),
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
var ns = n(363511),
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
                : (0, tK.A)({
                      skuId: d,
                      analyticsLocations: i,
                      onClose: (e) => {
                          e && (0, t$.gB)();
                      },
                  });
        }, [t, d, l, i]);
    if (null == o) return null;
    let u = l
        ? K.intl.format(K.t.JC15qj, {
              orbPrice: o.amount,
              orbIconHook: () => (0, s.jsx)(tG.OrbsIcon, { className: nT.fN, size: "sm", color: "currentColor" }),
          })
        : K.intl.formatToPlainString(K.t["cNSL/j"], { price: (0, tJ.$g)(o.amount, o.currency) });
    return (0, s.jsx)(eh.$, { variant: "primary", onClick: c, text: u, fullWidth: !0 });
}
function nL(e) {
    let { product: t, skuId: n, tab: i, channel: l } = e,
        { analyticsLocations: a } = (0, x.Ay)(),
        d = (0, u.bG)([O.default], () => O.default.getCurrentUser()),
        c = (0, t3.s)("collectibles_shop_product_details_embed");
    (0, tY.A)(c ? es.FYj : void 0);
    let m = r.useRef(null),
        { isHoveringOrFocusing: h } = (0, tV.A)(m),
        g = r.useRef(null),
        p = (0, t7.U)(t),
        A = (0, tO.A)(g, p);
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
        T = (0, u.bG)([O.default], () => {
            if (!l.isDM() || null == l.recipients) return;
            let e = O.default.getCurrentUser()?.id,
                t = l.recipients.find((t) => t !== e) ?? l.recipients[0];
            return null != t ? (O.default.getUser(t) ?? void 0) : void 0;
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
        D = r.useMemo(() => ({ productOverride: t, flattenProductVariants: !0 }), [t]),
        G = null != d && tq.Ay.canUseShopDiscounts(d),
        U = b && !N && !y && !(0, t2.G0)(_),
        w = (0, s.jsx)(eh.$, { variant: "secondary", onClick: M, text: K.intl.string(K.t.KLBTgF), fullWidth: !0 }),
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
                value: D,
                children: [
                    (0, s.jsx)(ny.vf.Provider, {
                        value: (0, ny.$c)(t.skuId) ? g : null,
                        children: (0, s.jsxs)(tU.s, {
                            ref: A,
                            onClick: M,
                            "aria-label": (0, nt.s7)(_),
                            className: nT.xX,
                            children: [
                                t.type === tD.R.BUNDLE &&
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
                                                    text: K.intl.string(K.t.RDE0Sc),
                                                    ariaHidden: !0,
                                                    children: (0, s.jsx)(eL.D, {
                                                        "aria-label": K.intl.string(K.t.Ej3B3Y),
                                                        onClick: L,
                                                        className: o()(nT.VD, { [nT.Hk]: !h }),
                                                        children: (0, s.jsx)(tz.A, {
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
function nO(e) {
    return (0, s.jsx)(nl, { children: (0, s.jsx)(nP, { ...e }) });
}
var nD = n(729160);
(n(323874), n(14289), n(35956));
var nG = n(194261),
    nU = n(631030),
    nw = n(758347),
    nB = n(499466),
    nH = n(77369),
    nF = n(32999),
    nV = n(400880),
    nz = n(436030),
    nK = n(215380),
    nW = n(471066);
function nY(e) {
    return (0, nB.TW)("ConjureProjectLinkEmbed") ? (0, s.jsx)(nZ, { ...e }) : null;
}
function nZ(e) {
    let { applicationId: t, guildId: n, channelId: i, ticket: l = null } = e,
        r = (0, nH.A)(t, l);
    switch (r.type) {
        case "loading":
        case "unavailable":
            return null;
        case "no_access":
        case "expired":
            return (0, s.jsx)("div", {
                className: nW.N,
                children: (0, s.jsxs)("div", {
                    className: nW.l,
                    children: [
                        (0, s.jsx)(nG.LockIcon, { size: "sm", color: "currentColor", "aria-hidden": !0 }),
                        (0, s.jsx)(p.E, {
                            variant: "body-sm/medium",
                            color: "text-muted",
                            children: K.intl.string("expired" === r.type ? nK.default.wahvH2 : nK.default.mQma36),
                        }),
                    ],
                }),
            });
        case "info_only":
            return (0, s.jsx)(nJ, {
                application: r.application,
                project: null,
                guildId: n,
                linkRemix: { project: null, ticket: l },
                notice: (0, s.jsx)(p.E, {
                    variant: "body-xs/normal",
                    color: "text-muted",
                    children: K.intl.string(nK.default["2DSRxV"]),
                }),
            });
        case "ready":
            return (0, s.jsx)(nX, {
                application: r.application,
                project: r.project,
                canRemix: r.canRemix,
                applicationId: t,
                guildId: n,
                channelId: i,
                ticket: l,
            });
    }
}
function nX(e) {
    let { application: t, project: n, canRemix: i, applicationId: l, guildId: r, channelId: a, ticket: o } = e,
        d = (0, nF.Ay)(n, t, { guildId: r, channelId: a ?? null });
    function c() {
        (0, nz.default)(null, l, o, a);
    }
    return (0, s.jsx)(nJ, {
        application: t,
        project: n,
        guildId: r,
        linkRemix: { project: i ? n : null, ticket: o },
        onPreview: d ?? c,
        previewActionLabel: K.intl.formatToPlainString(null != d ? nK.default.E5Nuz6 : nK.default.tFVzHp, {
            app: t.name,
        }),
        openAppButton:
            null != d
                ? (0, s.jsx)(nV.A, { project: n, application: t, guildId: r, channelId: a })
                : (0, s.jsx)(eh.$, {
                      variant: "primary",
                      size: "sm",
                      text: K.intl.string(nK.default["2yUJOe"]),
                      onClick: (e) => {
                          (e.stopPropagation(), c());
                      },
                  }),
    });
}
function nq() {}
function nJ(e) {
    let {
            application: t,
            project: n,
            guildId: i,
            linkRemix: l,
            notice: r,
            onPreview: a,
            previewActionLabel: o,
            openAppButton: d,
        } = e,
        { owner: c, originalOwner: u = null, isSettled: m } = (0, nU.A)(n, !0);
    return (0, s.jsx)(nw.s, {
        application: t,
        project: n,
        creator: c,
        originalCreator: u,
        isCreatorLoading: !m,
        remixProject: null,
        notice: r,
        guildId: i,
        linkRemix: l,
        onPreview: a,
        previewActionLabel: o,
        openAppButton: d,
        onClose: nq,
    });
}
var n$ = n(646514),
    nQ = n(696986),
    n0 = n(149468),
    n1 = n(682163),
    n2 = n(250627),
    n3 = n(871109),
    n5 = n(599941),
    n6 = n(362280),
    n4 = n(202501),
    n9 = n(71393),
    n8 = n(620632),
    n7 = n(254160),
    ie = n(371794);
let it = new Map(),
    ii = new Set(),
    il = 0,
    is = 0,
    ir = new AbortController(),
    ia = new Set();
function io() {
    return is;
}
function id(e) {
    return (
        ia.add(e),
        () => {
            ia.delete(e);
        }
    );
}
(e7.h.subscribe("LOGOUT", () => {
    (il++, ir.abort(), (ir = new AbortController()), it.clear(), ii.clear());
}),
    e7.h.subscribe("CONNECTION_OPEN", () => {
        (is++, ia.forEach((e) => e()));
    }));
var ic = n(43136),
    iu = n(575926),
    im = n(775429);
function ih(e) {
    let { guildId: t } = e,
        n = (0, u.bG)([n9.A], () => n9.A.getGuild(t)),
        i = null != n,
        l = (0, n5.Tq)(t),
        a = r.useSyncExternalStore(id, io),
        d = (0, n2.fZ)(t, { publishedOnly: !0 }),
        c = (0, u.bG)(
            [n3.A],
            () => (n3.A.hasLoadedGuildProductsForGuild(t) ? n3.A.getGuildProductsRevision(t) : null),
            [t],
        ),
        [m, h] = r.useState(null);
    r.useEffect(() => {
        if (!i) return;
        let e = !1;
        return (
            !(async function () {
                let n = await (function (e) {
                    let t = it.get(e);
                    if (null != t && ("loaded" !== t.status || t.connection === is)) return t.promise;
                    if (!ii.has(e)) {
                        if (ii.size >= 50) return Promise.resolve(null);
                        ii.add(e);
                    }
                    let n = { promise: Promise.resolve(null), status: "pending", connection: is };
                    return (
                        (n.promise = (async function (e, t) {
                            let n = il,
                                { signal: i } = ir;
                            for (;;) {
                                let l = is;
                                try {
                                    let s = await (0, n7.fZ)(
                                        () =>
                                            (async function (e, t) {
                                                let { body: n } = await n8.Bo.get({
                                                    url: es.Rsh.GUILD_ROLE_SUBSCRIPTIONS_SETTINGS(e),
                                                    signal: t,
                                                    failImmediatelyWhenRateLimited: !0,
                                                    rejectWithError: !1,
                                                });
                                                return n;
                                            })(e, i),
                                        i,
                                    );
                                    if (n !== il) return null;
                                    l === is &&
                                        e7.h.dispatch({
                                            type: "GUILD_ROLE_SUBSCRIPTIONS_UPDATE_SUBSCRIPTIONS_SETTINGS",
                                            settings: s,
                                        });
                                    let r = null,
                                        a = 0;
                                    try {
                                        r = await (0, n7.fZ)(
                                            () => (
                                                (a = n3.A.getGuildProductsRevision(e)),
                                                (async function (e, t) {
                                                    let { body: n } = await (0, ie.aP)(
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
                                    if (n !== il) return null;
                                    if (l !== is) continue;
                                    return (
                                        (t.connection = l),
                                        (t.status = null != r ? "loaded" : "failed"),
                                        { listings: r, storeRevision: a }
                                    );
                                } catch {
                                    if (n === il && !i.aborted && l !== is) continue;
                                    return ((t.status = "failed"), null);
                                }
                            }
                        })(e, n)),
                        it.set(e, n),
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
            (eH.default.track(es.HAw.GUILD_SHOP_EMBED_CLICKED, { ...(0, n0.H$)(t) }),
                await (0, n6.A)(es.BVt.SERVER_SHOP(t)));
        }, [t]);
    (0, e2.A)(
        { type: e1.ImpressionTypes.VIEW, name: e1.ImpressionNames.GUILD_SHOP_EMBED },
        { disableTrack: null == n },
    );
    let I = f.length > 0 ? new Date(Math.min(...f.map((e) => Date.parse(e.published_at)))) : void 0;
    return null == n
        ? null
        : g
          ? (0, s.jsx)("div", { className: o()(im.lm, im.dc), children: (0, s.jsx)(tH.y, {}) })
          : null == l
            ? null
            : (0, s.jsxs)("div", {
                  className: im.lm,
                  children: [
                      (0, s.jsx)(ic.C, { coverImageAsset: l.cover_image_asset ?? null }),
                      (0, s.jsx)(nQ.h, { size: 16 }),
                      (0, s.jsxs)("div", {
                          className: im.qs,
                          children: [
                              (0, s.jsx)(iu.h, {
                                  height: "16px",
                                  width: "16px",
                                  color: n$.A.colors.INTERACTIVE_TEXT_DEFAULT.css,
                              }),
                              (0, s.jsx)(e6.D, {
                                  variant: "heading-xs/semibold",
                                  color: "interactive-text-default",
                                  className: im.Nl,
                                  children: K.intl.string(K.t.al5EXL),
                              }),
                          ],
                      }),
                      (0, s.jsx)(nQ.h, { size: 16 }),
                      (0, s.jsx)(e6.D, {
                          variant: "heading-sm/semibold",
                          color: "text-default",
                          children: K.intl.format(K.t.NZeik9, { guildName: n.name }),
                      }),
                      (0, s.jsx)(nQ.h, { size: 4 }),
                      (0, s.jsx)(p.E, {
                          variant: "body-sm/normal",
                          color: "text-muted",
                          lineClamp: 2,
                          children: l.description,
                      }),
                      (0, s.jsx)(nQ.h, { size: 16 }),
                      (0, s.jsx)(n4.A, {}),
                      (0, s.jsx)(nQ.h, { size: 16 }),
                      (0, s.jsxs)("div", {
                          className: im.kS,
                          children: [
                              (0, s.jsx)(n1.Ay, { guild: n }),
                              (0, s.jsxs)("ul", {
                                  className: im.q6,
                                  children: [
                                      (0, s.jsx)("li", {
                                          children: (0, s.jsx)(p.E, {
                                              variant: "body-sm/normal",
                                              color: "text-muted",
                                              children: K.intl.format(K.t.tKZNlb, { listingCount: f.length }),
                                          }),
                                      }),
                                      null != I &&
                                          (0, s.jsx)("li", {
                                              children: (0, s.jsx)(p.E, {
                                                  variant: "body-sm/normal",
                                                  color: "text-muted",
                                                  children: K.intl.format(K.t["kXr8+b"], {
                                                      createdYear: I.getFullYear(),
                                                  }),
                                              }),
                                          }),
                                  ],
                              }),
                              (0, s.jsx)("div", {
                                  className: im.$h,
                                  children: (0, s.jsx)(eh.$, {
                                      onClick: x,
                                      icon: iu.A,
                                      text: K.intl.string(K.t.jXx1CC),
                                  }),
                              }),
                          ],
                      }),
                  ],
              });
}
var ig = n(390248),
    ip = n(282108),
    iA = n(33358),
    ix = n(885574),
    iI = n(874840);
function iE(e) {
    let { message: t } = e;
    return (0, s.jsxs)(eL.D, {
        onClick: function () {
            (0, h.mM)(async () => {
                let { default: e } = await Promise.all([n.e(675367), n.e(486381), n.e(635270)]).then(n.bind(n, 743461));
                return (n) => (0, s.jsx)(e, { channelId: t.channel_id, messageId: t.id, ...n });
            });
        },
        className: iI.L,
        children: [
            (0, s.jsx)(ix.CircleInformationIcon, { size: "xs", color: "currentColor" }),
            (0, s.jsx)(p.E, { variant: "body-xs/normal", className: iI.m, children: K.intl.string(K.t["2aXnfa"]) }),
        ],
    });
}
var iv = n(396687),
    iC = n(705833);
function i_(e) {
    let { messageId: t, channelId: n } = e,
        i = (0, u.bG)([iC.A], () => iC.A.canSubmitFpReport(t)),
        l = r.useCallback(() => {
            (0, iv.Q)(n, t);
        }, [n, t]);
    return (0, s.jsx)(eh.$, { variant: "secondary", text: K.intl.string(K.t["4q1Elf"]), onClick: l, disabled: !i });
}
var ij = n(320448),
    iN = n(958340),
    iy = n(384231),
    ib = n(959698),
    iT = n(74096),
    iS = n(538355),
    iR = n(253932),
    ik = n(47167),
    iL = n(5377),
    iM = n(661191),
    iP = n(427930);
function iO(e, t) {
    return {
        originLabel: e.name,
        originIconUrl: D.Ay.getGuildIconURL({ id: e.id, size: 16, icon: e.icon, canAnimate: !1 }),
        timestampLabel: t,
        accessibilityLabel: K.intl.formatToPlainString(K.t["+l04BN"], { origin: e.name, timestamp: t }),
    };
}
class iD {
    parentMessage;
    messageSnapshot;
    snapshotIndex;
    constructor(e, t, n) {
        ((this.parentMessage = e), (this.messageSnapshot = t), (this.snapshotIndex = n));
    }
    getForwardInfo() {
        let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : L.A,
            t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : O.default,
            n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : M.A,
            i = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : te.A,
            l = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : n9.A,
            s = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : iN.A,
            { snapshotIndex: r, parentMessage: a, messageSnapshot: o } = this,
            d = (0, iP.A)(a) ? a.messageReference?.message_id : void 0,
            c = (0, iL.Fe)(null != d ? new Date(iM.default.extractTimestamp(d)) : o.message.timestamp),
            u = e.getChannel(this.parentMessage.channel_id);
        if (null != u && u.guild_id === a.messageReference?.guild_id) {
            var m;
            let s = e.getChannel(a.messageReference?.channel_id);
            if (null == s) {
                let e = l.getGuild(u.guild_id);
                return null == e ? { snapshotIndex: r } : { snapshotIndex: r, footerInfo: iO(e, c) };
            }
            return i.can(s.accessPermissions, s)
                ? {
                      snapshotIndex: r,
                      footerInfo: {
                          originLabel: (m = (0, ik.m1)(s, t, n, !0)),
                          timestampLabel: c,
                          accessibilityLabel: K.intl.formatToPlainString(K.t["+l04BN"], { origin: m, timestamp: c }),
                      },
                  }
                : { snapshotIndex: r };
        }
        let h = a.messageReference?.guild_id;
        if (null == h) return { snapshotIndex: r };
        let g = l.getGuild(h) ?? s.getGuild(h);
        return null == g ? { snapshotIndex: r } : { snapshotIndex: r, footerInfo: iO(g, c) };
    }
}
var iG = n(778858),
    iU = n(448741),
    iw = n(449054),
    iB = n(387408),
    iH = n(352106);
function iF() {
    return (0, s.jsxs)("div", {
        className: iH.N1,
        children: [
            (0, s.jsx)(tz.A, { size: "xs", className: iH.nr, color: n$.A.colors.TEXT_MUTED }),
            (0, s.jsx)(p.E, {
                className: iH.TK,
                variant: "body-sm/semibold",
                color: "text-muted",
                children: K.intl.string(K.t.ToyvLk),
            }),
        ],
    });
}
function iV(e) {
    let { message: t, snapshot: n, index: i } = e,
        l = r.useMemo(() => new iD(t, n, i), [t, n, i]),
        a = (0, u.bG)(
            [L.A, O.default, M.A, te.A, n9.A, iN.A],
            () => l.getForwardInfo(L.A, O.default, M.A, te.A, n9.A, iN.A).footerInfo,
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
                if (null == l && null != t && null == n9.A.getGuild(t))
                    try {
                        (await (0, iw.Z2)(t, { object: es.ZSU.FORWARD_BREADCRUMB }, { shouldNavigate: !1 }),
                            (s = !0),
                            await (0, iG.k)(t),
                            (l = L.A.getChannel(n)));
                    } catch (e) {
                        r = e instanceof iU.w;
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
                (0, n6.A)(es.BVt.CHANNEL(t, n, i), { welcomeModalChannelId: a });
            })(t);
        }, [t]);
    return null == a
        ? null
        : (0, s.jsxs)(eL.D, {
              className: iH.xQ,
              onClick: o,
              "aria-label": a.accessibilityLabel,
              children: [
                  null != a.originIconUrl
                      ? (0, s.jsx)("img", { className: iH.yl, src: a.originIconUrl, alt: "" })
                      : null,
                  (0, s.jsx)(p.E, {
                      className: iH.PJ,
                      variant: "body-sm/medium",
                      color: "none",
                      children: `${a.originLabel}  \u{2022}  ${a.timestampLabel}`,
                  }),
                  (0, s.jsx)(ij.ChevronSmallRightIcon, { size: "xxs", color: n$.A.colors.TEXT_MUTED }),
              ],
          });
}
function iz(e) {
    let {
            message: t,
            renderAccessories: n,
            snapshot: i,
            index: l,
            disableComponentInteractivity: a,
            allowFullScreen: o,
            onMediaItemContextMenu: d,
        } = e,
        c = r.useMemo(() => (0, iB.A)(t, i), [t, i]),
        m = iR.hD.useSetting(),
        h = iR.rs.useSetting(),
        g = (0, ib.U)(),
        p = (0, iy.S)((c.editedTimestamp ?? c.timestamp).valueOf()),
        {
            content: A,
            hasSpoilerEmbeds: f,
            hasBailedAst: x,
        } = (0, iS.A)(c, {
            hideSimpleEmbedContent: m && h,
            allowList: p,
            allowHeading: p,
            allowLinks: !0,
            previewLinkTarget: !0,
        }),
        I = (0, u.bG)([L.A], () => L.A.getChannel(t.channel_id)),
        E = iR.hH.useSetting();
    return null == I
        ? null
        : (0, s.jsxs)(
              "div",
              {
                  className: iH.kL,
                  children: [
                      (0, s.jsx)("div", { className: iH.hD }),
                      (0, s.jsxs)("div", {
                          className: iH.Qs,
                          children: [
                              (0, s.jsx)(iF, {}),
                              (0, s.jsx)(iT.Ay, { message: c, content: A, compact: E }),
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
                              !g && (0, s.jsx)(iV, { message: t, snapshot: i, index: l }),
                          ],
                      }),
                  ],
              },
              l,
          );
}
function iK(e) {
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
                iz,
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
var iW = n(315629),
    iY = n(331322),
    iZ = n(177953),
    iX = n(4901),
    iq = n(839516),
    iJ = n(112614),
    i$ = n(429103),
    iQ = n(546614),
    i0 = n(529200);
function i1() {
    return (0, s.jsxs)(i0.A, {
        children: [
            (0, s.jsx)(i0.A.Header, { text: K.intl.string(K.t["N/g9Z4"]) }),
            (0, s.jsx)(i0.A.Body, { resolving: !0 }),
        ],
    });
}
var i2 = n(345942),
    i3 = n(580583),
    i5 = n(372058),
    i6 = n(452753),
    i4 = n(953891),
    i9 = n(101440),
    i8 = n(708465),
    i7 = n(892672),
    le = n(591022),
    lt = n(673383),
    ln = n(222951),
    li = n(276228);
function ll(e) {
    let { code: t, error: n } = e,
        i = r.useId(),
        { analyticsLocations: l } = (0, x.Ay)(f.A.GAME_ORGANIZATION_INVITE_EMBED);
    return (
        (0, e2.A)(
            {
                name: e1.ImpressionNames.GAME_ORGANIZATION_INVITE_EMBED,
                type: e1.ImpressionTypes.VIEW,
                properties: {
                    invite_code: t,
                    error_state: "invalid",
                    error_code: n.code,
                    status_code: n.status,
                    location_stack: l,
                },
            },
            { trackOnInitialLoad: !0 },
        ),
        (0, s.jsxs)(i0.A, {
            role: "group",
            "aria-labelledby": i,
            children: [
                (0, s.jsx)(i0.A.Header, {
                    text: K.intl.formatToPlainString(i4.default["jKi+kc"], { displayNoun: lt.XG.GUILD }),
                }),
                (0, s.jsxs)(i0.A.Body, {
                    children: [
                        (0, s.jsx)(i0.A.Icon, { expired: !0 }),
                        (0, s.jsx)(i0.A.Info, {
                            expired: !0,
                            title: K.intl.string(i4.default["2/aTr2"]),
                            titleId: i,
                            titleVariant: "heading-sm/medium",
                            children: K.intl.formatToPlainString(i4.default["L/fHgw"], { displayNoun: lt.XG.GUILD }),
                        }),
                    ],
                }),
            ],
        })
    );
}
function ls(e) {
    let { invite: t } = e,
        i = (0, iJ.A)(t.application.id),
        l = (0, i$.A)(t.application.id),
        a = (0, iQ.A)(t.application.id),
        o = r.useId(),
        d = (0, u.bG)([k.default], () => k.default.getId()),
        c = (0, u.bG)([n9.A], () => null != n9.A.getGuild(t.guildId)),
        m = t.accepted && t.inviterId !== d && c,
        { code: g, organization: A, application: I, accepted: E, inviterId: v, guildId: C } = t,
        _ = i.displayNoun,
        { memberCount: j, maxMembers: N, description: y } = A,
        b = null != j && null != N,
        T = null != y && "" !== y,
        S = (0, iX.z)(I, a),
        R = (0, iX.S)(I, a, 16),
        L = (function (e) {
            let { accepted: t, isInviter: n, canGoToGuild: i, displayNoun: l, isGameOrganizationFull: s } = e;
            return t
                ? i
                    ? { kind: "go_to_server", label: K.intl.string(i4.default.H1wMHV), actionable: !0 }
                    : { kind: "joined", label: K.intl.string(K.t.cEnaWx), actionable: !1 }
                : s
                  ? {
                        kind: "full",
                        label: K.intl.formatToPlainString(i4.default.rMimTG, { displayNoun: l }),
                        actionable: !1,
                    }
                  : n
                    ? { kind: "awaiting", label: K.intl.string(i4.default.OkMPbI), actionable: !1 }
                    : {
                          kind: "join",
                          label: K.intl.formatToPlainString(i4.default["Cz/ZUM"], { displayNoun: l }),
                          actionable: !0,
                      };
        })({ accepted: E, isInviter: d === v, canGoToGuild: m, displayNoun: _, isGameOrganizationFull: (0, iq.A)(A) }),
        M = (0, u.bG)([i3.A], () => i3.A.isJoinFlowPending(g)),
        { analyticsLocations: P } = (0, x.Ay)(f.A.GAME_ORGANIZATION_INVITE_EMBED);
    return (
        (0, e2.A)(
            {
                name: e1.ImpressionNames.GAME_ORGANIZATION_INVITE_EMBED,
                type: e1.ImpressionTypes.VIEW,
                properties: { ...(0, i6.A)(t, l), is_inviter: d === v, cta_state: L.kind, location_stack: P },
            },
            { trackOnInitialLoad: !0 },
        ),
        (0, s.jsx)(iW.h, {
            color: "purple",
            className: li.Nr,
            role: "group",
            "aria-labelledby": o,
            children: (0, s.jsxs)(iY.B, {
                gap: 12,
                children: [
                    (0, s.jsx)(p.E, {
                        variant: "body-sm/semibold",
                        color: "text-strong",
                        lineClamp: 1,
                        children: K.intl.formatToPlainString(i4.default["jKi+kc"], { displayNoun: _ }),
                    }),
                    (0, s.jsxs)(iY.B, {
                        direction: "horizontal",
                        align: "center",
                        gap: 12,
                        children: [
                            (0, s.jsx)(i7.A, { iconUrl: A.iconUrl, size: 64, fallback: "guild" }),
                            (0, s.jsxs)(iY.B, {
                                gap: 4,
                                className: li.Ky,
                                children: [
                                    (0, s.jsx)(e6.D, {
                                        id: o,
                                        variant: "body-md/semibold",
                                        color: "text-strong",
                                        lineClamp: 1,
                                        children: A.name,
                                    }),
                                    (0, s.jsxs)(iY.B, {
                                        direction: "horizontal",
                                        align: "center",
                                        gap: 8,
                                        children: [
                                            (0, s.jsxs)(iY.B, {
                                                direction: "horizontal",
                                                align: "center",
                                                gap: 4,
                                                fullWidth: !1,
                                                className: li.Nz,
                                                children: [
                                                    null != R
                                                        ? (0, s.jsx)("img", { src: R, alt: "", className: li.Gt })
                                                        : null,
                                                    (0, s.jsx)(p.E, {
                                                        variant: "body-xs/normal",
                                                        color: "text-strong",
                                                        lineClamp: 1,
                                                        children: S,
                                                    }),
                                                ],
                                            }),
                                            b
                                                ? (0, s.jsxs)(iY.B, {
                                                      direction: "horizontal",
                                                      align: "center",
                                                      gap: 4,
                                                      fullWidth: !1,
                                                      className: li.Nz,
                                                      children: [
                                                          (0, s.jsx)(iZ.GroupIcon, {
                                                              size: "xs",
                                                              color: n$.A.colors.ICON_MUTED,
                                                          }),
                                                          (0, s.jsx)(p.E, {
                                                              variant: "body-xs/normal",
                                                              color: "text-strong",
                                                              children: K.intl.formatToPlainString(i4.default.VuENGl, {
                                                                  count: j,
                                                                  max: N,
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
                    T
                        ? (0, s.jsxs)(s.Fragment, {
                              children: [
                                  (0, s.jsx)("div", { className: li.yF }),
                                  (0, s.jsx)(p.E, {
                                      variant: "body-sm/normal",
                                      color: "text-default",
                                      lineClamp: 3,
                                      children: y,
                                  }),
                              ],
                          })
                        : null,
                    (0, s.jsx)(eh.$, {
                        variant: "overlay-primary",
                        fullWidth: !0,
                        text: L.label,
                        disabled: !L.actionable,
                        loading: M,
                        onClick: function () {
                            switch (L.kind) {
                                case "go_to_server":
                                    (0, i2.u)(C);
                                    return;
                                case "join":
                                    (n0.Ay.trackWithMetadata(es.HAw.GAME_ORGANIZATION_INVITE_JOIN_CLICKED, {
                                        ...(0, i6.A)(t, (0, i9.A)(t.application.id)),
                                        is_inviter: t.inviterId === k.default.getId(),
                                        location_stack: P,
                                    }),
                                        (function (e) {
                                            let t = i3.A.getInvite(e);
                                            if (t?.state === lt.Zb.RESOLVED) {
                                                var i;
                                                if ("linked" === (0, le.n)(t.application.id)) return (0, ln.A)(e);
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
                                                        { modalKey: lt.MC },
                                                    ));
                                            }
                                        })(g));
                                    return;
                            }
                        },
                    }),
                ],
            }),
        })
    );
}
function lr(e) {
    let { code: t } = e,
        n = (0, i5.E9)("web_coded_link_embed");
    (0, i8.i)(n ? t : null);
    let i = (0, u.bG)([i3.A], () => i3.A.getInvite(t));
    if (!n) return null;
    if (null == i) return (0, s.jsx)(i1, {});
    switch (i.state) {
        case lt.Zb.RESOLVING:
            return (0, s.jsx)(i1, {});
        case lt.Zb.ERROR:
            return (0, s.jsx)(ll, { code: t, error: i.error });
        case lt.Zb.RESOLVED:
            return (0, s.jsx)(ls, { invite: i });
    }
}
var la = n(109112),
    lo = n(805251),
    ld = n(369606),
    lc = n(980822),
    lu = n(409626),
    lm = n(49491),
    lh = n(692969),
    lg = n(575568);
function lp(e) {
    let { gameId: t, sourceUserId: n } = e,
        {
            game: i,
            iconUrl: l,
            bannerUrl: r,
            openGameProfile: a,
            shouldRender: o,
        } = (function (e) {
            let { gameId: t, sourceUserId: n } = e,
                { gameId: i, gameRecord: l, isLoading: s } = (0, lc.A)({ gameId: t }),
                r = (0, lh.A)({ gameId: t, source: lu.GameProfileSources.GameProfileEmbed, sourceUserId: n }),
                a = (0, lm.A)(l),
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
              className: lg.E6,
              onClick: a,
              "aria-label": K.intl.formatToPlainString(K.t["8QLQB+"], { gameName: i.name }),
              children: [
                  (0, s.jsxs)("div", {
                      "aria-hidden": !0,
                      className: lg.yl,
                      children: [
                          null != r &&
                              (0, s.jsx)("div", { className: lg.Tp, style: { backgroundImage: `url("${r}")` } }),
                          (0, s.jsx)("div", { className: lg.N4 }),
                      ],
                  }),
                  (0, s.jsxs)("div", {
                      className: lg.rf,
                      children: [
                          null != l
                              ? (0, s.jsx)("img", { src: l, alt: "", className: lg.Kk, draggable: !1 })
                              : (0, s.jsx)("div", {
                                    "aria-hidden": !0,
                                    className: lg.EU,
                                    children: (0, s.jsx)(la.UnknownGameIcon, { size: "lg", color: "currentColor" }),
                                }),
                          (0, s.jsxs)("div", {
                              className: lg.Qs,
                              children: [
                                  (0, s.jsx)(e6.D, {
                                      variant: "heading-sm/semibold",
                                      color: "text-strong",
                                      lineClamp: 1,
                                      children: i.name,
                                  }),
                                  null != i.l30Rank &&
                                      (0, s.jsx)("div", {
                                          className: lg.k3,
                                          children: (0, s.jsx)(lo.E, {
                                              variant: "secondary",
                                              type: {
                                                  text: K.intl.formatToPlainString(K.t.ehZXlZ, { rank: i.l30Rank }),
                                              },
                                              icon: ld.TrophyIcon,
                                          }),
                                      }),
                              ],
                          }),
                          (0, s.jsx)(eS.K, {
                              icon: ij.ChevronSmallRightIcon,
                              variant: "overlay-secondary",
                              size: "sm",
                              "aria-label": K.intl.formatToPlainString(K.t["8QLQB+"], { gameName: i.name }),
                              onClick: a,
                          }),
                      ],
                  }),
              ],
          })
        : null;
}
var lA = n(281445),
    lf = n(554146),
    lx = n(933832),
    lI = n(624479),
    lE = n(263775),
    lv = n(311043),
    lC = n(454908),
    l_ = n(95035),
    lj = n(403362),
    lN = n(196736),
    ly = n(614393),
    lb = n(143407),
    lT = n(685743),
    lS = n(349085),
    lR = n(581453),
    lk = n(342942),
    lL = n(174861),
    lM = n(49999),
    lP = n(428012),
    lO = n(116947);
function lD(e) {
    let { code: t } = e,
        n = r.useMemo(() => (0, lL.GF)(t), [t]);
    r.useEffect(() => {
        N.A.getDetectableGames();
    }, []);
    let i = (0, lS.A)(n?.game_id, "cover"),
        { data: l, error: a } = (0, lC.I)(n?.game_id),
        o = (0, u.bG)([lv.A], () => lv.A.hasNoData(n?.game_id)),
        d = null == l && null == a && !o,
        c = (0, lN.H)({ location: "game_server_share_embed" }),
        [m, h] = (0, lE.kn)([lf.M.GAME_SERVER_HOSTING_PORTKEY_TOS]),
        g = m !== lf.M.GAME_SERVER_HOSTING_PORTKEY_TOS,
        A = n?.provider ?? lA.X.SHOCKBYTE,
        x = k.default.getId() ?? "0",
        I =
            null != n
                ? null == n.ip || "" === n.ip
                    ? null
                    : null != n.port && "" !== n.port
                      ? `${n.ip}:${n.port}`
                      : n.ip
                : null,
        { handleCopyServerIp: E, animateCopyIcon: v } = (0, lT.A)(x, "0", f.A.GAME_SERVER_PAGE, I ?? ""),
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
                    ? (0, lR.A)(x, _)
                    : (0, lk.A)({
                          provider: A,
                          onAccept: () => {
                              (h(lM.i.TAKE_ACTION), (0, lR.A)(x, _));
                          },
                      }));
        }, [_, g, A, h, x]),
        y = r.useCallback(() => {
            (0, lk.A)({
                provider: A,
                onAccept: () => {
                    (h(lM.i.TAKE_ACTION), E());
                },
            });
        }, [A, h, E]);
    if (null == n) return null;
    let b = [l?.name, n.plan_name].filter(lj.Vq).join("  \u2022  ");
    return (0, s.jsxs)("div", {
        className: lO.E6,
        children: [
            (0, s.jsxs)("div", {
                className: lO.FG,
                children: [
                    (0, s.jsxs)("div", {
                        className: lO.wx,
                        children: [
                            (0, s.jsxs)("div", {
                                className: lO.oL,
                                children: [
                                    null != i
                                        ? (0, s.jsx)("img", { className: lO.vT, src: i, alt: "" })
                                        : d
                                          ? (0, s.jsx)("div", { className: lO.ZT, "aria-hidden": !0 })
                                          : (0, s.jsx)("div", {
                                                className: lO.iv,
                                                children: (0, s.jsx)(p.E, {
                                                    variant: "body-xs/semibold",
                                                    color: "text-muted",
                                                    children: n.name,
                                                }),
                                            }),
                                    (0, s.jsx)("div", { className: lO.iB, "aria-hidden": !0 }),
                                ],
                            }),
                            (0, s.jsxs)("div", {
                                className: lO.TK,
                                children: [
                                    (0, s.jsx)(e6.D, {
                                        variant: "heading-sm/semibold",
                                        color: "text-default",
                                        children: n.name,
                                    }),
                                    d
                                        ? (0, s.jsx)("div", { className: lO.g4, "aria-hidden": !0 })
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
                                    className: lO.xG,
                                    children: (0, s.jsx)(eS.K, {
                                        variant: "secondary",
                                        icon: eT.ShopIcon,
                                        "aria-label": K.intl.string(lP.default.F5W36W),
                                        onClick: C,
                                    }),
                                }),
                        ],
                    }),
                    (0, s.jsxs)("div", {
                        className: lO.$D,
                        children: [
                            (0, s.jsxs)("div", {
                                className: lO.lj,
                                children: [
                                    (0, s.jsx)(p.E, {
                                        variant: "body-xs/semibold",
                                        color: "text-muted",
                                        children: K.intl.string(lP.default.mJlz3T),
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
                                className: lO.lj,
                                children: [
                                    (0, s.jsx)(p.E, {
                                        variant: "body-xs/semibold",
                                        color: "text-muted",
                                        children: K.intl.string(lP.default["7phwMG"]),
                                    }),
                                    null == I
                                        ? (0, s.jsx)(p.E, {
                                              variant: "body-sm/medium",
                                              color: "text-default",
                                              children: "\u2014",
                                          })
                                        : g
                                          ? (0, s.jsxs)("div", {
                                                className: lO.qy,
                                                children: [
                                                    (0, s.jsx)(p.E, {
                                                        variant: "body-sm/medium",
                                                        color: "text-default",
                                                        selectable: !0,
                                                        children: I,
                                                    }),
                                                    (0, s.jsx)(eL.D, {
                                                        className: lO.cL,
                                                        "aria-label": K.intl.string(K.t.OpuAlK),
                                                        onClick: E,
                                                        children: v
                                                            ? (0, s.jsx)(lx.CheckmarkLargeIcon, { size: "sm" })
                                                            : (0, s.jsx)(lI.CopyIcon, { size: "sm" }),
                                                    }),
                                                ],
                                            })
                                          : (0, s.jsx)(l_.A, {
                                                onClick: y,
                                                children: K.intl.string(lP.default["f+F7H3"]),
                                            }),
                                ],
                            }),
                        ],
                    }),
                    null != _ && (0, s.jsx)("div", { className: lO.PD, children: (0, s.jsx)(lb.l5, { onClick: j }) }),
                ],
            }),
            null != i && (0, s.jsx)("div", { className: lO.uV, children: (0, s.jsx)(ly.T, { imageUrl: i }) }),
        ],
    });
}
class lG extends r.Component {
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
function lU(e) {
    let { code: t } = e;
    return (0, s.jsx)(lG, { children: (0, s.jsx)(lD, { code: t }) });
}
var lw = n(643612),
    lB = n(607399),
    lH = n(164636),
    lF = n(327891),
    lV = n(503406),
    lz = n(212534),
    lK = n(820496);
function lW(e) {
    let { code: t, message: n } = e,
        [i, l, a] = (0, lH.yK)(
            [lz.A],
            () => [lz.A.getApplication(t), lz.A.isInvalidApplication(t), lz.A.getApplicationFetchState(t)],
            [t],
        ),
        o = (0, lH.bG)([P.A], () => P.A.getGuildId() ?? void 0),
        [d, c] = r.useState(!1),
        u = r.useCallback((e) => {
            e && c(!0);
        }, []),
        m = (0, tP.K)(u),
        h = r.useCallback(() => {
            eH.default.track(es.HAw.APP_DIRECTORY_PROFILE_EMBED_VIEWED, {
                application_id: t,
                device_platform: lB.Fr ? "mobile_web" : "desktop_web",
                sender_user_id: n.author.id,
                guild_id: o,
                channel_id: n.channel_id,
            });
        }, [t, o, n.author.id, n.channel_id]);
    return (r.useEffect(() => {
        (0, lV.eP)(t);
    }, [t]),
    r.useEffect(() => {
        d && a === lz.e.FETCHED && h();
    }, [d, a, h]),
    r.useEffect(() => {
        d &&
            l &&
            eH.default.track(es.HAw.APP_DIRECTORY_PROFILE_INVALID_EMBED_VIEWED, {
                device_platform: lB.Fr ? "mobile_web" : "desktop_web",
                sender_user_id: n.author.id,
                guild_id: o,
                channel_id: n.channel_id,
            });
    }, [d, o, l, n.author.id, n.channel_id]),
    l)
        ? (0, s.jsxs)(i0.A, {
              containerRef: m,
              children: [
                  (0, s.jsx)(i0.A.Header, { text: K.intl.string(K.t.j4KtLa) }),
                  (0, s.jsx)(i0.A.Body, {
                      children: (0, s.jsxs)("div", {
                          className: lK.k,
                          children: [
                              (0, s.jsx)(i0.A.Icon, { expired: !0 }),
                              (0, s.jsx)(i0.A.Info, {
                                  expired: !0,
                                  title: K.intl.string(K.t.NaQLEx),
                                  children: K.intl.string(K.t["0H5OT2"]),
                              }),
                          ],
                      }),
                  }),
              ],
          })
        : null == i || a === lz.e.FETCHING
          ? (0, s.jsxs)(i0.A, {
                containerRef: m,
                children: [
                    (0, s.jsx)(i0.A.Header, { text: K.intl.string(K.t.m9hXGR) }),
                    (0, s.jsx)(i0.A.Body, { resolving: !0 }),
                ],
            })
          : (0, s.jsx)(ee, { app: lF.Ay.createFromServer(i), linkType: $.J.APP_DISCOVERY, onView: h, message: n });
}
var lY = n(229527),
    lZ = n(870136),
    lX = n(232296),
    lq = n(412728);
function lJ(e) {
    let { code: t } = e,
        [n, i] = t.split("-"),
        l = (0, n2.Qi)(n, i),
        r = (0, lH.bG)([P.A], () => P.A.getGuildId());
    return ((0, e2.A)(
        {
            type: lq.z.VIEW,
            name: e1.ImpressionNames.GUILD_PRODUCT_LISTING_EMBED,
            properties: { guild_product_listing_id: i, has_entitlement: l?.has_entitlement === !0 },
        },
        { disableTrack: null == l },
    ),
    null == l || r !== n)
        ? null
        : (0, s.jsx)(lX.i, {
              guildProductListing: l,
              guildId: n,
              location: f.A.GUILD_PRODUCT_EMBED_CARD,
              cardWidth: 390,
              thumbnailHeight: 219,
          });
}
var l$ = n(484724),
    lQ = n(953727);
function l0(e) {
    let { width: t = 40, height: n = 40, color: i = "currentColor", ...l } = e;
    return (0, s.jsxs)("svg", {
        ...(0, lQ.A)(l),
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
var l1 = n(122906),
    l2 = n(401755),
    l3 = n(313977),
    l5 = n(508557);
function l6(e) {
    let { code: t } = e,
        i = (0, u.bG)([l1.A], () => l1.A.getGuildTemplate(t));
    if (null == i || i.state === l2.QB.RESOLVING)
        return (0, s.jsxs)(i0.A, {
            children: [
                (0, s.jsx)(i0.A.Header, { text: K.intl.string(K.t.Xj87Yf) }),
                (0, s.jsx)(i0.A.Body, { resolving: !0 }),
            ],
        });
    if (i.state === l2.QB.EXPIRED)
        return (0, s.jsxs)(i0.A, {
            children: [
                (0, s.jsx)(i0.A.Header, { text: K.intl.string(K.t.C7ZRNw) }),
                (0, s.jsxs)(i0.A.Body, {
                    children: [
                        (0, s.jsx)(i0.A.Icon, { expired: !0 }),
                        (0, s.jsx)(i0.A.Info, { expired: !0, title: K.intl.string(K.t.A6MwXE) }),
                    ],
                }),
            ],
        });
    let l = __OVERLAY__
        ? (0, s.jsx)(eh.$, { disabled: !0, variant: "secondary", text: K.intl.string(K.t.W7NTWm) })
        : (0, s.jsx)(eh.$, {
              onClick: function () {
                  null != i &&
                      i.state !== l2.QB.RESOLVING &&
                      (0, h.mM)(async () => {
                          let { default: e } = await Promise.all([
                              n.e(564787),
                              n.e(122326),
                              n.e(562772),
                              n.e(461123),
                              n.e(734187),
                              n.e(978953),
                              n.e(324866),
                              n.e(144472),
                              n.e(848625),
                              n.e(883952),
                              n.e(582486),
                              n.e(419580),
                              n.e(681009),
                              n.e(592152),
                          ]).then(n.bind(n, 72715));
                          return (t) => (0, s.jsx)(e, { ...t, guildTemplate: i });
                      });
              },
              loading: i.state === l2.QB.ACCEPTING,
              variant: "active",
              text: K.intl.string(K.t["a3Gl+e"]),
          });
    return (0, s.jsxs)(i0.A, {
        children: [
            (0, s.jsx)(i0.A.Header, { text: K.intl.string(K.t.kAvFkO) }),
            (0, s.jsxs)(i0.A.Body, {
                children: [
                    (0, s.jsxs)("div", {
                        className: l5.iH,
                        children: [
                            (0, s.jsx)(l0, { className: l3.K }),
                            (0, s.jsx)(i0.A.Info, {
                                title: i.name,
                                children: K.intl.format(K.t.cGXXHL, { usageCount: String(i.usageCount ?? 0) }),
                            }),
                        ],
                    }),
                    l,
                ],
            }),
        ],
    });
}
var l4 = n(21599),
    l9 = n(681154),
    l8 = n(155718);
let l7 = new Set([
    l9.ContentInventoryEntryType.TOP_ARTIST,
    l9.ContentInventoryEntryType.TOP_GAME,
    l9.ContentInventoryEntryType.PLAYED_GAME,
    l9.ContentInventoryEntryType.WATCHED_MEDIA,
    l9.ContentInventoryEntryType.LISTENED_SESSION,
    l9.ContentInventoryEntryType.LAUNCHED_ACTIVITY,
]);
var se = n(719936),
    st = n(857071),
    sn = n(46054),
    si = n(731068),
    sl = n(348049),
    ss = n(207133),
    sr = n(844222),
    sa = n(463930),
    so = n(251391),
    sd = n(601255),
    sc = n(562819),
    su = n(234914),
    sm = n(658760),
    sh = n(273185),
    sg = n(21299),
    sp = n(754459),
    sA = n(967144),
    sf = n(342296),
    sx = n(696451),
    sI = n(218394);
function sE(e) {
    let { width: t = 14, height: n = 18, color: i = "currentColor", ...l } = e;
    return (0, s.jsx)("svg", {
        ...(0, lQ.A)(l),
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
var sv = n(717125),
    sC = n(376943),
    s_ = n(36491),
    sj = n(752755),
    sN = n(461715),
    sy = n(381941),
    sb = n(966101);
function sT(e) {
    let { embedUrl: t, message: n, channel: i } = e,
        l = r.useRef(null),
        a = r.useRef(null),
        d = (function (e, t) {
            let n = (0, sN.CI)(e),
                i = (0, lH.bG)(
                    [sx.Ay, k.default],
                    () => {
                        let e = k.default.getId();
                        return sx.Ay.isMember(n?.guildId, e);
                    },
                    [n],
                ),
                l = (0, lH.bG)(
                    [sv.A],
                    () => null != n && n?.channelId != null && sv.A.isChannelGated(n.guildId, n.channelId),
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
                } = (0, lH.cf)(
                    [sj.A, n9.A, L.A, O.default, P.A],
                    () => {
                        let e = sj.A.getMediaPostEmbed(n?.threadId)?.media,
                            t = n9.A.getGuild(n?.guildId),
                            i = L.A.getChannel(n?.channelId),
                            l = O.default.getUser(e?.author_id),
                            s = P.A.getGuildId(),
                            r = null != i && (0, sC.nc)(i);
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
                    let e = (0, sN.tU)({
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
                        (sj.A.getEmbedFetchState(n.threadId) !== sj.e.NOT_FETCHED ||
                            (i && !1 === l) ||
                            (!i && s) ||
                            (0, s_.O0)(n?.threadId));
                }, [n, i, l, s]),
                h
            );
        })(t, n),
        { setPopout: c } = (0, sp.A)(n.id, sy.Fd),
        u = (0, sg.VL)(n, i, c, !0),
        m = iR.kt.useSetting(),
        h = (0, sI.j)(),
        [g, A] = r.useState(!1),
        [x, I] = r.useState(d?.coverImage == null),
        E = (0, lH.bG)([sx.Ay, O.default], () => sx.Ay.isMember(d?.guildId, O.default.getCurrentUser()?.id), [d]),
        v = (0, lH.bG)([sx.Ay], () => (d?.authorId != null ? sx.Ay.getMember(d.guildId, d.authorId) : null)),
        C = (0, sd.A)(v?.avatarDecoration != null ? v?.avatarDecoration : d?.user?.avatarDecoration),
        [_, j, N] = r.useMemo(() => [v?.colorString ?? "inherit", v?.colorStrings ?? null, v?.colorRoleId], [v]),
        y = (0, sA.gn)(v?.guildId, d?.authorId ?? void 0, j),
        { reducedMotion: b } = r.useContext(sr.C),
        [T, S] = r.useState(!1),
        R = r.useCallback(() => {
            A(!0);
        }, [A]),
        M = r.useCallback(() => {
            A(!1);
        }, [A]),
        G = r.useCallback(async () => {
            null != d &&
                ((0, n0.zV)(es.HAw.MEDIA_POST_PREVIEW_EMBED_CLICKED, {
                    media_post_id: d.threadId,
                    channel_id: i.id,
                    can_access: d.canAccess,
                    is_member: E,
                }),
                d.canAccess
                    ? (0, n6.A)(es.BVt.CHANNEL(d.guildId, d.threadId, d.messageId))
                    : E
                      ? (0, n6.A)(es.BVt.CHANNEL(d.guildId, d.parentChannelId))
                      : await iw.Z2(d.guildId, {}, { channelId: d.parentChannelId }));
        }, [d, i, E]);
    if (null == d) return null;
    let U = (0, D.F_)({ avatarDecoration: C, size: (0, sc.T)(tA._3.SIZE_40), canAnimate: T }),
        w = d.user?.getAvatarURL(d.guildId, 40, T);
    function B() {
        b.enabled || S((e) => !e);
    }
    let H = d.coverImage,
        F = null != H ? (0, sm.K)(H, "png") : void 0,
        V = null != H && (0, sh.ge)(H);
    return (0, s.jsxs)("div", {
        className: sb.wb,
        children: [
            (0, s.jsxs)("div", {
                className: sb.iT,
                onMouseEnter: R,
                onMouseLeave: M,
                children: [
                    !x &&
                        (!0 === d.shouldShowBlurredThumbnailImage
                            ? (0, s.jsx)("img", {
                                  src: "/assets/a4a6886d9e7caa05.jpg",
                                  alt: K.intl.string(K.t.rIbh8H),
                                  className: o()(sb.xn, { [sb.p6]: d.shouldSpoiler }),
                                  onContextMenu: u,
                                  onError: () => I(!0),
                              })
                            : (0, s.jsx)(su.A, {
                                  src: !(h && (m || g)) && V ? F : H,
                                  backgroundSrc: F,
                                  alt: K.intl.string(K.t.rIbh8H),
                                  aspectRatio: 16 / 9,
                                  className: o()(sb.xn, { [sb.p6]: d.shouldSpoiler }),
                                  imageChildClassName: sb.q_,
                                  onContextMenu: u,
                                  onError: () => I(!0),
                              })),
                    null != d.coverImageOverlayText &&
                        (0, s.jsx)(eL.D, {
                            onClick: G,
                            children: (0, s.jsx)("div", {
                                className: sb.nx,
                                children: (0, s.jsxs)("div", {
                                    className: sb.BS,
                                    children: [
                                        (0, s.jsx)(sE, { color: n$.A.colors.WHITE.css }),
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
                className: sb.iQ,
                children: [
                    (0, s.jsxs)("div", {
                        className: sb.OA,
                        children: [
                            (0, s.jsx)(p.E, {
                                variant: "body-md/semibold",
                                color: "text-default",
                                className: sb.hF,
                                children: d.title,
                            }),
                            (0, s.jsx)(p.E, {
                                variant: "body-sm/normal",
                                color: "text-muted",
                                className: o()(sb.hF, sb.Fq),
                                children: d.subtitle,
                            }),
                        ],
                    }),
                    (0, s.jsxs)("div", {
                        className: sb._5,
                        children: [
                            null != d.authorId &&
                                null != w &&
                                (0, s.jsx)(sf.A, {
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
                                                "aria-label": K.intl.string(K.t.KXz3XB),
                                                avatarDecoration: U,
                                            }),
                                        }),
                                }),
                            (0, s.jsxs)("div", {
                                className: sb.Ny,
                                children: [
                                    (0, s.jsxs)("div", {
                                        className: sb.O9,
                                        children: [
                                            null != d.channelName &&
                                                (0, s.jsx)(so.ImageSparkleIcon, {
                                                    size: "md",
                                                    color: "currentColor",
                                                    className: sb.Xg,
                                                }),
                                            (0, s.jsx)(eL.D, {
                                                onClick: G,
                                                className: sb.HA,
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
                                            className: sb.wn,
                                            children: K.intl.format(K.t.voIDKa, {
                                                authorName: d.authorName,
                                                authorNameHook: function () {
                                                    return null == d
                                                        ? null
                                                        : null == d.authorId
                                                          ? (0, s.jsx)(sa.V, {
                                                                name: d.authorName,
                                                                colorString: _,
                                                                colorStrings: y,
                                                                className: sb.fh,
                                                            })
                                                          : (0, s.jsx)(
                                                                sf.A,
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
                                                                        (0, s.jsx)(sa.V, {
                                                                            ...e,
                                                                            ref: l,
                                                                            name: d.authorName,
                                                                            colorString: _,
                                                                            colorStrings: y,
                                                                            className: sb.fh,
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
var sS = n(378058),
    sR = n(704413),
    sk = n(119591),
    sL = n(632623),
    sM = n(374710),
    sP = n(803306),
    sO = n(491182),
    sD = n(549587),
    sG = n(54391),
    sU = n(378570),
    sw = n(138298),
    sB = n(799704),
    sH = n(536637),
    sF = n.n(sH),
    sV = n(776579),
    sz = n(943815),
    sK = n(447215),
    sW = n(177451),
    sY = n(832038),
    sZ = n(318626),
    sX = n(513653);
let sq = (e) => {
    let { reportingUserId: t, guildId: n, compact: i, channel: l, messageId: a, reportedTimestamp: d } = e,
        c = O.default.getUser(t),
        u = r.useMemo(() => (i ? (0, sz.A)((0, iL.i$)(sF()(), "LT")) : null), [i]),
        m = (0, sK.P)({ user: c, channelId: l.id, guildId: n, messageId: a })((0, tI.m2)(c, l)),
        h = null != c ? c.getAvatarURL(n, (0, tA.FT)(tA._3.SIZE_16)) : sX,
        g =
            null != c
                ? K.intl.format(sW.default["+zqXZs"], { username: c.username, onUserClick: m })
                : K.intl.string(sW.default.xpRjfS);
    return (0, s.jsxs)("div", {
        className: o()(sZ.NB, sZ.JZ, u),
        children: [
            (0, s.jsx)(tp.eu, { src: h, size: tA._3.SIZE_16, className: sY.my, "aria-label": "" }),
            (0, s.jsx)(p.E, { variant: "body-sm/medium", color: "text-subtle", className: sY.Xh, children: g }),
            (0, s.jsxs)(p.E, {
                variant: "body-sm/medium",
                color: "text-subtle",
                children: [
                    (0, s.jsx)("span", { className: sY.Ek, children: "\u2022" }),
                    (0, s.jsx)(sV.A, { timestamp: d, className: sY.vE }),
                ],
            }),
        ],
    });
};
var sJ = n(942925);
function s$(e) {
    let { message: t, snapshot: n, index: i } = e,
        l = r.useMemo(() => new iD(t, n, i), [t, n, i]),
        a = (0, u.bG)(
            [L.A, O.default, M.A, te.A, n9.A, iN.A],
            () => l.getForwardInfo(L.A, O.default, M.A, te.A, n9.A, iN.A).footerInfo,
            [l],
            m.A,
        ),
        o = r.useCallback(() => {
            let e = L.A.getChannel(t.channel_id),
                n = n9.A.getGuild(e?.guild_id),
                i = t.messageReference?.channel_id,
                l = ea.Ay.getCurrentlySelectedChannelId(),
                s = sB.Ay.getCurrentSidebarChannelId(t.messageReference?.channel_id),
                r = l === i && s === e?.id;
            null == e ||
                null == n ||
                r ||
                null == i ||
                (sw.A.openModReportAsSidebar({ channelId: e.id, baseChannelId: i, guildId: e.guild_id }),
                (0, sU.iN)(i),
                eH.default.track(es.HAw.MODERATOR_REPORT_ORIGINAL_MESSAGE_LINK_CLICKED, {
                    moderator_report_id: t.channel_id,
                    destination_channel_id: i,
                    destination_message_id: t.id,
                }));
        }, [t]);
    return null == a
        ? null
        : (0, s.jsxs)(eL.D, {
              className: sJ.xQ,
              onClick: o,
              "aria-label": a.accessibilityLabel,
              children: [
                  null != a.originIconUrl
                      ? (0, s.jsx)("img", { className: sJ.yl, src: a.originIconUrl, alt: "" })
                      : null,
                  (0, s.jsx)(p.E, {
                      className: sJ.PJ,
                      variant: "body-sm/medium",
                      color: "none",
                      children: `${a.originLabel}  \u{2022}  ${a.timestampLabel}`,
                  }),
                  (0, s.jsx)(ij.ChevronSmallRightIcon, { size: "xxs", color: n$.A.colors.TEXT_MUTED }),
              ],
          });
}
function sQ(e) {
    let { mergedMessageRecord: t, content: n, channel: i, reportingUserId: l, reportedTimestamp: a } = e,
        o = (0, tI.m2)(t.author, i),
        {
            onClickUsername: d,
            onClickAvatar: c,
            onPopoutRequestClose: u,
            showUsernamePopout: m,
            showAvatarPopout: h,
        } = (function (e, t) {
            let { popouts: n, setPopout: i } = (0, sp.A)(e.id, sy.Fd),
                { usernameProfile: l, avatarProfile: s } = n,
                a = (0, sg.m)(e, t, l, i);
            return {
                onClickUsername: a,
                onClickAvatar: (0, sg.Jo)(s, i),
                onPopoutRequestClose: r.useCallback(
                    () => i({ usernameProfile: !1, avatarProfile: !1, referencedUsernameProfile: !1 }),
                    [i],
                ),
                showUsernamePopout: l,
                showAvatarPopout: s,
            };
        })(t, i);
    return (0, s.jsx)(sO.A, {
        childrenExecutedCommand: (0, s.jsx)(sq, {
            reportingUserId: l,
            guildId: i.guild_id,
            channel: i,
            messageId: t.id,
            reportedTimestamp: a,
            compact: !1,
        }),
        childrenHeader: (0, s.jsx)(sD.Ay, {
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
            renderPopout: sG.A,
            compact: !1,
            displayCompactAvatars: !1,
        }),
        childrenMessageContent: (0, s.jsx)(iT.Ay, { message: t, content: n, compact: !1 }),
        disableInteraction: !0,
        compact: !1,
        className: sJ.iU,
        author: o,
    });
}
function s0(e) {
    let { message: t, snapshot: n, index: i, renderAccessories: l } = e,
        [a, o] = r.useState(void 0);
    r.useEffect(() => {
        n?.moderatorReport?.reported_user_id != null &&
            (0, sP.wz)(n.moderatorReport.reported_user_id)
                .then((e) => {
                    o(e);
                })
                .catch(() => {});
    }, [n?.moderatorReport?.reported_user_id]);
    let d = r.useMemo(() => {
            let e = (0, iB.A)(t, n);
            return null != a && n?.moderatorReport?.reported_user_id != null ? e.set("author", a) : e;
        }, [t, n, a]),
        c = iR.hD.useSetting(),
        m = iR.rs.useSetting(),
        h = (0, iy.S)((d.editedTimestamp ?? d.timestamp).valueOf()),
        {
            content: g,
            hasSpoilerEmbeds: p,
            hasBailedAst: A,
        } = (0, iS.A)(d, {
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
                  className: sJ.kL,
                  children: (0, s.jsxs)("div", {
                      className: sJ.Qs,
                      children: [
                          (0, s.jsx)(sQ, {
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
                              className: sJ.Mf,
                          }),
                          (0, s.jsx)(s$, { message: t, snapshot: n, index: i }),
                      ],
                  }),
              },
              i,
          );
}
function s1(e) {
    let { message: t, renderAccessories: n } = e;
    return (0, s.jsx)(s.Fragment, {
        children: t.messageSnapshots.map((e, i) =>
            (0, s.jsx)(s0, { message: t, snapshot: e, index: i, renderAccessories: n }, i),
        ),
    });
}
var s2 = n(302031),
    s3 = n(738188),
    s5 = n(123292);
function s6(e) {
    return sF()().diff(sF().unix(e), "days");
}
function s4(e, t) {
    return t && e > 30 ? K.intl.string(K.t["8qYr4l"]) : K.intl.formatToPlainString(K.t.eevFb6, { daysAgo: e });
}
var s9 = n(945810);
let s8 = (0, s9.mj)({
    name: "2026-09-safety-warning-age-text",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
});
function s7(e) {
    return s8.useConfig({ location: e }).enabled;
}
var re = n(239093),
    rt = n(798362);
function rn(e) {
    let t = s7("safety_warning_system_message");
    if (null == e.message.embeds || null == e.message.embeds[0].fields) return null;
    let i = e.message.embeds[0],
        l = i.fields?.find((e) => e.rawName === re.AT.CLASSIFICATION_ID) ?? void 0,
        r = l?.rawValue ?? void 0,
        a = i.fields?.find((e) => e.rawName === re.AT.INCIDENT_TIMESTAMP) ?? void 0,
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
                                  source: re.XN.SystemDM,
                                  transitionState: t.transitionState,
                                  onClose: t.onClose,
                              });
                      });
              },
              className: rt.o3,
              children: [
                  (0, s.jsxs)("div", {
                      className: rt.qZ,
                      children: [
                          (0, s.jsxs)("div", {
                              className: rt.U1,
                              children: [
                                  (0, s.jsx)(s3.WarningIcon, {
                                      className: rt.QW,
                                      color: n$.A.colors.ICON_FEEDBACK_CRITICAL,
                                  }),
                                  (0, s.jsx)(p.E, {
                                      variant: "body-md/semibold",
                                      children: K.intl.string(K.t["4CxGXi"]),
                                  }),
                              ],
                          }),
                          (0, s.jsx)("div", {
                              className: rt.VU,
                              children: (0, s.jsx)(p.E, { variant: "body-xs/medium", children: s4(s6(o), t) }),
                          }),
                          (0, s.jsx)("div", {
                              className: rt.vv,
                              children: (0, s.jsx)(p.E, {
                                  variant: "body-md/normal",
                                  color: "text-muted",
                                  children: K.intl.string(K.t["5CLb0A"]),
                              }),
                          }),
                      ],
                  }),
                  (0, s.jsx)("div", {
                      className: rt.xQ,
                      children: (0, s.jsx)(s5.Q, { text: K.intl.string(K.t.zKnzwm), variant: "secondary" }),
                  }),
              ],
          });
}
var ri = n(28863),
    rl = n(393033),
    rs = n(975430);
function rr(e) {
    let { classificationId: t } = e;
    return (0, s.jsx)(ri.Anchor, {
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
                        source: re.XN.SystemDM,
                        transitionState: n.transitionState,
                        onClose: n.onClose,
                    });
            });
        },
        className: rs.zh,
        children: K.intl.string(K.t.QsqdXC),
    });
}
function ra(e) {
    let { learnMoreLink: t } = e;
    return (0, s.jsx)(ri.Anchor, { className: rs.zh, href: t, children: K.intl.string(K.t["8/GdRB"]) });
}
function ro(e) {
    let { ctaType: t, classificationId: n, learnMoreLink: i } = e;
    switch (t) {
        case re.xw.POLICY_VIOLATION_DETAIL:
            if (null == n) return null;
            return (0, s.jsx)(rr, { classificationId: n });
        case re.xw.LEARN_MORE_LINK:
            if (null == i) return null;
            return (0, s.jsx)(ra, { learnMoreLink: i });
        default:
            return null;
    }
}
function rd(e) {
    let { iconType: t } = e,
        n = {
            default: (0, s.jsx)(e5.AnnouncementsIcon, { size: "xs", color: n$.A.colors.TEXT_LINK.css }),
            danger: (0, s.jsx)(s3.WarningIcon, { color: n$.A.colors.ICON_FEEDBACK_CRITICAL }),
        };
    return null != t && t in n ? (0, s.jsx)("div", { className: rs.Kk, children: n[t] }) : null;
}
function rc(e) {
    let { children: t, theme: n } = e,
        i = { default: rs._y, danger: rs.yk };
    return (0, s.jsx)("div", { className: i[n ?? "default"], children: t });
}
function ru(e) {
    let t = s7("safety_warning_system_message");
    if (null == e.embed || null == e.embed.fields) return null;
    let n = (0, rl.f4)(e.embed);
    return null == n
        ? null
        : (0, s.jsxs)("div", {
              className: rs.o3,
              children: [
                  (0, s.jsxs)("div", {
                      className: rs.qZ,
                      children: [
                          (0, s.jsxs)("div", {
                              className: rs.U1,
                              children: [
                                  (0, s.jsx)(rd, { iconType: n.icon }),
                                  (0, s.jsx)(p.E, { variant: "body-md/semibold", children: n.header }),
                              ],
                          }),
                          (0, s.jsx)("div", {
                              className: rs.VU,
                              children: (0, s.jsx)(p.E, {
                                  variant: "body-xs/medium",
                                  children: s4(s6(n.timestamp ?? 0), t),
                              }),
                          }),
                          (0, s.jsx)("div", {
                              className: rs.vv,
                              children: (0, s.jsx)(p.E, {
                                  variant: "body-md/normal",
                                  color: "text-muted",
                                  children: n.body,
                              }),
                          }),
                      ],
                  }),
                  (0, s.jsx)(rc, {
                      theme: n.theme,
                      children: n.ctas?.map((e) =>
                          (0, s.jsx)(
                              ro,
                              { ctaType: e, classificationId: n.classification_id, learnMoreLink: n.learn_more_link },
                              e,
                          ),
                      ),
                  }),
              ],
          });
}
var rm = n(44724),
    rh = n(227327),
    rg = n(638495),
    rp = n(821609),
    rA = n(429913),
    rf = n(976860),
    rx = n(871123),
    rI = n(439303),
    rE = n(353281),
    rv = n(832163),
    rC = n(637893),
    r_ = n(376680),
    rj = n(317560),
    rN = n(897723),
    ry = n(561573),
    rb = n(288106),
    rT = n(906383),
    rS = n(421108),
    rR = n(69236),
    rk = n(91556);
function rL(e) {
    let t,
        n,
        { applicationId: i, skuIds: l, promotion: r, analyticsLocations: a } = e,
        o =
            ((t = (0, rR.W8)()),
            (n = (0, u.bG)(
                [ry.A],
                () =>
                    (function (e) {
                        let { skuIds: t, promotion: n, getOffersForSkuId: i, hasEligibleNitro: l } = e;
                        if (
                            l ||
                            null == n ||
                            (null != n.endsAt && null == (0, rS.ZH)(n.endsAt)) ||
                            n.rewardStatus === rb.GM.CONSUMED ||
                            !(0, rT.ad)(
                                (0, rT.A)({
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
                                    t.purchaseTypes.includes(rb.QK.SELF_PURCHASE) &&
                                    t.rewardStatus !== rb.GM.CONSUMED
                                )
                                    return n;
                        return null;
                    })({
                        skuIds: l,
                        promotion: r,
                        getOffersForSkuId: (e) => ry.A.getOffersForSkuId(e),
                        hasEligibleNitro: t,
                    }),
                [l, r, t],
            )),
            (0, rS.tm)(n?.endsAt) ? null : n);
    return null == o
        ? null
        : (0, s.jsx)(rk.T, { applicationId: i, analyticsLocations: a, rewardRequirements: o.rewardRequirements });
}
var rM = n(812095),
    rP = n(240248),
    rO = n(936785),
    rD = n(879043),
    rG = n(647474),
    rU = n(943664);
function rw(e) {
    let { promotion: t } = e,
        n = (0, rD.j)(t, "storefront.headerText"),
        i = (0, rS.tm)((0, rP.uJ)(n) ? null : t?.endsAt);
    if (null == t || (0, rP.uJ)(n) || i) return null;
    let l = "nitro" === t.flavor ? tg.NitroWheelIcon : (0, rO.LZ)(t.pdp?.icon ?? null),
        a = "nitro" === t.flavor;
    return (0, s.jsx)(rG.A, {
        className: rU.vK,
        color: a ? "nitro-pink" : void 0,
        children: (0, s.jsxs)("div", {
            className: rU.Qs,
            children: [
                null != l && r.createElement(l, { size: "xs", color: "currentColor", className: rU.Kk }),
                (0, s.jsx)(p.E, { variant: "body-sm/normal", color: "currentColor", children: (0, rM.U)(n) }),
            ],
        }),
    });
}
var rB = n(661070);
function rH(e) {
    let { guildOrApplication: t, skuIds: n, destinationGuildId: i, channelId: l, messageId: a } = e,
        d = (0, rg.k)(),
        c = (0, rC._)("SocialLayerStorefrontEmbed"),
        m = "guild" === t.type ? t.guildId : void 0,
        h = "application" === t.type ? t.applicationId : void 0,
        g = (0, r_.A)({ applicationId: h, guildId: m }),
        p = g?.storefront,
        A = h ?? p?.applicationId,
        I = (0, rA.h)(A),
        E = p?.application?.name ?? I?.name ?? null,
        v = "guild" === t.type ? t.guildId : ((0, rx.n5)(A) ?? null),
        C = (0, u.yK)([ew.A], () => (null == A ? [] : n.filter((e) => ew.A.get(e)?.applicationId === A)), [n, A]),
        { analyticsLocations: _ } = (0, x.Ay)(f.A.SLAYER_STOREFRONT_EMBED),
        j = r.useMemo(() => ({ pageSection: "storefront_embed", placement: rI.Ye.MULTI_SKU_EMBED }), []),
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
                (0, rm.default)("guild" === t.type ? { guildId: t.guildId } : { applicationId: t.applicationId }));
        }, [A, E, l, i, t, a, v, C]),
        y = r.useCallback(
            (e, t) => {
                let { skuId: n, applicationId: i } = t;
                (0, rj.R)({ skuId: n, applicationId: i, isStorefront: !1, analyticsLocations: _, contextKey: d });
            },
            [_, d],
        ),
        b = r.useCallback(
            (e, t, n) => {
                if (null == A) return;
                let i = rv.A.getStorefrontState(A)?.activePage ?? 0;
                (0, rf.bG)(es.BVt.COLLECTIBLES_SHOP_GAME_SHOP(A, i, e, n));
            },
            [A],
        );
    if (!c) return null;
    if (g?.state === "loading")
        return (0, s.jsx)("div", { className: o()(rB.kL, rB.g4), children: (0, s.jsx)(tH.y, {}) });
    if (null == p || null == A || 0 === C.length) return null;
    let T = Object.values(p.promotions)[0] ?? null,
        S = (0, rx.NH)(p),
        R = p.logoAssetId ?? p.lightThemeLogoAssetId,
        k = null != R ? (0, ie.YE)(A, R, 128) : null;
    return (0, s.jsx)(rp.N, {
        theme: es.NJ8.DARK,
        children: (e) =>
            (0, s.jsxs)("div", {
                className: o()(rB.kL, e),
                children: [
                    (0, s.jsx)("div", {
                        "aria-hidden": !0,
                        className: rB.Tp,
                        children:
                            null != S &&
                            (0, s.jsx)("div", { className: rB.iL, style: { backgroundImage: `url(${S})` } }),
                    }),
                    (0, s.jsx)("div", {
                        className: rB.wx,
                        children: (0, s.jsxs)("div", {
                            className: rB.VW,
                            children: [
                                null != k && (0, s.jsx)("img", { className: rB.wm, src: k, alt: "" }),
                                (0, s.jsx)(e6.D, {
                                    className: rB.DD,
                                    variant: "heading-sm/semibold",
                                    color: "text-overlay-light",
                                    lineClamp: 1,
                                    children: p.title,
                                }),
                                (0, s.jsxs)("div", {
                                    className: rB.$s,
                                    children: [
                                        (0, s.jsx)(rL, {
                                            applicationId: A,
                                            skuIds: C,
                                            promotion: T,
                                            analyticsLocations: _,
                                        }),
                                        (0, s.jsx)(eh.$, {
                                            variant: "overlay-secondary",
                                            size: "sm",
                                            icon: eT.ShopIcon,
                                            text: K.intl.string(K.t.RSyoZu),
                                            onClick: N,
                                        }),
                                    ],
                                }),
                            ],
                        }),
                    }),
                    (0, s.jsx)(rI.E9, {
                        newValue: j,
                        children: (0, s.jsx)(rE.J, {
                            viewProductDetails: b,
                            children: (0, s.jsx)("div", {
                                className: o()(rB.Vg, { [rB.Me]: C.length % 2 == 1 }),
                                children: C.map((e, t) =>
                                    (0, s.jsx)(
                                        "div",
                                        {
                                            className: o()(rB.ux, { [rB.Xv]: 0 === t && C.length % 2 == 1 }),
                                            children: (0, s.jsx)(rN.Ay, {
                                                className: rB.Nr,
                                                skuId: e,
                                                positionInSection: t,
                                                variant: rN.s6.SMALL,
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
                    (0, s.jsx)(rw, { promotion: T }),
                ],
            }),
    });
}
var rF = n(50777),
    rV = n(288254),
    rz = n(319060),
    rK = n(812282),
    rW = n(954040),
    rY = n(951856),
    rZ = n(188645),
    rX = n(256449),
    rq = n(832628),
    rJ = n(148355),
    r$ = n(3026),
    rQ = n(862482),
    r0 = n(305866),
    r1 = n(847374),
    r2 = n(964486),
    r3 = n(235986),
    r5 = n(624793),
    r6 = n(103048),
    r4 = n(87719),
    r9 = n(725807),
    r8 = n(898578),
    r7 = n(850992),
    ae = n(203982),
    at = n(698279),
    an = n(665055),
    ai = n(844749);
function al(e) {
    (eH.default.track(es.HAw.PREMIUM_PROMOTION_OPENED, {
        location_page: null != e.guild_id ? es.liQ.GUILD_CHANNEL : es.liQ.DM_CHANNEL,
        location_section: es.JJy.STICKER_POPOUT,
    }),
        (0, r4.e)());
}
function as(e) {
    let { sticker: t, description: n } = e;
    return (0, s.jsxs)(r3.A, {
        children: [
            (0, s.jsx)(rJ.A, { sticker: t, size: 48, isInteracting: !0 }),
            (0, s.jsxs)(r3.A, {
                direction: r3.A.Direction.VERTICAL,
                justify: r3.A.Justify.CENTER,
                className: ai.bM,
                children: [
                    (0, s.jsx)(p.E, { variant: "body-md/semibold", children: (0, s.jsx)(r$.A, { children: t.name }) }),
                    null != n && (0, s.jsx)(p.E, { variant: "body-sm/normal", children: n }),
                ],
            }),
        ],
    });
}
function ar(e) {
    let { closePopout: t, sticker: n, channel: i, refreshPositionKey: l } = e,
        [a, o, d] = (0, u.yK)(
            [r8.A],
            () => [r8.A.getStickerPack(n.pack_id), !r8.A.hasLoadedStickerPacks, r8.A.isPremiumPack(n.pack_id)],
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
    (0, rX.Sr)(n.pack_id);
    let m = (0, rX.pD)(i),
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
            ...(0, n0.dI)(e),
        });
    }, [n.pack_id]),
    o || null == a)
        ? (0, s.jsx)(rZ.Y0, { className: an.v0 })
        : (0, s.jsx)(r0.l, {
              "aria-label": n.name,
              children: (0, s.jsxs)(rZ.Uq, {
                  className: an.Bm,
                  children: [
                      (0, s.jsx)(e6.D, { variant: "heading-sm/semibold", children: n.name }),
                      (0, s.jsx)(p.E, {
                          variant: "body-sm/normal",
                          children: d
                              ? K.intl.format(K.t.auckXz, { stickerPackName: a.name })
                              : K.intl.format(K.t.OzB6e3, { stickerPackName: a.name }),
                      }),
                      (0, s.jsx)("ul", {
                          className: an.pQ,
                          children: c.map((e) => (0, s.jsx)(rJ.A, { isInteracting: !0, size: 80, sticker: e }, e.id)),
                      }),
                      d &&
                          (0, s.jsx)("div", {
                              className: an.j0,
                              children: (0, s.jsx)(
                                  eh.$,
                                  {
                                      variant: "secondary",
                                      size: "sm",
                                      text: K.intl.string(K.t.GPy3Ar),
                                      autoFocus: !0,
                                      onClick: function () {
                                          null != a &&
                                              (d &&
                                                  (function (e) {
                                                      let { stickerPack: t, stickerPickerCategories: n } = e;
                                                      ae._.dispatchToLastSubscribed(es.jej.OPEN_EXPRESSION_PICKER, {
                                                          activeView: at.kx.STICKER,
                                                      });
                                                      let i = n.findIndex((e) => e.id === t.id);
                                                      -1 !== i && r7.bM.setActiveCategoryIndex(i);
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
function aa(e) {
    let t,
        { sticker: n, channel: i, closePopout: l, refreshPositionKey: a } = e,
        [d, c] = r.useState(null),
        [m, h] = r.useState(!1),
        g = O.default.getCurrentUser(),
        A = tq.Ay.canUseCustomStickersEverywhere(g),
        f = (0, u.bG)([n9.A], () => n9.A.getGuild(n.guild_id)),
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
        { current: j } = r.useRef({ guild_id: i.getGuildId(), ...(0, n0.dI)(i) }),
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
                        n8.Bo.get({ url: es.Rsh.STICKER_GUILD_DATA(t), oldFormErrors: !0, rejectWithError: !0 })
                            .then((e) => (e?.body != null ? (0, iw.jE)(e.body) : null))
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
                  ? K.intl.string(K.t.fZ0DiG)
                  : K.intl.string(K.t["1f6D9m"])
              : T
                ? K.intl.string(K.t.yHmoR9)
                : K.intl.string(K.t.vZaScH))
        : x
          ? ((t = b ? K.intl.string(K.t.jNphpt) : K.intl.string(K.t.lyD5ZW)),
            (S = !0),
            (R = "Custom Sticker Popout (Upsell)"))
          : T
            ? ((t = K.intl.string(K.t.IuXYch)), (S = !0), (R = "Custom Sticker Popout (Upsell)"))
            : ((t = K.intl.format(K.t.hGWuxU, {
                  openPremiumSettings: () => {
                      (al(i), l());
                  },
              })),
              (R = "Custom Sticker Popout (Soft Upsell)"));
    let k = !S && !x && T && A;
    return (r.useEffect(() => {
        let { refreshPositionKey: e } = y.current;
        e();
    }, [m, d]),
    (0, r2.Ay)(() => {
        eH.default.track(es.HAw.OPEN_POPOUT, { type: R, ...j });
    }),
    m)
        ? (0, s.jsx)(r0.l, {
              "aria-label": n.name,
              children: (0, s.jsxs)(rZ.Uq, {
                  className: ai.Bm,
                  children: [
                      (function () {
                          async function e() {
                              if (null == d || x) return;
                              l();
                              let e = d.id;
                              try {
                                  (await iG.A.joinGuild(e), iG.A.transitionToGuildSync(e));
                              } catch {}
                          }
                          return (0, s.jsxs)("div", {
                              className: ai.gH,
                              children: [
                                  (0, s.jsx)(as, { description: t, sticker: n }),
                                  S &&
                                      (0, s.jsx)(r9.A, {
                                          className: ai.lI,
                                          subscriptionTier: nb.pe.TIER_2,
                                          size: rQ.$n.Sizes.SMALL,
                                          fullWidth: !0,
                                          textOptions: { textOverride: K.intl.string(K.t["gl/XHJ"]) },
                                          onSubscribeModalClose: (t) => (t ? e() : l()),
                                          postSuccessGuild: x || null == d ? void 0 : d,
                                          premiumModalAnalyticsLocation: _,
                                      }),
                                  k &&
                                      (0, s.jsx)("div", {
                                          "data-button-hoisted-classname-wrapper": !0,
                                          className: ai.lI,
                                          children: (0, s.jsx)(eh.$, {
                                              variant: "primary",
                                              size: "sm",
                                              text: K.intl.string(K.t.riu2R5),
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
                                  t = null != d ? r5.GO.createFromDiscoverableGuild(d) : r5.GO.createFromGuildRecord(f);
                              return (0, s.jsxs)("div", {
                                  className: ai.tl,
                                  children: [
                                      (0, s.jsx)(p.E, {
                                          variant: "body-sm/normal",
                                          color: "text-subtle",
                                          className: ai.YW,
                                          children: x ? K.intl.string(K.t.kx6pEG) : K.intl.string(K.t.pDE7Gb),
                                      }),
                                      (0, s.jsx)(r6.G7, {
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
                                                      className: ai.wK,
                                                      children: (0, s.jsxs)(r3.A, {
                                                          children: [
                                                              (0, s.jsx)(p.E, {
                                                                  className: ai.__invalid_showMoreEmojisLabel,
                                                                  variant: "body-xs/normal",
                                                                  color: "none",
                                                                  children: K.intl.string(K.t.vtH5hn),
                                                              }),
                                                              (0, s.jsx)(r1.ChevronSmallDownIcon, {
                                                                  size: "md",
                                                                  color: "currentColor",
                                                                  className: o()(ai.ZB, { [ai.cP]: !I }),
                                                              }),
                                                          ],
                                                      }),
                                                  }),
                                                  I &&
                                                      (0, s.jsx)(r3.A, {
                                                          wrap: r3.A.Wrap.WRAP,
                                                          align: r3.A.Align.START,
                                                          justify: r3.A.Justify.START,
                                                          className: ai.LX,
                                                          children: e.map((e) =>
                                                              (0, s.jsx)(
                                                                  tw.m,
                                                                  {
                                                                      text: e.name,
                                                                      ...rZ.Uk,
                                                                      children: (0, s.jsx)(
                                                                          "div",
                                                                          {
                                                                              className: o()(ai.Th, {
                                                                                  [an.vT]: null != v && v !== e.id,
                                                                              }),
                                                                              onMouseEnter: () => {
                                                                                  C(e.id);
                                                                              },
                                                                              onMouseLeave: () => {
                                                                                  C(null);
                                                                              },
                                                                              children: (0, s.jsx)(rJ.A, {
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
        : (0, s.jsx)(rZ.Y0, { className: an.v0 });
}
function ao(e) {
    let { channel: t, closePopout: n, sticker: i } = e;
    return (0, s.jsx)(r0.l, {
        "aria-label": i.name,
        children: (0, s.jsx)(rZ.Uq, {
            className: an.Bm,
            children: (0, s.jsx)(as, {
                sticker: i,
                description: K.intl.format(K.t.hGWuxU, {
                    openPremiumSettings: () => {
                        (n(), al(t));
                    },
                }),
            }),
        }),
    });
}
let ad = function (e) {
    let { renderableSticker: t, channel: n, closePopout: i, refreshPositionKey: l } = e,
        [r, a] = (0, rX.Zq)(t, !0);
    return null != r && (0, sS.FD)(r)
        ? (0, s.jsx)(ar, { sticker: r, closePopout: i, channel: n, refreshPositionKey: l })
        : null != r && (0, sS.Xw)(r)
          ? (0, s.jsx)(aa, { sticker: r, channel: n, closePopout: i, refreshPositionKey: l })
          : a
            ? (0, s.jsx)(ao, { channel: n, closePopout: i, sticker: t })
            : (0, s.jsx)(rZ.Y0, {});
};
var ac = n(751686);
let au = (0, rP.xI)(rz.A.STICKERS_CONSTANTS_STICKER_DIMENSION),
    am = (e) => {
        let { renderableSticker: t, channel: n, isInteracting: i } = e,
            l = r.useRef(null),
            [a, o] = r.useState(!0),
            [d, c] = r.useState(String(Date.now())),
            [u] = (0, rX.Zq)(t, i),
            { analyticsLocations: m } = (0, x.Ay)(f.A.STICKER_MESSAGE),
            h = (0, s.jsxs)("span", {
                className: ac.Zl,
                children: [
                    (0, s.jsx)(rK.StickerSmallIcon, { size: "xs", color: "currentColor", className: ac.lA }),
                    (u ?? t).name,
                ],
            });
        return (0, s.jsx)(x.f5, {
            value: m,
            children: (0, s.jsx)("div", {
                className: ac.be,
                children: (0, s.jsx)(rW.Y, {
                    align: "center",
                    animation: rW.Y.Animation.TRANSLATE,
                    positionKey: d,
                    onRequestClose: () => {
                        o(!0);
                    },
                    renderPopout: (e) =>
                        (0, s.jsx)(ad, {
                            ...e,
                            renderableSticker: t,
                            channel: n,
                            refreshPositionKey: () => c(String(Date.now())),
                        }),
                    targetElementRef: l,
                    children: (e) => {
                        let { onClick: n } = e;
                        return (0, s.jsx)(tw.m, {
                            ...rZ.Uk,
                            shouldShow: a,
                            __unsupportedReactNodeAsText: (0, rY.yR)(h),
                            "aria-label": !1,
                            onTooltipShow: () => {
                                var e;
                                null != (e = u) &&
                                    n0.Ay.trackWithMetadata(es.HAw.EXPRESSION_TOOLTIP_VIEWED, {
                                        type: nb.e.STICKER_IN_MESSAGE_HOVER,
                                        expression_id: e.id,
                                        expression_name: e.name,
                                        is_animated: (0, rq.Tw)(e.format_type),
                                        is_custom: (0, rq.zN)(e.type),
                                    });
                            },
                            children: (0, s.jsx)(eL.D, {
                                innerRef: l,
                                className: ac.q7,
                                onClick: (e) => {
                                    (o(!a), n(e));
                                },
                                tag: "span",
                                children: (0, s.jsx)(rJ.A, { isInteracting: i, size: au, sticker: u ?? t }),
                            }),
                        });
                    },
                }),
            }),
        });
    };
var ah = n(406704),
    ag = n(531142),
    ap = n(140735),
    aA = n(442433),
    af = n(143413),
    ax = n(321045),
    aI = n(456874),
    aE = n(707539),
    av = n(80682),
    aC = n(448368),
    a_ = n(943220);
n(838541);
let aj = { formatInline: !0, allowLinks: !0 };
function aN(e) {
    let { message: t, channel: n } = e,
        { isBlocked: i, isIgnored: l } = (0, u.cf)(
            [M.A],
            () => ({ isBlocked: M.A.isBlockedForMessage(t), isIgnored: M.A.isIgnoredForMessage(t) }),
            [t],
        ),
        a = r.useMemo(() => ({ [n.guild_id]: [t.author.id] }), [n.guild_id, t.author.id]);
    (0, av.Eq)(a, "ThreadMessageAccessoryMessage");
    let { content: o } = (0, iS.A)(t, aj),
        d = null != t.content && "" !== t.content ? o : null,
        c = (0, rV.IL)(n);
    return (0, s.jsxs)("div", {
        className: sZ.up,
        children: [
            (0, s.jsx)("img", { alt: "", src: t.author.getAvatarURL(n.guild_id, 16), className: sZ.FJ }),
            (0, s.jsx)(a_.A, { message: t, channel: n, compact: !0 }),
            (0, s.jsx)("div", {
                className: sZ.Au,
                children: c
                    ? (0, s.jsx)("span", { className: sZ.dp, children: K.intl.string(K.t["5uaI/7"]) })
                    : (function (e, t, n, i) {
                          let {
                              contentPlaceholder: l,
                              renderedContent: r,
                              leadingIcon: a,
                              trailingIcon: o,
                          } = (0, aC.o)(e, t, n, i, sZ.tP, {
                              trailingIconClass: sZ._v,
                              leadingIconClass: sZ.a5,
                              iconSize: 20,
                          });
                          return (0, s.jsxs)(s.Fragment, {
                              children: [a, r ?? (0, s.jsx)("span", { className: sZ.dp, children: l }), o],
                          });
                      })(t, d, i, l),
            }),
        ],
    });
}
var ay = n(747926),
    ab = n(650583),
    aT = n(77462);
function aS(e) {
    let { message: t, compact: n } = e,
        i = (0, u.bG)([L.A], () => L.A.getChannel(iM.default.castMessageIdAsChannelId(t.id)));
    return null == i ? null : (0, s.jsx)(aR, { channel: i, compact: n, isSystemMessage: (0, af.A)(t) });
}
function aR(e) {
    var t;
    let i,
        l,
        r,
        { channel: a, compact: d, isSystemMessage: c } = e,
        m = (0, ik.Ay)(a),
        h = (0, u.bG)([aI.A], () => aI.A.getCount(a.id)),
        g =
            ((t = a),
            (i = (0, u.bG)([aI.A], () => aI.A.getMostRecentMessage(t.id))),
            (l = (0, u.bG)([aI.A], () => aI.A.getCount(t.id))),
            (r = (0, aE.JO)(t)),
            t.threadMetadata?.archived
                ? K.intl.string(K.t.ZTo4HS)
                : null == l || 0 === l
                  ? K.intl.string(K.t.HYtNyE)
                  : null == i
                    ? (0, s.jsxs)(s.Fragment, {
                          children: [
                              (0, s.jsx)("span", { children: K.intl.string(K.t.ZTo4HS) }),
                              (0, s.jsx)("span", { className: aT.vE, children: (0, aE.aK)(r) }),
                          ],
                      })
                    : (0, s.jsxs)(s.Fragment, {
                          children: [
                              (0, s.jsx)(aN, { message: i, channel: t }),
                              (0, s.jsx)("span", { className: aT.vE, children: (0, aE.aK)(r) }),
                          ],
                      })),
        A = null != h && h > 0;
    return (0, s.jsxs)(s.Fragment, {
        children: [
            (0, s.jsx)("div", { className: o()(aT.GI, { [aT.E]: !d, [aT.E_]: c }) }),
            (0, s.jsx)(eL.D, {
                onClick: function (e) {
                    (e.stopPropagation(), (0, ay.JA)(a, e.shiftKey));
                },
                onKeyDown: function (e) {
                    e.stopPropagation();
                    let t = !e.altKey && !e.ctrlKey && !e.metaKey && !e.shiftKey,
                        n = e.shiftKey && !(e.altKey || e.ctrlKey || e.metaKey);
                    (e.key === ab.dh.SPACE || e.key === ab.dh.ENTER) &&
                        (e.preventDefault(), (t || n) && (0, ay.JA)(a, n));
                },
                onContextMenu: function (e) {
                    (0, aA.L3)(e, async () => {
                        let { default: e } = await Promise.all([
                            n.e(926132),
                            n.e(391763),
                            n.e(491001),
                            n.e(375441),
                            n.e(603998),
                            n.e(947502),
                            n.e(691671),
                            n.e(343266),
                            n.e(965789),
                            n.e(319390),
                            n.e(412255),
                            n.e(63340),
                            n.e(896804),
                            n.e(421060),
                            n.e(699011),
                            n.e(275289),
                            n.e(697367),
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
                "aria-roledescription": K.intl.string(K.t["8ipxiY"]),
                className: o()(aT.kL, { [aT.og]: c }),
                children: (0, s.jsxs)(ag.R, {
                    children: [
                        (0, s.jsxs)("div", {
                            className: aT.kq,
                            children: [
                                (0, s.jsx)(ap.A, { children: K.intl.string(K.t["7Xm5QI"]) }),
                                (0, s.jsx)(p.E, {
                                    variant: "body-sm/semibold",
                                    color: "text-strong",
                                    tag: "span",
                                    className: aT.UU,
                                    children: m,
                                }),
                                (0, s.jsx)("span", {
                                    className: aT.lO,
                                    "aria-hidden": !A,
                                    children: (0, ax.ub)(h, a.id),
                                }),
                            ],
                        }),
                        (0, s.jsx)(p.E, {
                            variant: "body-sm/normal",
                            "aria-hidden": !0,
                            lineClamp: 1,
                            color: "text-default",
                            className: aT.sb,
                            children: g,
                        }),
                    ],
                }),
            }),
        ],
    });
}
var ak = n(851767),
    aL = n(215530),
    aM = n(562153),
    aP = n(183555),
    aO = n(527212),
    aD = n(391210),
    aG = n(249790),
    aU = n(254828),
    aw = n(783123),
    aB = n(213994),
    aH = n(753504);
function aF(e) {
    let { userId: t, guildId: n, channelId: i, messageId: l, onReveal: r } = e,
        a = (0, u.bG)([O.default], () => O.default.getUser(t)),
        o = (0, u.bG)([M.A], () => M.A.isBlocked(t)),
        d = aM.Ay.useName(n, i, a),
        c = (0, aO.Ay)(t, n),
        [m, h] = (0, aD.A)(),
        { analyticsLocations: g } = (0, x.Ay)(o ? f.A.BLOCKED_PROFILE_EMBED : f.A.IGNORED_PROFILE_EMBED),
        A = (0, aP.pb)({ layout: "EMBED", userId: t, guildId: n, channelId: i, messageId: l });
    return null == a
        ? null
        : (0, s.jsx)(x.f5, {
              value: g,
              children: (0, s.jsx)(aP.of, {
                  value: A,
                  fetchStartedAt: c?.fetchStartedAt,
                  fetchEndedAt: c?.fetchEndedAt,
                  isLoaded: c?.isLoaded === !0 && m,
                  children: (0, s.jsx)(aB.A, {
                      user: a,
                      displayProfile: null,
                      size: "sm",
                      className: aH.k,
                      containerRef: h,
                      headingText: K.intl.formatToPlainString(K.t["8yRya1"], { name: d }),
                      children: (0, s.jsxs)(iY.B, {
                          align: "center",
                          gap: 16,
                          children: [
                              (0, s.jsxs)(iY.B, {
                                  align: "center",
                                  gap: 8,
                                  children: [
                                      (0, s.jsx)(aG.A, { user: a, guildId: n }),
                                      (0, s.jsx)(e6.D, {
                                          variant: "heading-lg/semibold",
                                          children: K.intl.string(K.t.b33pLD),
                                      }),
                                      (0, s.jsx)(p.E, {
                                          variant: "body-sm/medium",
                                          children: K.intl.format(o ? K.t["8F+WNz"] : K.t["/cZp5s"], { username: d }),
                                      }),
                                  ],
                              }),
                              (0, s.jsxs)(iY.B, {
                                  align: "center",
                                  gap: 8,
                                  children: [
                                      (0, s.jsx)(aw.A, { isBlocked: o, onClick: r }),
                                      (0, s.jsx)(aU.A, { userId: t, onClick: r }),
                                  ],
                              }),
                          ],
                      }),
                  }),
              }),
          });
}
var aV = n(702422),
    az = (((i = {}).NO_USER_RECORD = "NO_USER_RECORD"), (i.RENDER_ERROR = "RENDER_ERROR"), i);
function aK(e) {
    let { userId: t, reason: n, guildId: i, channelId: l, errorStatus: s } = e;
    n0.Ay.trackWithMetadata(es.HAw.USER_PROFILE_EMBED_RENDER_FAILED, {
        linked_user_id: t,
        failure_reason: n,
        error_status: s,
        guild_id: i ?? void 0,
        channel_id: l ?? void 0,
    });
}
function aW(e) {
    let { userId: t, guildId: n, channelId: i, messageId: l } = e,
        [a, o] = (0, aL.A)(t),
        d = r.useRef(!1),
        c = (0, u.bG)(
            [O.default, ak.A],
            () => {
                if (ak.A.isFetchingProfile(t, n ?? void 0) || null != O.default.getUser(t)) return null;
                let e = ak.A.getUserProfile(t);
                return (e?.fetchEndedAt ?? 0) > 0 ? az.NO_USER_RECORD : null;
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
                aK({
                    userId: t,
                    reason: c,
                    guildId: n,
                    channelId: i,
                    errorStatus: ak.A.getUserProfile(t)?.fetchError?.status,
                }));
        }, [c, t, n, i]));
    let h = r.useCallback((e) => {
            null != e && d.current && ((d.current = !1), e.focus());
        }, []),
        g = r.useCallback(() => {
            ((d.current = !0), o());
        }, [o]);
    return a
        ? (0, s.jsx)(aF, { userId: t, guildId: n, channelId: i, messageId: l, onReveal: g })
        : (0, s.jsx)(aV.G, { userId: t, guildId: n, channelId: i, messageId: l, headingRef: h });
}
class aY extends r.Component {
    state = { hasError: !1 };
    static getDerivedStateFromError() {
        return { hasError: !0 };
    }
    componentDidCatch(e) {
        (ni.A.captureException(e),
            aK({
                userId: this.props.userId,
                reason: az.RENDER_ERROR,
                guildId: this.props.guildId,
                channelId: this.props.channelId,
            }));
    }
    render() {
        return this.state.hasError ? null : this.props.children;
    }
}
function aZ(e) {
    let { userId: t, guildId: n, channelId: i, messageId: l } = e;
    return (0, s.jsx)(aY, {
        userId: t,
        guildId: n,
        channelId: i,
        children: (0, s.jsx)(aW, { userId: t, guildId: n, channelId: i, messageId: l }),
    });
}
var aX = n(383233),
    aq = n(834942),
    aJ = n(644447),
    a$ = n(659674),
    aQ = n(998218),
    a0 = n(320889),
    a1 = n(294520),
    a2 = n(432005),
    a3 = n(697470),
    a5 = n(863439),
    a6 = n(707985),
    a4 = n(597798),
    a9 = n(265422),
    a8 = n(877126);
function a7(e) {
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
                (0, a9.i)(t.id, n.id),
                a4.default.selectVoiceChannel(n.id));
        }, [i, t, n, l, a]),
        d = (0, s.jsx)(i0.A.Channel, { channel: n });
    return (0, s.jsx)(i0.A, {
        children: (0, s.jsxs)(i0.A.Body, {
            children: [
                (0, s.jsxs)("div", {
                    className: l5.iH,
                    children: [
                        (0, s.jsx)(i0.A.Icon, { guild: t }),
                        (0, s.jsx)(i0.A.Info, {
                            title: d,
                            onClick: o,
                            children: (0, s.jsxs)("span", {
                                className: l5.FA,
                                children: [
                                    K.intl.format(K.t["2wimj5"], { guildName: t.name }),
                                    (0, s.jsx)("span", {
                                        className: l5.E3,
                                        children: (0, s.jsx)(a8.A, { guild: t, isBannerVisible: !1 }),
                                    }),
                                ],
                            }),
                        }),
                    ],
                }),
                (0, s.jsx)("div", {
                    className: l5.UD,
                    children: (0, s.jsx)(eh.$, {
                        fullWidth: !0,
                        onClick: o,
                        variant: "active",
                        text: n.isGuildStageVoice() ? K.intl.string(K.t["7vb2cc"]) : K.intl.string(K.t["96ANUN"]),
                    }),
                }),
            ],
        }),
    });
}
function oe(e) {
    let { code: t, message: n } = e,
        [i, l] = t.split("/"),
        r = L.A.getChannel(l),
        a = n9.A.getGuild(i);
    return null != r && r.isGuildVocal() && null != a && te.A.can(es.xBc.VIEW_CHANNEL, r) && te.A.can(es.xBc.CONNECT, r)
        ? (0, s.jsx)(a7, { guild: a, channel: r, message: n })
        : null;
}
var ot = n(789645),
    on = n(911408),
    oi = n(953756),
    ol = n(564107),
    os = n(216763),
    or = n(359886);
function oa(e) {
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
        [m, h] = (0, oi.zn)();
    return 0 === t.length
        ? null
        : (0, s.jsx)(ol.N, {
              gifAutoPlay: i,
              getGifFavButton: l,
              getOnMediaItemContextMenu: r,
              shouldHideMediaOptions: a,
              enabledContentHarmTypeFlags: d,
              children: (0, s.jsx)(on.f5, {
                  message: n,
                  shouldDisableInteractiveComponents: !0,
                  children: (0, s.jsx)(oi.O7.Root, {
                      containerInnerWidth: h,
                      children: (0, s.jsx)("div", {
                          style: { width: "100%" },
                          ref: m,
                          children: (0, s.jsx)(oi.O7.AutoMeasuredNestedContainer, {
                              children: (e) =>
                                  (0, s.jsxs)("div", {
                                      ref: e,
                                      "aria-hidden": u,
                                      className: o()(os.O0, or.k, or.z, { [os.dK]: u }),
                                      children: [
                                          null != c &&
                                              (0, s.jsx)(eL.D, {
                                                  focusProps: { offset: { bottom: 4 } },
                                                  className: os.PP,
                                                  onClick: c,
                                                  "aria-label": K.intl.string(K.t.GT3fNz),
                                                  children: (0, s.jsx)(ot.XSmallIcon, {
                                                      size: "xs",
                                                      color: "currentColor",
                                                  }),
                                              }),
                                          (0, se.fD)(t),
                                      ],
                                  }),
                          }),
                      }),
                  }),
              }),
          });
}
var oo = n(451988),
    od = n(261958),
    oc = n(212245),
    ou = n(775602),
    om = n(211449),
    oh = n(550151),
    og = n(392054),
    op = n(853390),
    oA = n(290863),
    of = n(811024),
    ox = n(487887),
    oI = n(555375);
let oE = r.memo((e) => {
    let { start: t } = e,
        [n, i] = r.useState(0),
        l = (0, sI.j)(),
        s = (0, u.bG)([ou.Ay], () => ou.Ay.useReducedMotion),
        a = !1 === l || s;
    return (
        r.useEffect(() => {
            let e = new oo.IX();
            return (
                e.start(a ? 15 * np.A.Millis.SECOND : np.A.Millis.SECOND, () => {
                    i((new Date().getTime() - t) / np.A.Millis.SECOND);
                }),
                () => e.stop()
            );
        }, [a, t]),
        (0, op.fU)(n)
    );
});
oE.displayName = "ActivityRuntimeCounter";
let ov = r.memo(function (e) {
    let t,
        { application: n, channelId: i, guildId: l, message: a } = e,
        { analyticsLocations: d } = (0, x.Ay)(f.A.ACTIVITY_INSTANCE_EMBED),
        c = (0, oc.p)(),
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
            [O.default],
            () =>
                Array.from(v ?? [])
                    .map((e) => O.default.getUser(e))
                    .filter(lj.Vq),
            [v],
        ),
        _ = (0, u.bG)(
            [oA.A],
            () => {
                if (null == v) return null;
                for (let e of v) {
                    let t = oA.A.findActivity(e, (e) => e.application_id === n.id);
                    if (null != t) return t;
                }
                return null;
            },
            [n.id, v],
        ),
        j = _?.details,
        y = r.useMemo(() => {
            let e = new lF.Ay(n);
            return (null == e.embeddedActivityConfig && (e.embeddedActivityConfig = ox.Gl), e);
        }, [n]),
        b = (0, oh.vG)({ userId: g, channelId: i, application: y }),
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
                                text: s ? K.intl.string(K.t.RscU7I) : K.intl.string(K.t.sqe0hj),
                                tooltip: void 0,
                            },
                            a = (0, of.pE)(l);
                        if (null != t && null != i && t.launchId === i.launchId)
                            return { ...r, disabled: !0, text: K.intl.string(K.t.DPfdsq), tooltip: void 0 };
                        if (s) return { ...r, disabled: !a, tooltip: a ? void 0 : K.intl.string(K.t.f41E1g) };
                        if (null != n && n !== oh.Gy.CAN_JOIN) {
                            let e;
                            switch (n) {
                                case oh.Gy.NO_USE_EMBEDDED_ACTIVITIES_PERMISSION:
                                    e = K.intl.string(K.t.hHGrWz);
                                    break;
                                case oh.Gy.ACTIVITY_AGE_GATED:
                                    e = K.intl.string(K.t["4WuFRE"]);
                                    break;
                                case oh.Gy.CHANNEL_CONTENT_GATED:
                                    e = K.intl.string(K.t.pKLV22);
                                    break;
                                case oh.Gy.ACTIVITIES_FEATURE_NOT_ENABLED_FOR_OS:
                                    e = K.intl.string(K.t.uGDCcw);
                                    break;
                                case oh.Gy.ACTIVITY_NOT_SUPPORTED_ON_OS:
                                    e = K.intl.string(K.t.UXoQTp);
                                    break;
                                case oh.Gy.CHANNEL_FULL:
                                    e = K.intl.string(K.t.rZfiNq);
                                    break;
                                case oh.Gy.NO_CHANNEL_CONNECT_PERMISSION:
                                    e = K.intl.string(K.t.w5SAps);
                                    break;
                                case oh.Gy.NO_CHANNEL:
                                case oh.Gy.NO_GUILD:
                                case oh.Gy.NO_USER:
                                case oh.Gy.IS_AFK_CHANNEL:
                                    e = K.intl.string(K.t.Etp6uI);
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
        P = S.disabled ? K.intl.string(K.t.JBnc7N) : K.intl.string(K.t.cX9uLZ),
        G = (0, J.F)(y, () => {
            eH.default.track(es.HAw.ACTIVITY_INSTANCE_EMBED_CLICKED, {
                application_id: n.id,
                channel_id: i,
                channel_type: m?.type,
                cta: "View",
            });
        }),
        U = D.Ay.getApplicationIconURL({ id: n.id, icon: n.icon, bot: n.bot });
    S.disabled && (t = S.tooltip);
    let z = C.length,
        W = _?.timestamps?.start ?? _?.created_at,
        X = (function (e) {
            let { activity: t, activityUsersCount: n } = e;
            switch (t?.type) {
                case B.$.STREAMING:
                    return { text: K.intl.formatToPlainString(K.t.tyCw2q, { count: n }), Icon: H.ScreenStreamIcon };
                case B.$.LISTENING:
                    return { text: K.intl.formatToPlainString(K.t["2l8yka"], { count: n }), Icon: F.MusicIcon };
                default:
                    return { text: K.intl.formatToPlainString(K.t.yJj035, { count: n }), Icon: V.GameControllerIcon };
            }
        })({ activity: _, activityUsersCount: z }),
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
                                  commandOrigin: og.iw.ACTIVITY_INSTANCE_EMBED,
                              })
                            : await (0, om.A)({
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
        header: K.intl.string(K.t.pkq6Vq),
        title: n.name,
        iconSrc: U,
        info: (0, s.jsx)("div", {
            className: oI.QR,
            children: T
                ? (0, s.jsx)(p.E, { variant: "body-xs/medium", color: "none", children: P })
                : (0, s.jsxs)(s.Fragment, {
                      children: [
                          null != j &&
                              (0, s.jsxs)("div", {
                                  className: oI.oL,
                                  children: [
                                      null != W &&
                                          (0, s.jsxs)("div", {
                                              className: oI.DT,
                                              children: [
                                                  (0, s.jsx)("div", {
                                                      className: oI.y9,
                                                      children: (0, s.jsx)(X.Icon, {
                                                          size: "xxs",
                                                          color: "currentColor",
                                                      }),
                                                  }),
                                                  (0, s.jsx)(p.E, {
                                                      variant: "body-xs/medium",
                                                      color: "none",
                                                      children: (0, s.jsx)(oE, { start: W }),
                                                  }),
                                              ],
                                          }),
                                      (0, s.jsxs)("div", {
                                          className: o()(oI.DT, oI.PK),
                                          children: [
                                              (0, s.jsx)("div", {
                                                  children: (0, s.jsx)(od.PaperIcon, {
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
                          z > 0 && (0, s.jsx)(Y, { activityUsers: C, guildId: l, activityText: X.text }),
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
var oC = n(376767),
    o_ = n(439401),
    oj = n(657044),
    oN = n(597770),
    oy = n(863574),
    ob = n(707606),
    oT = n(456412),
    oS = n(86379),
    oR = n(242874),
    ok = n(153626);
let oL = (0, s9.mj)({
    name: "2026-10-dm-gift-back-button",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
});
var oM = n(620301),
    oP = n(499454),
    oO = n(635676),
    oD = n(928550),
    oG = n(30793),
    oU = n(189081);
function ow(e) {
    let { color: t = "currentColor", foreground: n, ...i } = e;
    return (0, s.jsx)("svg", {
        ...(0, lQ.A)(i),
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
var oB = n(292702),
    oH = n(45938),
    oF = n(615396),
    oV = n(427262),
    oz = n(561028),
    oK = n(820284),
    oW = n(674378),
    oY = n(598429),
    oZ = n(979604);
function oX(e) {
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
        A = (0, u.bG)([oU.A], () => oU.A.getActiveLibraryApplication(t.id)),
        f = null != A ? A.sku.id : null,
        x = null != f ? f : t.primarySkuId,
        I = (0, u.bG)([ew.A], () => null != x && !ew.A.didFetchingSkuFail(x));
    return null != A && (0, oW.XZ)(A)
        ? (0, s.jsx)(oZ.A, { ...p, playButtonVariant: l, libraryApplication: A, source: m })
        : I
          ? (0, s.jsx)("div", { children: "deprecated!" })
          : (0, s.jsx)(oY.A, { ...p, variant: l, hideNotLaunchable: a, applicationId: t.id });
}
function oq(e) {
    let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
        n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
    if (!e.available) return K.intl.string(K.t.RWouSQ);
    if (e.premium && !n) return K.intl.string(K.t["QGUSz/"]);
    let i = e.getPrice(null, t);
    if (null != i)
        if (i.amount > 0) return (0, tJ.$g)(i.amount, i.currency);
        else return K.intl.string(K.t.QQsaCc);
    return K.intl.string(K.t.RWouSQ);
}
var oJ = n(176140),
    o$ =
        (((l = o$ || {})[(l.DIRECTORY_HERO = 1)] = "DIRECTORY_HERO"),
        (l[(l.DIRECTORY_TILE = 2)] = "DIRECTORY_TILE"),
        (l[(l.DIRECTORY_SEARCH = 3)] = "DIRECTORY_SEARCH"),
        (l[(l.LISTING = 4)] = "LISTING"),
        (l[(l.EMBED = 5)] = "EMBED"),
        l);
function oQ(e) {
    let { className: t } = e;
    return (0, s.jsxs)("div", {
        className: o()(oJ.nM, t),
        children: [
            (0, s.jsx)(oj.InventoryIcon, { size: "md", color: "currentColor", className: oJ.Kk }),
            K.intl.string(K.t["7eicAO"]),
        ],
    });
}
function o0(e) {
    let { sku: t, className: n } = e;
    return (0, s.jsxs)("div", {
        className: o()(oJ.nM, n),
        children: [(0, s.jsx)(tg.NitroWheelIcon, { size: "md", color: "currentColor", className: oJ.Kk }), oq(t)],
    });
}
function o1(e) {
    let { sku: t, className: n } = e;
    return (0, s.jsx)("div", { className: o()(oJ.EQ, n), children: t.getDisplaySalePercentage() });
}
function o2(e) {
    let { sku: t, className: n } = e;
    return (0, s.jsx)("div", { className: o()(oJ.I8, n), children: oq(t, !1) });
}
function o3(e) {
    let { sku: t, className: n } = e;
    return (0, s.jsx)("div", { className: n, children: oq(t) });
}
function o5(e) {
    let { sku: t, className: n } = e;
    return (0, s.jsxs)("div", {
        className: o()(oJ.nM, n),
        children: [(0, s.jsx)(o1, { sku: t }), (0, s.jsx)(o2, { sku: t }), (0, s.jsx)(o3, { sku: t })],
    });
}
function o6(e) {
    let { className: t } = e;
    return (0, s.jsx)("div", { className: t, children: K.intl.string(K.t.QQsaCc) });
}
class o4 extends r.PureComponent {
    static Types = o$;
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
                return (0, s.jsx)(o6, { className: o()(t, n) });
            case 1:
                return (0, s.jsx)(oQ, { className: o()(t, n) });
            case 3:
                return (0, s.jsx)(o0, { sku: i, className: o()(t, n) });
            case 2:
                return (0, s.jsx)(o5, { sku: i, className: o()(t, n) });
            default:
                return (0, s.jsx)(o3, { className: o()(t, n), sku: i });
        }
    }
    renderDirectoryHero(e) {
        let { className: t, sku: n } = this.props;
        switch (e) {
            case 5:
                return (0, s.jsx)(o6, { className: t });
            case 3:
                return (0, s.jsx)(o0, { sku: n, className: o()(oJ.OB, t) });
            case 2:
                return (0, s.jsx)(o5, { sku: n, className: o()(oJ.dk, t) });
            default:
                return (0, s.jsx)(o3, { className: o()(oJ.dk, t), sku: n });
        }
    }
    renderListing(e) {
        let t,
            { className: n, sku: i } = this.props;
        switch (e) {
            case 5:
                t = (0, s.jsx)(o6, {});
                break;
            case 2:
                t = (0, s.jsxs)(r.Fragment, {
                    children: [
                        (0, s.jsxs)("div", {
                            className: oJ.nM,
                            children: [(0, s.jsx)(o3, { sku: i }), (0, s.jsx)(o1, { sku: i })],
                        }),
                        (0, s.jsx)(o2, { sku: i }),
                    ],
                });
                break;
            default:
                t = (0, s.jsx)(o3, { sku: i });
        }
        return (0, s.jsx)("div", { className: o()(oJ.IH, n), children: t });
    }
    render() {
        let e = this.getState();
        if (null == e) return null;
        switch (this.props.type) {
            case 1:
                return this.renderDirectoryHero(e);
            case 2:
                return this.renderGeneric(e, oJ.Pl);
            case 3:
                return this.renderGeneric(e, oJ.jh);
            case 4:
                return this.renderListing(e);
            case 5:
                return this.renderGeneric(e, oJ.bk);
            default:
                throw Error("Invalid Price Unit Type");
        }
    }
}
var o9 = n(301568);
let o8 = {
    [es.uje.WINDOWS]: {
        icon: function (e) {
            let { width: t = 24, height: n = 24, color: i = "currentColor", foreground: l, ...r } = e;
            return (0, s.jsx)("svg", {
                ...(0, lQ.A)(r),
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
        getLabel: () => K.intl.string(K.t["0/xHFO"]),
    },
    [es.uje.MACOS]: {
        icon: function (e) {
            let { width: t = 24, height: n = 24, color: i = "currentColor", foreground: l, ...r } = e;
            return (0, s.jsx)("svg", {
                ...(0, lQ.A)(r),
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
        getLabel: () => K.intl.string(K.t.E4u4n5),
    },
    [es.uje.LINUX]: {
        icon: function (e) {
            let { width: t = 24, height: n = 24, color: i = "currentColor", foreground: l, ...r } = e;
            return (0, s.jsx)("svg", {
                ...(0, lQ.A)(r),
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
        getLabel: () => K.intl.string(K.t.tcawo3),
    },
};
function o7(e) {
    let { operatingSystem: t, className: n } = e,
        i = o8[t];
    if (null == i) throw Error(`Unexpected operating system: ${t}`);
    let l = i.icon;
    return (0, s.jsx)(tw.m, { text: i.getLabel(), children: (0, s.jsx)(l, { className: n }) });
}
function de(e) {
    let { systems: t, className: n, iconClassName: i } = e;
    return (0, s.jsx)("div", {
        className: o()(o9.I, n),
        children: t.map((e) => (0, s.jsx)(o7, { operatingSystem: e, className: o()(o9.A, i) }, e)),
    });
}
var dt = n(198985);
let dn = function (e) {
    let { className: t } = e;
    return (0, s.jsx)("div", {
        className: o()(dt.T, t),
        children: (0, s.jsx)("span", { className: dt.Q, children: K.intl.string(K.t["14lP0W"]) }),
    });
};
var di = n(992856);
let dl = function (e) {
    let { className: t } = e;
    return (0, s.jsx)("div", {
        className: o()(di.T, t),
        children: (0, s.jsx)("span", { className: di.Q, children: K.intl.string(K.t["8IfYqa"]) }),
    });
};
var ds = n(615300),
    dr = n(628274),
    da = n(358618),
    dd = n(983851),
    dc = n(910915),
    du = n(607470),
    dm = n(856328);
class dh extends r.Component {
    _animatedValue = new ds.A.Value(1);
    state = { imageLoadError: !1, imageLoading: !0 };
    componentWillEnter = (e) => {
        (this._animatedValue.setValue(0), ds.A.timing(this._animatedValue, { toValue: 1, duration: 400 }).start(e));
    };
    componentWillLeave = (e) => {
        ds.A.timing(this._animatedValue, { toValue: 0, duration: 400 }).start(e);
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
        return (0, s.jsx)(ds.A.img, {
            className: o()({ [dm.YC]: i }, t),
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
            ? (0, s.jsx)(ds.A.div, { className: o()(dm.gn, e), style: this.getImageStyle(), children: t })
            : (0, s.jsxs)(ds.A.div, {
                  className: o()(l ? dm.g4 : null, e),
                  style: this.getImageStyle(),
                  children: [
                      l
                          ? (0, s.jsx)(tH.y, {
                                className: dm.u1,
                                itemClassName: dm.$N,
                                type: tH.y.Type.PULSING_ELLIPSIS,
                                animated: !0,
                            })
                          : null,
                      this.renderMedia(),
                  ],
              });
    }
}
class dg extends r.Component {
    state = { currentIndex: 0, videoLoadError: !1, videoLoaded: !1 };
    _video = r.createRef();
    videoTimeout = new oo.Ep();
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
            m = a ? da.VoiceXIcon : dd.VoiceNormalIcon;
        return (0, s.jsxs)(r.Fragment, {
            children: [
                lB.Fr
                    ? null
                    : (0, s.jsx)(du.A, {
                          className: o()(dm.Yi, d),
                          muted: a,
                          loop: !0,
                          preload: "none",
                          ref: this._video,
                          onLoadedMetadata: this.handleVideoLoaded,
                          onError: this.handleVideoError,
                          children: (0, s.jsx)("source", { src: t, type: "video/mp4" }),
                      }),
                (0, s.jsx)(dr.F, {
                    children: l && e ? null : (0, s.jsx)(dh, { className: o()(dm.NB, c), src: n, title: i }, 0),
                }),
                (0, s.jsx)(eL.D, {
                    className: o()(dm.b4, { [dm.HY]: l && e, [dm.Hy]: null != u }),
                    onClick: this.handleToggleMute,
                    children: l && e ? (0, s.jsx)(m, { className: dm.i2 }) : null,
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
            ? (0, s.jsx)(dh, { className: o()(dm.Yi, l), src: e[r], title: n }, r)
            : (0, s.jsx)(dh, { className: o()(dm.Yi, l), src: t, title: n }, "image");
    };
    renderTypeImage() {
        let { playing: e, slideImages: t, image: n, title: i, splashClassName: l } = this.props;
        return null == t
            ? (0, s.jsx)(dh, { className: o()(dm.Yi, l), src: n, title: i }, "image")
            : (0, s.jsx)(dc.A, {
                  onInterval: this.nextItem,
                  interval: 2e3,
                  className: dm.mZ,
                  disable: !e,
                  children: (0, s.jsx)(dr.F, { children: this.renderSlideItem(t) }),
              });
    }
    render() {
        let { video: e, className: t, placeholder: n, renderMediaOverlay: i, playing: l } = this.props,
            { videoLoadError: r, videoLoaded: a } = this.state;
        return n
            ? (0, s.jsx)("div", { className: t })
            : (0, s.jsxs)("figure", {
                  className: o()(dm.__invalid_tileMedia, t),
                  children: [null == e || r ? this.renderTypeImage() : this.renderTypeVideo(), null != i && i(l && a)],
              });
    }
}
var dp = n(366523),
    dA = n(622413),
    df = n(435919);
class dx extends r.PureComponent {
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
                  className: df.ED,
                  children: [
                      (0, s.jsx)(o4, {
                          type: o4.Types.DIRECTORY_TILE,
                          sku: t,
                          inLibrary: e,
                          className: r && i ? df.ae : df.Ek,
                      }),
                      (0, s.jsx)(de, { systems: [es.uje.WINDOWS], className: df.iD }),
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
        return (0, rx.bF)(l)
            ? (0, s.jsx)(dp.e, {
                  sku: l,
                  shape: "custom",
                  containerClassName: df.A$,
                  backgroundImageClassName: df.iZ,
                  foregroundImageClassName: df.O7,
              })
            : (0, s.jsxs)(r.Fragment, {
                  children: [
                      (0, s.jsx)(dg, {
                          className: o()(df.H1, { [df.ZC]: a }),
                          video: null != d.previewVideo ? (0, ie.YE)(l.applicationId, d.previewVideo) : void 0,
                          image: null != d.thumbnail ? (0, ie.YE)(l.applicationId, d.thumbnail, 600) : void 0,
                          title: l.name,
                          playing: e,
                          muted: t,
                          placeholder: n,
                          onToggleMute: i,
                          splashClassName: df.ZI,
                          splashPlaceholderClassName: df.NB,
                      }),
                      l.exclusive
                          ? (0, s.jsx)(dl, { className: o()(df.LJ, { [df.V9]: e }) })
                          : l.isTheGameAwardsWinner
                            ? (0, s.jsx)(dn, { className: o()(df.LJ, { [df.V9]: e }) })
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
            d = o ? oy.u : dA.A;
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
var dI = n(587895),
    dE = n(976150);
class dv extends r.Component {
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
            className: dE.h,
            children: (0, s.jsx)(eh.$, {
                role: "link",
                variant: "active",
                size: "sm",
                text: K.intl.string(K.t["W+NB90"]),
                onClick: () => {
                    (0, rf.pX)(es.BVt.APPLICATION_STORE);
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
        return (0, s.jsx)(dx, {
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
        if (null != r) return (0, s.jsx)("div", { className: dE.i, children: r() });
        if (null == n) return null;
        let a = null != n && n.primarySkuId === i,
            o = null != l && l.hasFlag(es.hM6.HIDDEN);
        return (0, s.jsxs)("div", {
            className: dE.i,
            children: [
                !a || o
                    ? this.renderViewInStoreButton()
                    : (0, s.jsx)(oX, {
                          application: n,
                          disabledVariant: "primary",
                          size: "sm",
                          className: dE.h,
                          source: es.ThZ.MESSAGE_EMBED,
                          onClick: this.handleActionButtonClick,
                      }),
                (t && !o) || e.premium ? null : (0, s.jsx)(o4, { type: o4.Types.EMBED, sku: e, inLibrary: !1 }),
            ],
        });
    };
    render() {
        let { sku: e, storeListing: t, width: n, fetchFailed: i, renderFallback: l } = this.props;
        return null == e || null == t
            ? i
                ? l()
                : (0, s.jsx)(oy.W, { isHorizontal: n > 660 })
            : e.productLine === es.EZt.PREMIUM
              ? (0, s.jsx)(oK.A, {
                    section: es.JJy.APPLICATION_EMBED,
                    children: (0, s.jsx)(oz.N_, {
                        onClick: this.handleLinkClick,
                        to: es.BVt.APPLICATION_STORE,
                        onMouseEnter: this.handleMouseEnter,
                        onMouseLeave: this.handleMouseLeave,
                        children: this.renderApplicationTile(e, t),
                    }),
                })
              : (0, s.jsx)(oK.A, { section: es.JJy.APPLICATION_EMBED, children: this.renderApplicationTile(e, t) });
    }
}
let dC = [ew.A, oU.A, eB.A];
function d_(e) {
    let { skuId: t } = e,
        n = ew.A.get(t),
        i = null != n ? dI.A.getApplication(n.applicationId) : null;
    return {
        sku: n,
        application: i,
        fetchFailed: ew.A.didFetchingSkuFail(t),
        inLibrary: null != n && oU.A.hasApplication(n.applicationId, n.applicationId, !0),
        storeListing: null != n ? eB.A.getForSKU(n.id) : null,
        libraryApplication: null != n ? oU.A.getLibraryApplication(n.applicationId, n.applicationId, !0) : null,
    };
}
let dj = (0, oT.A)((0, ob.A)(dv)),
    dN = u.Ay.connectStores(dC, d_)(dj),
    dy = (0, ob.A)(u.Ay.connectStores(dC, d_)(dv));
var db = n(240964),
    dT = n(866022);
function dS(e) {
    let { onClick: t, libraryApplication: n } = e;
    return (0, s.jsxs)(eL.D, {
        className: dT.kP,
        onClick: t,
        children: [
            (0, s.jsx)(oj.InventoryIcon, { size: "md", color: "currentColor", className: dT.dy }),
            (0, s.jsx)("div", { children: n.isHidden() ? K.intl.string(K.t.Wi99Ro) : K.intl.string(K.t["+tXad7"]) }),
        ],
    });
}
let dR = {
        page: es.liQ.DM_CHANNEL,
        section: es.JJy.GIFT_CODE_EMBED,
        object: es.ZSU.BUTTON_CTA,
        objectType: es.btD.GIFT,
    },
    dk = (e) => {
        let { giftRecipient: t, isPrimary: n, onBeforeOpen: i } = e,
            { analyticsLocations: l } = (0, x.Ay)(f.A.GIFT_CODE_EMBED),
            { openGiftModal: a } = (0, oM.$)({
                giftRecipient: t,
                analyticsLocations: l,
                analyticsObject: dR,
                location: "gift-back-button",
            }),
            o = r.useCallback(
                (e) => {
                    (e.preventDefault(), e.stopPropagation(), i(), a());
                },
                [i, a],
            );
        return (0, s.jsx)("div", {
            className: dT.Kq,
            children: (0, s.jsx)(eh.$, {
                variant: n ? "primary" : "secondary",
                size: "sm",
                text: K.intl.string(K.t["8NN5eX"]),
                icon: oN.GiftIcon,
                onClick: o,
            }),
        });
    };
class dL extends r.PureComponent {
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
    renderTitle = () => (this.props.isSelfGift ? K.intl.string(K.t.mT9B49) : K.intl.string(K.t.Vo5yHw));
    renderActions = () => {
        let { isSelfGift: e, giftBackButton: t } = this.props,
            n = e
                ? (0, s.jsx)(eh.$, {
                      variant: "primary",
                      size: "sm",
                      text: K.intl.string(K.t["jcSP+g"]),
                      onClick: this.handleViewInventory,
                  })
                : (0, s.jsx)(eh.$, {
                      variant: null != t ? "secondary" : "primary",
                      size: "sm",
                      text: K.intl.string(K.t.bUvv1f),
                      disabled: !0,
                  });
        return null != t ? (0, s.jsxs)(r3.A, { wrap: r3.A.Wrap.WRAP, className: dT.pF, children: [n, t] }) : n;
    };
    renderTagline = () =>
        this.isClientUpdateRequired
            ? K.intl.string(K.t.QXgO5w)
            : this.props.isSelfGift
              ? K.intl.string(K.t.eEM3dq)
              : K.intl.string(K.t.tB8S6u);
    render() {
        return (0, s.jsx)(oy.u, {
            isHorizontal: this.isHorizontal,
            renderTitle: this.renderTitle,
            renderTagline: this.renderTagline,
            renderActions: this.renderActions,
        });
    }
}
class dM extends r.Component {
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
                ? (0, rf.pX)(es.BVt.APPLICATION_LIBRARY_SETTINGS)
                : (0, rf.pX)(es.BVt.APPLICATION_LIBRARY, { state: { applicationId: null != t ? t.id : void 0 } }));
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
        (0, oP.h)({ processedCode: n, channelContext: t, customGiftMessage: r, giftInfo: s });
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
            oB.A.launchGame(t.id));
    };
    handleEmbedClick = (e) => {
        let { giftCode: t, sku: n, skuApplication: i } = this.props;
        null != n && (0, rx.bF)(n) && null != i && null != i.guildId
            ? (e.preventDefault(),
              (0, rj.R)({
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
        let i = n && (0, ok.mn)(e) ? db.default.P9ZU7b : K.t.nZBvUR;
        return K.intl.format(i, { hours: e.expiresAt.diff(sF()(), "h") });
    }
    renderTagline(e) {
        let t = this.renderBody(e),
            n = null != this.props.giftBackRecipient ? this.renderExpiration(e) : null;
        return null == n
            ? t
            : (0, s.jsxs)(s.Fragment, { children: [t, (0, s.jsx)("div", { className: dT.q0, children: n })] });
    }
    renderActions(e) {
        let { libraryApplication: t, giftBackRecipient: n } = this.props,
            i = null != n,
            l = i ? null : this.renderExpiration(e);
        return (0, s.jsxs)(r3.A, {
            justify: r3.A.Justify.BETWEEN,
            children: [
                (0, s.jsxs)(r3.A, {
                    wrap: i ? r3.A.Wrap.WRAP : r3.A.Wrap.NO_WRAP,
                    className: i ? dT.pF : void 0,
                    children: [
                        this.renderButton(e),
                        this.renderGiftBackButton(this.isGiftBackPrimary(e)),
                        null == t || e.isSubscription
                            ? null
                            : (0, s.jsx)(dS, { onClick: this.handleViewLibrary, libraryApplication: t }),
                    ],
                }),
                (0, s.jsxs)(r3.A, {
                    align: r3.A.Align.END,
                    justify: r3.A.Justify.END,
                    className: dT.yu,
                    direction: r3.A.Direction.VERTICAL,
                    children: [
                        e.hasMultipleCopies ? (0, s.jsx)("div", { children: this.renderGiftCodeCopiesLeft(e) }) : null,
                        null != l ? (0, s.jsx)("div", { children: l }) : null,
                    ],
                }),
            ],
        });
    }
    renderGiftCodeCopiesLeft(e) {
        let t = e.isSubscription ? K.t["4iHwKT"] : K.t.YeLq88;
        return K.intl.format(t, { remaining: e.remainingUses, total: e.maxUses });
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
                    text: K.intl.string(K.t["s+J8Dl"]),
                    onClick: this.handleLaunchGame,
                }),
            });
        let t = this.isAcceptDisabled(e),
            n = e.redeemed
                ? K.intl.string(K.t.BTihou)
                : null != e.giftStyle
                  ? K.intl.string(K.t.TiZFqX)
                  : K.intl.string(K.t.bUvv1f),
            i = this.isGiftBackPrimary(e) ? "secondary" : "primary";
        return (0, s.jsx)("div", {
            className: (0, t2.hU)(e) ? dT.UQ : void 0,
            children: (0, s.jsx)(eh.$, { variant: i, size: "sm", text: n, onClick: this.handleAccept, disabled: t }),
        });
    }
    renderGiftBackButton(e) {
        let { giftBackRecipient: t } = this.props;
        return null == t ? null : (0, s.jsx)(dk, { giftRecipient: t, isPrimary: e, onBeforeOpen: this.handleGiftBack });
    }
    isCustomGiftMessage() {
        let { type: e } = this.props;
        return e === es.lAJ.CUSTOM_GIFT;
    }
    renderTitle(e) {
        let { currentUser: t, isSelfGift: n, sku: i } = this.props;
        return this.isCustomGiftMessage() && !n
            ? K.intl.formatToPlainString(K.t.t1SOId, { recipientDisplayName: oV.Ay.getName(t) })
            : null == i
              ? null
              : e.isSubscription
                ? n
                    ? K.intl.string(K.t["2PJ1NP"])
                    : K.intl.string(K.t.hrnGng)
                : n
                  ? K.intl.string(K.t.QLEMld)
                  : K.intl.string(K.t.W4DBcy);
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
        if (null == i) return K.intl.string(K.t.ZTNur7);
        if (!n && this.isCustomGiftMessage() && !e.redeemed) return (0, rx.bF)(i) ? this.props.content : void 0;
        let a = i.isPreorder() ? K.intl.formatToPlainString(K.t.evinTd, { name: i.name }) : i.name;
        if (e.redeemed)
            return e.isSubscription || (0, t2.hU)(e) || (0, rx.bF)(i)
                ? K.intl.string(K.t.mVC3Cv)
                : K.intl.format(K.t["ss/L+/"], { skuName: a, onViewInLibrary: this.handleViewLibrary });
        if (!e.isSubscription && null != t)
            return K.intl.format(K.t.UdXO8P, { skuName: a, onViewInLibrary: this.handleViewLibrary });
        if (e.isClaimed) return K.intl.string(K.t.ARWFQX);
        if (!r.verified) return K.intl.format(K.t.GQxl7v, { onClick: this.handleVerificationClick });
        if (n)
            return e.isSelfRedeemable
                ? K.intl.string(K.t["lQI+cB"])
                : K.intl.formatToPlainString(K.t["A+etHx"], { skuName: a });
        if (e.isExistingPremiumSubscriptionDisallowed) return K.intl.string(K.t.UCIU9y);
        if (e.hasMultipleCopies)
            return null != l
                ? e.isSubscription
                    ? K.intl.format(K.t.l3VxgG, { username: oV.Ay.getUserTag(l), maxUses: e.maxUses, skuName: a })
                    : K.intl.format(K.t["9cYrw5"], {
                          username: oV.Ay.getUserTag(l),
                          totalCopies: e.maxUses,
                          skuName: a,
                      })
                : e.isSubscription
                  ? K.intl.formatToPlainString(K.t.svrO3W, { maxUses: e.maxUses, skuName: a })
                  : K.intl.formatToPlainString(K.t["3AgAn3"], { totalCopies: e.maxUses, skuName: a });
        if (e.isSubscription) {
            if (null == s) return K.intl.string(K.t.ZTNur7);
            if (null != l) {
                let e = s.interval === nb.WT.MONTH ? K.t["/RDIEA"] : K.t["3CX6Ev"];
                return K.intl.format(e, { username: oV.Ay.getUserTag(l), skuName: a, intervalCount: s.intervalCount });
            }
            let e = s.interval === nb.WT.MONTH ? K.t["2O4lo5"] : K.t["+XjmsR"];
            return K.intl.format(e, { skuName: a, intervalCount: s.intervalCount });
        }
        return null != l ? K.intl.format(K.t["3HsdQ/"], { username: oV.Ay.getUserTag(l) }) : K.intl.string(K.t.Jdnjjj);
    }
    renderCustomGiftBox = (e) => {
        let { width: t } = this.props;
        if (null == e || null == e.giftStyle) return null;
        let n = nb.Wx.includes(e.giftStyle),
            i = o()(dT.gB, { [dT.El]: n, [dT.by]: t >= 660 }),
            l = o()({ [dT.gc]: n, [dT.Ei]: n && t >= 660, [dT.ww]: !n, [dT.wy]: !n && t >= 660 });
        return (0, s.jsxs)("div", {
            className: i,
            children: [
                n && (0, s.jsx)(ow, { className: dT.nr }),
                null != e.giftStyle &&
                    (0, s.jsx)(oO.A, {
                        defaultAnimationState: e.redeemed ? oR.oA.LOOP : oR.oA.IDLE,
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
            text: K.intl.string(K.t["71nuwc"]),
            onClick: this.handleClaimPromotion,
        });
    }
    renderEmbed() {
        let { giftCode: e, width: t, sku: n, giftBackRecipient: i } = this.props;
        if (null == e) return null;
        let l = null != e.giftStyle && !(0, rx.bF)(n),
            r = null != i,
            a = t > 660,
            d = (0, s.jsx)(dy, {
                className: o()({ [dT.al]: r && !a, [dT.yA]: r && a }),
                skuId: e.skuId,
                onEmbedClick: this.handleEmbedClick,
                analyticsSection: es.JJy.GIFT_CODE_EMBED,
                renderCustomActions: () => this.renderActions(e),
                renderCustomTitle: () => this.renderTitle(e),
                renderCustomTagline: () => this.renderTagline(e),
                renderCustomMedia: l ? () => this.renderCustomGiftBox(e) : void 0,
                width: t,
            });
        return r ? (0, s.jsx)("div", { className: dT.$F, children: d }) : d;
    }
    render() {
        let { giftCode: e, resolved: t, resolveErrorCode: n, width: i, isSelfGift: l } = this.props;
        if (null != e && null != e.promotion)
            return (0, s.jsx)(dy, {
                skuId: e.skuId,
                onEmbedClick: this.handleClaimPromotion,
                analyticsSection: es.JJy.GIFT_CODE_EMBED,
                renderCustomActions: () => this.renderPromotionActions(),
                renderCustomTitle: () => K.intl.string(K.t.X4p5uH),
                renderCustomTagline: () => K.intl.string(K.t.VIuwD7),
                width: i,
            });
        if (null == e || e.revoked)
            if (t)
                return (0, s.jsx)(dL, {
                    isSelfGift: l,
                    width: i,
                    resolveErrorCode: n,
                    giftBackButton: this.renderGiftBackButton(!0),
                });
            else return (0, s.jsx)(oy.W, { isHorizontal: i >= 660 });
        return (0, t2.hU)(e)
            ? (0, s.jsx)("div", { className: dT.mp, children: this.renderEmbed() })
            : this.renderEmbed();
    }
}
let dP = (0, oT.A)((0, ob.A)(dM)),
    dO = function (e) {
        let { code: t, author: n, channelId: i } = e,
            {
                giftCode: l,
                resolved: r,
                resolveErrorCode: a,
            } = (0, u.cf)([oG.A], () => {
                let e = oG.A.getError(t);
                return { giftCode: oG.A.get(t), resolved: oG.A.getIsResolved(t), resolveErrorCode: e?.code ?? null };
            }),
            o = (0, u.bG)([O.default], () => (null != l && null != l.userId ? O.default.getUser(l.userId) : null)),
            d = (0, u.bG)([ew.A], () => (null != l ? ew.A.get(l.skuId) : null)),
            c = (0, u.bG)([oU.A], () =>
                null != d && l?.entitlementBranches != null ? oH.YI(l.entitlementBranches, d, oU.A) : null,
            ),
            m = (0, rA.h)(d?.applicationId),
            h = null != d && (0, rx.bF)(d) && l?.redeemed === !0,
            [g] = (0, oD.L_)(h ? m?.id : null),
            p = (0, oF.zz)(l?.subscriptionPlanId),
            A = (0, u.bG)([k.default], () => (null != l ? k.default.getId() === l.userId : k.default.getId() === n.id)),
            f = (0, u.bG)([L.A], () => {
                let e = L.A.getChannel(i);
                return null != e && e.isDM() && !e.isSystemDM() ? e.getRecipientId() : null;
            }),
            x = (0, u.bG)([M.A], () => null != f && M.A.isBlocked(f)),
            I = (0, oS.dw)(),
            E = null != f && n.id === f ? n : null,
            v = null != E && (null != l || r) && l?.promotion == null && !A && !I && !x && (0, tq.Rb)(E),
            { enabled: C } = oL.useConfig({ location: "dm_gift_embed_gift_back" }, { autoTrackExposure: v });
        return (0, s.jsx)(dP, {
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
var dD = n(287912),
    dG = n(107123),
    dU = n(698441),
    dw = n(427080),
    dB = n(346542),
    dH = n(916988),
    dF = n(963055),
    dV = n(95701),
    dz = n(299091),
    dK = n(537975),
    dW = n(294630),
    dY = n(713654),
    dZ = n(624394);
function dX(e) {
    let { members: t, membersOnline: n, textColor: i } = e,
        l = [];
    return (
        null != n &&
            n > 0 &&
            l.push(
                (0, s.jsxs)(
                    "div",
                    {
                        className: dZ.MY,
                        children: [
                            (0, s.jsx)("i", { className: dZ.QD }),
                            (0, s.jsx)(p.E, {
                                variant: "body-xs/normal",
                                className: dZ.U9,
                                color: i,
                                children: K.intl.format(K.t["LC+S+m"], { membersOnline: n }),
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
                        className: dZ.MY,
                        children: [
                            (0, s.jsx)("i", { className: dZ.o6 }),
                            (0, s.jsx)(p.E, {
                                variant: "body-xs/normal",
                                className: dZ.U9,
                                color: i,
                                children: K.intl.format(K.t.zRl6XR, { count: t }),
                            }),
                        ],
                    },
                    "memberCount",
                ),
            ),
        (0, s.jsx)("div", { className: dZ.rc, children: l })
    );
}
function dq(e) {
    let { channel: t, guild: n, hasEnded: i, textColor: l } = e,
        r = (0, ik.Ay)(t);
    if (null != t && null != n) {
        let e = (0, dY.gU)(t, n);
        return (0, s.jsxs)("div", {
            className: o()(dZ.Ix, { [dZ.v6]: i }),
            children: [
                null != e ? (0, s.jsx)(e, { className: dZ.p, size: "xs", color: "currentColor" }) : null,
                (0, s.jsx)(r$.A, {
                    children: (0, s.jsx)(p.E, {
                        variant: "body-xs/normal",
                        color: l,
                        children: K.intl.format(K.t["dc+LW4"], { channelName: r ?? "", serverName: n.name }),
                    }),
                }),
            ],
        });
    }
    return null != n
        ? (0, s.jsx)("div", {
              className: o()(dZ.Ix, { [dZ.v6]: i }),
              children: (0, s.jsx)(r$.A, {
                  children: (0, s.jsx)(p.E, {
                      variant: "body-xs/normal",
                      color: l,
                      children: K.intl.format(K.t.u0vaDE, { guildName: n.name }),
                  }),
              }),
          })
        : null;
}
function dJ(e) {
    let { invite: t, message: n, getAcceptInviteContext: i } = e,
        { target_type: l, target_application: r } = t;
    ey()(l === dW.y.EMBEDDED_APPLICATION && null != r, "invalid application invite");
    let a = t.channel?.id,
        o = (0, u.bG)([L.A], () => L.A.getChannel(a), [a]);
    return null == o
        ? null
        : (0, s.jsx)(e0.O, {
              applicationId: r.id,
              channel: o,
              variant: "game_invite",
              children: (e) =>
                  (0, s.jsx)(d$, { invite: t, message: n, getAcceptInviteContext: i, application: e, channel: o }),
          });
}
function d$(e) {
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
        p = (0, u.bG)([n9.A], () => (null != i.guild ? n9.A.getGuild(i.guild.id) : null), [i]),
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
        _ = (0, u.yK)([O.default], () => C.map((e) => O.default.getUser(e)).filter((e) => null != e), [C]),
        j = r.useCallback(() => {
            ((0, dD.he)(
                {
                    invite: i,
                    action: "accept",
                    inviter_id: l.author.id,
                    invite_message_id: l.id,
                    invite_instance_id: (0, l4._U)(i.code, l.id),
                },
                v,
            ),
                dD.Ay.acceptInviteAndTransitionToInviteChannel({
                    inviteKey: i.code,
                    context: a("Invite Button Embed", i.code),
                    analyticsLocations: v,
                }));
        }, [i, l, v, a]),
        N = i.state === es.elq.ACCEPTING,
        y = null != p;
    if (null == p) {
        if (null == i.guild) return (0, s.jsx)(i1, {});
        p = (0, dK.DY)(i.guild);
    }
    t = y
        ? A
            ? K.intl.string(K.t.DPfdsq)
            : I
              ? K.intl.string(K.t.sqe0hj)
              : K.intl.string(K.t.RscU7I)
        : K.intl.string(K.t["2BP08E"]);
    let b = (y && !E) || (y && A);
    return (E || (n = K.intl.string(K.t.hHGrWz)), null == i.code || "" === i.code)
        ? null
        : (0, s.jsx)(x.f5, {
              value: v,
              children: (0, s.jsx)(dQ, {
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
function dQ(e) {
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
        E = D.Ay.getApplicationIconURL({ id: t.id, icon: I, bot: x }),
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
        title: K.intl.string(K.t["7vb6nw"]),
        iconSrc: E,
        ...C,
        onClickBanner: v,
        info: (0, s.jsxs)("div", {
            className: dZ.QR,
            children: [
                (0, s.jsx)(dq, { channel: l, guild: a, hasEnded: !u, textColor: "none" }),
                i
                    ? _ > 0 &&
                      (0, s.jsx)(Y, {
                          activityUsers: n,
                          guildId: a.id,
                          activityText: K.intl.formatToPlainString(K.t.yJj035, { count: _ }),
                      })
                    : (0, s.jsx)(dX, { members: d, membersOnline: c, textColor: "none" }),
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
var d0 = n(4274);
function d1(e) {
    let { author: t, inviteError: n } = e,
        i =
            (0, u.bG)([k.default], () => k.default.getId()) === t.id
                ? K.intl.string(K.t.C89OLE)
                : K.intl.string(K.t.YVub5y),
        l = (0, d0.g3)(n?.code);
    return (0, s.jsxs)(i0.A, {
        children: [
            (0, s.jsx)(i0.A.Header, { text: i }),
            (0, s.jsxs)(i0.A.Body, {
                children: [
                    (0, s.jsx)(i0.A.Icon, { expired: !0 }),
                    (0, s.jsx)(i0.A.Info, {
                        expired: !0,
                        title: l?.title ?? K.intl.string(K.t["Jhx/ud"]),
                        children: l?.description ?? n?.message,
                    }),
                ],
            }),
        ],
    });
}
var d2 = n(308528),
    d3 = n(619019);
function d5(e) {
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
                ((e = "transition"), d2.default.openPrivateChannel({ recipientIds: [t.inviter.id] })),
                (0, dD.he)(
                    {
                        invite: t,
                        action: e,
                        inviter_id: n.author.id,
                        invite_message_id: n.id,
                        invite_instance_id: (0, l4._U)(t.code, n.id),
                    },
                    d,
                ));
        }, [t, n, d]),
        h = r.useCallback(() => {
            (0, dD.he)(
                {
                    invite: t,
                    action: "accept",
                    inviter_id: n.author.id,
                    invite_message_id: n.id,
                    invite_instance_id: (0, l4._U)(t.code, n.id),
                },
                d,
            );
            let e = i("Invite Button Embed", t.code);
            dD.Ay.acceptInviteAndTransitionToInviteChannel({ inviteKey: t.code, context: e });
        }, [t, n, d, i]);
    if (null == t.inviter) return null;
    let g = c ? m : h,
        p = K.intl.string(K.t.ib7Ng1),
        A = "active";
    c
        ? ((p = K.intl.string(K.t.xhxnPn)), (A = "secondary"))
        : a && ((p = K.intl.string(K.t.ib7Ng1)), (A = "secondary"));
    let I = a ? K.intl.string(K.t.eQyu1F) : K.intl.string(K.t.PYJHW6),
        E = null != t.inviter ? `${t.inviter.username}` : "",
        v = null != t.inviter ? oV.Ay.getUserTag(t.inviter) : "";
    return (0, s.jsxs)(i0.A, {
        children: [
            (0, s.jsx)(i0.A.Header, { text: I }),
            (0, s.jsxs)(i0.A.Body, {
                children: [
                    (0, s.jsxs)("div", {
                        className: l5.iH,
                        children: [
                            (0, s.jsx)(i0.A.Icon, { user: new d3.A(t.inviter), onClick: c ? g : void 0 }),
                            (0, s.jsx)(i0.A.Info, { title: E, onClick: c ? g : void 0, children: v }),
                        ],
                    }),
                    (0, s.jsx)(eh.$, { onClick: g, text: p, loading: o, disabled: a, variant: A }),
                ],
            }),
        ],
    });
}
var d6 = n(342952);
function d4(e) {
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
                (0, dD.he)(
                    {
                        invite: t,
                        action: e,
                        inviter_id: n.author.id,
                        invite_message_id: n.id,
                        invite_instance_id: (0, l4._U)(t.code, n.id),
                    },
                    m,
                ));
        }, [t, n, m, h, l, a]),
        I = (function (e, t) {
            if (null == t && null == e.channel) return null;
            let n = [];
            if (null == t && null != e.channel) {
                let t = (0, dV.OY)(e.channel),
                    i = (0, ik.Bi)(t);
                return {
                    channel: t,
                    recipients: (n = null != e.channel.recipients ? e.channel.recipients : []),
                    customGroupName: i,
                };
            }
            if (null != t) {
                n =
                    t.recipients?.reduce((e, t) => {
                        let n = O.default.getUser(t);
                        return (null != n && e.push(n), e);
                    }, []) ?? [];
                let e = (0, ik.Bi)(t),
                    i = O.default.getCurrentUser();
                return (null != i && n.push(i), { channel: t, recipients: n, customGroupName: e });
            }
            return null;
        })(t, c ?? null);
    if (null == I) return (0, s.jsx)(i1, {});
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
                                    let n = e instanceof d3.A ? e : O.default.getUser(e.id);
                                    if (null != n) {
                                        let e = oV.Ay.getName(n);
                                        if (null != e) return e;
                                    }
                                    return e.username;
                                })
                                .filter((e) => "" !== e)).length
                          ? K.intl.string(K.t.LJpTRF)
                          : 1 === i.length
                            ? i[0]
                            : 2 === i.length
                              ? K.intl.formatToPlainString(K.t.gwRP0Y, { first: i[0], second: i[1] })
                              : 3 === i.length
                                ? K.intl.formatToPlainString(K.t["/KSOKY"], { first: i[0], second: i[1], third: i[2] })
                                : K.intl.formatToPlainString(K.t.m5uYso, { first: i[0], second: i[1] }),
                a = K.intl.string(K.t.gVDdRn),
                o = "active";
            return (
                n && ((a = K.intl.string(K.t.cEnaWx)), (o = "secondary")),
                {
                    bodyTitle: r,
                    headerText: t ? K.intl.string(K.t.Fyamu8) : K.intl.string(K.t["2tr5Qz"]),
                    buttonText: a,
                    buttonVariant: o,
                }
            );
        })(I, o, h),
        { channel: j, recipients: N } = I,
        y = N.map((e) =>
            e instanceof d3.A
                ? e
                : (O.default.getUser(e.id) ?? new d3.A({ id: e.id, username: e.username, avatar: e.avatar ?? null })),
        ),
        b = null != j.icon,
        T = K.intl.format(K.t.zRl6XR, { count: N.length });
    return (0, s.jsxs)(i0.A, {
        className: l5.TV,
        children: [
            (0, s.jsx)(p.E, {
                variant: "body-sm/medium",
                color: "text-muted",
                className: l5.JO,
                lineClamp: 1,
                children: v,
            }),
            (0, s.jsxs)(i0.A.Body, {
                children: [
                    (0, s.jsxs)("div", {
                        className: `${l5.iH} ${l5.mx}`,
                        children: [
                            b &&
                                (0, s.jsx)(i0.A.Icon, {
                                    channel: j,
                                    onClick: h ? A : void 0,
                                    channelIconSize: tA._3.SIZE_48,
                                }),
                            (0, s.jsx)(i0.A.Info, {
                                title: (0, s.jsx)(r$.A, { children: E }),
                                onClick: h ? A : void 0,
                                titleVariant: "heading-sm/medium",
                                detailVariant: "body-sm/medium",
                                children: (0, s.jsx)("div", {
                                    className: l5.er,
                                    children:
                                        y.length > 0
                                            ? (0, s.jsx)(eL.D, {
                                                  className: l5.N_,
                                                  onClick: (e) => {
                                                      g.current?.openUserList(e.currentTarget);
                                                  },
                                                  children: T,
                                              })
                                            : T,
                                }),
                            }),
                            y.length > 0 &&
                                (0, s.jsx)(d6.A, {
                                    ref: g,
                                    className: l5.t2,
                                    users: y,
                                    maxUsers: 3,
                                    size: tA._3.SIZE_32,
                                    channelId: j.id,
                                    popoutClassName: l5.BV,
                                }),
                        ],
                    }),
                    (0, s.jsx)(eh.$, { onClick: A, loading: d, disabled: h, variant: _, text: C, fullWidth: !0 }),
                ],
            }),
        ],
    });
}
var d9 = n(821418),
    d8 = n(340837);
let d7 = function (e, t) {
    let [n] = e,
        { guild: i } = t;
    return (
        !(null != i && (0, c.Lt)(n.getSelfMember(i.id)?.flags ?? 0, d8.D.IS_GUEST)) ||
        (0, c.Lt)(t.flags ?? 0, d9.Q.IS_GUEST_INVITE)
    );
};
var ce = n(517905);
function ct(e) {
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
        j = null != E ? (0, dV.OY)(E) : null,
        N = null != d,
        y = null != j,
        b = null != j && j.isGuildStageVoice(),
        T = (0, c.Lt)(m.flags ?? 0, d9.Q.IS_GUEST_INVITE),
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
            invite_instance_id: (0, l4._U)(m.code, g.id),
            invite_channel_type: E?.type,
            embed_type: "guild_invite",
            location_stack: L,
        },
    });
    let [M, P] = r.useState(!1),
        O = r.useCallback(() => P(!1), []),
        D = r.useRef(null),
        G = (0, u.bG)([sx.Ay], () => d7([sx.Ay], m)),
        U = r.useCallback(() => {
            (P(!0), (0, dD.Pq)(k, "show profile", L));
        }, [k, L]),
        w = r.useCallback(() => {
            let e = "noop";
            (N ? (a(), (e = "transition")) : (o(), (e = "accept")),
                (0, dD.he)(
                    {
                        invite: m,
                        action: e,
                        inviter_id: g.author.id,
                        invite_message_id: g.id,
                        invite_instance_id: (0, l4._U)(m.code, g.id),
                    },
                    L,
                ));
        }, [m, g, L, N, a, o]);
    if (null == d) {
        if (null == m.guild) return (0, s.jsx)(i1, {});
        (d = dK.DY(m.guild)).premiumTier = m.guild.premium_tier ?? es.TVA.NONE;
    }
    let B = (function (e) {
        let { isVoiceChannel: t, isHubGuild: n, isOwnInvite: i, isGuest: l, isStage: s, isStream: r } = e;
        if (t)
            if (i)
                if (r) return K.intl.string(K.t.N85DCl);
                else if (s) return K.intl.string(K.t.TJQcNv);
                else if (l) return K.intl.string(K.t.mJyBir);
                else return K.intl.string(K.t.lxTgP9);
            else if (r) return K.intl.string(K.t.Mnvc3C);
            else if (s) return K.intl.string(K.t.FdPNr5);
            else if (l) return K.intl.string(K.t.f4gmrf);
            else return K.intl.string(K.t.H39rEY);
        return n
            ? i
                ? K.intl.string(K.t.UxmnHx)
                : K.intl.string(K.t.sigPEf)
            : i
              ? K.intl.string(K.t["oU/lsl"])
              : K.intl.string(K.t.BoQUFf);
    })({ isVoiceChannel: S, isOwnInvite: I, isGuest: T, isHubGuild: R, isStage: b, isStream: !1 });
    return (
        (i = (0, s.jsxs)("span", {
            className: l5.FA,
            children: [
                (0, s.jsx)(ce.A, {
                    guildId: d.id,
                    name: d.name,
                    shouldShow: M,
                    onRequestClose: O,
                    targetElementRef: D,
                    children: () => (0, s.jsx)(i0.A.GuildName, { guild: d, ref: D }),
                }),
                (0, s.jsx)("span", {
                    className: l5.E3,
                    children: (0, s.jsx)(a8.A, { guild: d, isBannerVisible: !1, disableBoostClick: !0 }),
                }),
            ],
        })),
        T &&
            (l = (0, s.jsx)(tw.m, {
                asContainer: !0,
                text: K.intl.string(K.t["/FeTK6"]),
                children: (0, s.jsx)(ix.CircleInformationIcon, { size: "md", color: "currentColor", className: l5.G }),
            })),
        S
            ? ((i = (0, s.jsx)(i0.A.Channel, { channel: j })),
              (t = (0, s.jsxs)("span", {
                  className: l5.FA,
                  children: [
                      K.intl.format(K.t["2wimj5"], { guildName: d.name }),
                      (0, s.jsx)("span", {
                          className: l5.E3,
                          children: (0, s.jsx)(a8.A, { guild: d, isBannerVisible: !1 }),
                      }),
                  ],
              })))
            : (null != v && v >= 5) || (null != C && C > 0)
              ? (t = (0, s.jsx)(i0.A.Data, { members: v, membersOnline: C }))
              : y && (t = (0, s.jsx)(i0.A.Channel, { channel: j, guild: d })),
        (0, s.jsxs)(i0.A, {
            children: [
                (0, s.jsx)(i0.A.GuildSplash, { guild: d }),
                (0, s.jsx)(i0.A.Header, { text: B, extra: l }),
                (0, s.jsxs)(i0.A.Body, {
                    children: [
                        (0, s.jsxs)("div", {
                            className: l5.iH,
                            children: [
                                (0, s.jsx)(i0.A.Icon, { guild: d }),
                                (0, s.jsx)(i0.A.Info, { title: i, onClick: U, children: t }),
                            ],
                        }),
                        (0, s.jsx)("div", {
                            className: l5.UD,
                            children: (0, s.jsx)(eh.$, {
                                onClick: w,
                                loading: _,
                                variant: "active",
                                fullWidth: S,
                                disabled: !G,
                                text: S
                                    ? b
                                        ? K.intl.string(K.t["7vb2cc"])
                                        : K.intl.string(K.t.gpqgah)
                                    : N
                                      ? K.intl.string(K.t.cEnaWx)
                                      : K.intl.string(K.t.XpeFYr),
                            }),
                        }),
                    ],
                }),
                d.features.has(es.GuildFeatures.HUB) &&
                    (0, s.jsxs)(s.Fragment, {
                        children: [
                            (0, s.jsx)("div", { className: l5.me }),
                            (0, s.jsx)(p.E, {
                                variant: "body-sm/normal",
                                color: "text-default",
                                children: K.intl.format(K.t["/o1IfA"], {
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
var cn = n(9994),
    ci = n(461888),
    cl = n(136696),
    cs = n(123213),
    cr = n(86376),
    ca = n(42780),
    co = n(897288),
    cd = n(151101);
function cc(e) {
    let { invite: t, isMemberOfGuild: n, message: i, onTransitionToInviteChannel: l, onAcceptInstantInvite: a } = e,
        d = r.useRef(null),
        c = r.useId(),
        [m, h] = r.useState(!0),
        [g, p] = r.useState(!1),
        A = t.state === es.elq.ACCEPTING,
        I = (0, u.bG)([ou.Ay], () => ou.Ay.useReducedMotion),
        { analyticsLocations: E } = (0, x.Ay)(f.A.INVITE_EMBED);
    ((0, e2.A)({
        name: e1.ImpressionNames.INVITE_EMBED,
        type: e1.ImpressionTypes.VIEW,
        properties: {
            invite_code: t.code,
            invite_guild_id: t.guild?.id,
            invite_channel_id: t.channel?.id,
            invite_instance_id: (0, l4._U)(t.code, i.id),
            invite_channel_type: t.channel?.type,
            embed_type: "guild_invite_v2",
            location_stack: E,
        },
    }),
        r.useLayoutEffect(() => {
            p((d.current?.clientHeight ?? 0) > 292);
        }, [p]));
    let v = (0, cn.oO)(t),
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
    if (null == v) return (0, s.jsx)(i1, {});
    let N = (0, s.jsxs)(s.Fragment, {
        children: [
            (0, s.jsxs)("div", {
                className: cd.uY,
                ref: d,
                children: [
                    (0, s.jsx)(ca.J$, { profile: v, className: cd.vK }),
                    (0, s.jsx)(ca.CG, { profile: v }),
                    (0, s.jsx)(cr.A, { profile: v, disableGuildNameClick: !g, guildNameId: c }),
                    (0, s.jsx)(cl.P, { profile: v, className: cd.rb }),
                    (0, s.jsx)(co.A, {
                        guild: null != t.guild ? (0, dK.DY)(t.guild) : null,
                        roles: t.roles,
                        className: cd.Ei,
                    }),
                ],
            }),
            g && !m
                ? (0, s.jsx)("div", {
                      className: cd.Se,
                      children: (0, s.jsx)(s5.Q, {
                          textVariant: "body-xs/medium",
                          variant: "secondary",
                          size: "sm",
                          onClick: _,
                          text: K.intl.string(K.t.xdCLeM),
                      }),
                  })
                : null,
            (0, s.jsxs)("div", {
                className: o()(cd.qr, { [cd.iK]: g }),
                children: [
                    g && m ? (0, s.jsx)("div", { className: cd.D7 }) : null,
                    (0, s.jsx)("div", {
                        className: o()(cd.z8, { [cd.it]: g && m }),
                        children: (0, s.jsx)("div", {
                            className: cd.UD,
                            children: (0, s.jsx)(cu, {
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
              className: o()(cd.Gg, { [cd.vk]: m }),
              onClick: C,
              style: j,
              "aria-label": K.intl.string(K.t.dcl9MQ),
              children: N,
          })
        : (0, s.jsx)("div", { className: cd.Gg, role: "group", "aria-labelledby": c, children: N });
}
function cu(e) {
    let {
            invite: t,
            profile: n,
            isMemberOfGuild: i,
            message: l,
            submitting: a,
            onTransitionToInviteChannel: o,
            onAcceptInstantInvite: d,
        } = e,
        { guildId: c, ctaType: u } = (0, ci.Ay)(n, ci.cn.INVITE, t.code),
        { analyticsLocations: m } = (0, x.Ay)(f.A.INVITE_EMBED),
        h = r.useCallback(() => {
            let e = i ? "transition" : "accept";
            (0, dD.he)(
                {
                    invite: t,
                    action: e,
                    inviter_id: l.author.id,
                    invite_message_id: l.id,
                    invite_instance_id: (0, l4._U)(t.code, l.id),
                },
                m,
            );
        }, [t, l, m, i]);
    return null == u
        ? null
        : (0, s.jsx)(cs.Y, {
              guildId: c,
              ctaType: u,
              submitting: a,
              onGoToGuild: o,
              onAcceptInvite: d,
              onStartApplication: d,
              onComplete: h,
          });
}
function cm(e) {
    let t,
        n,
        { author: i, banned: l } = e,
        a = r.useId();
    return (
        (0, u.bG)([k.default], () => k.default.getId()) === i.id
            ? ((n = K.intl.string(K.t.HfUzlI)), (t = K.intl.string(K.t.y7uT5j)))
            : l
              ? ((n = K.intl.string(K.t.OMfs8i)), (t = K.intl.string(K.t["57nBty"])))
              : ((n = K.intl.string(K.t.OMfs8i)), (t = K.intl.string(K.t["p/zTYn"]))),
        (0, s.jsxs)(i0.A, {
            className: l5.TV,
            role: "group",
            "aria-labelledby": a,
            children: [
                (0, s.jsx)(p.E, {
                    variant: "body-sm/medium",
                    color: "text-muted",
                    className: l5.JO,
                    lineClamp: 1,
                    children: n,
                }),
                (0, s.jsx)(i0.A.Body, {
                    children: (0, s.jsxs)("div", {
                        className: l5.iH,
                        children: [
                            (0, s.jsx)(i0.A.Icon, { expired: !0 }),
                            (0, s.jsx)(i0.A.Info, {
                                expired: !0,
                                title: K.intl.string(K.t["Jhx/ud"]),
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
var ch = n(616356);
function cg(e) {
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
            [ch.A],
            () => (null != n && null != n.target_user ? ch.A.getActiveStreamForUser(n.target_user.id, c) : null),
            [n, c],
        ),
        g = (0, u.bG)(
            [ch.A],
            () => (null != n && null != n.target_user ? ch.A.getStreamForUser(n.target_user.id, c) : null),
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
            invite_instance_id: (0, l4._U)(n.code, a.id),
            invite_channel_type: n.channel?.type,
            embed_type: "streaming_invite",
            location_stack: p,
        },
    });
    let A = null != n && n.target_type === dW.y.STREAM && null != n.target_user && null != h,
        I =
            null != n &&
            null != g &&
            null != n.channel &&
            null != n.guild &&
            g.channelId === n.channel.id &&
            g.guildId === n.guild.id;
    ey()(null != n, "Invite cannot be null");
    let { target_type: E, target_user: v } = n;
    ey()(E === dW.y.STREAM && null != v, "invalid streaming invite");
    let C = i === v.id,
        _ = n.state === es.elq.ACCEPTING,
        j = r.useCallback(() => {
            let e = "noop";
            (A ? (o(), (e = "transition")) : (d(), (e = "accept")),
                (0, dD.he)(
                    {
                        invite: n,
                        action: e,
                        inviter_id: a.author.id,
                        invite_message_id: a.id,
                        invite_instance_id: (0, l4._U)(n.code, a.id),
                    },
                    p,
                ));
        }, [n, a, p, A, o, d]),
        N = null != l;
    if (null == l) {
        if (null == n.guild) return (0, s.jsx)(i1, {});
        l = (0, dK.DY)(n.guild);
    }
    let y = null != n.channel ? (0, dV.OY)(n.channel) : null,
        b = oV.Ay.getName(v),
        T = A || (!I && N),
        S = K.intl.string(K.t.I6JG46),
        R = "active";
    N && !I
        ? ((t = C ? K.intl.string(K.t.oBLoZJ) : K.intl.formatToPlainString(K.t["0QJmA+"], { name: b })),
          (S = K.intl.string(K.t.Wdi5E1)))
        : ((R = "active"),
          A && ((S = K.intl.string(K.t.Q1W99y)), (R = "secondary")),
          (t = C ? K.intl.string(K.t["4hyaHu"]) : K.intl.formatToPlainString(K.t.QmlLEq, { name: b })));
    let k =
        m === l.id && null != y
            ? (0, s.jsx)(i0.A.Channel, { channel: y })
            : K.intl.formatToPlainString(K.t.u0vaDE, { guildName: l.name });
    return (0, s.jsxs)(i0.A, {
        children: [
            (0, s.jsx)(i0.A.Header, { text: K.intl.string(K.t["wS+5Wb"]) }),
            (0, s.jsxs)(i0.A.Body, {
                children: [
                    (0, s.jsxs)("div", {
                        className: l5.iH,
                        children: [
                            (0, s.jsx)(i0.A.Icon, { guild: l, onClick: N && I ? j : void 0 }),
                            (0, s.jsx)(i0.A.Info, { title: t, onClick: N && I ? j : void 0, children: k }),
                        ],
                    }),
                    (0, s.jsx)(eh.$, { onClick: j, loading: _, disabled: T, variant: R, text: S }),
                ],
            }),
        ],
    });
}
var cp = n(952270),
    cA = n(652896),
    cf = n(834757),
    cx = n(812020),
    cI = n(607567),
    cE = n(323605);
function cv(e) {
    let { className: t, channel: n, guild: i, onClick: l } = e,
        r = (0, dY.gU)(n, i),
        a = (0, ik.Ay)(n);
    return (0, s.jsxs)(eL.D, {
        onClick: l,
        className: o()(cE.UP, t),
        children: [
            null != r &&
                (0, s.jsx)(r, { className: cE.p, color: "currentColor", size: "custom", width: 12, height: 12 }),
            (0, s.jsx)(p.E, {
                variant: "body-xs/medium",
                lineClamp: 1,
                color: "currentColor",
                children: (0, s.jsxs)(r$.A, { children: [i.name, " / ", a] }),
            }),
            (0, s.jsx)(ij.ChevronSmallRightIcon, {
                className: cE.t4,
                color: "currentColor",
                size: "custom",
                width: 12,
                height: 12,
            }),
        ],
    });
}
var cC = n(575675),
    c_ = n(717421),
    cj = n(95362),
    cN = n(297413),
    cy = n(528944);
function cb(e) {
    let { user: t, guildId: n, channelId: i, nick: l } = e,
        a = r.useRef(null);
    return (0, s.jsx)(sf.A, {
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
                className: cy.nM,
                onClick: i,
                children: [
                    (0, s.jsx)(tp.eu, {
                        src: t.getAvatarURL(n, (0, tA.FT)(tA._3.SIZE_24)),
                        className: cy.my,
                        "aria-label": t.username,
                        size: tA._3.SIZE_24,
                    }),
                    (0, s.jsx)(p.E, {
                        className: cy.Tc,
                        variant: "body-sm/medium",
                        color: "text-default",
                        children: (0, s.jsx)(cN.A, { user: t, nick: l, hideDiscriminator: !0 }),
                    }),
                ],
            });
        },
    });
}
var cT = n(480887);
function cS(e) {
    let { guildId: t, channelId: n, users: i, onHoverOrFocus: l, ...a } = e,
        o = r.useCallback((e) => (0, s.jsx)(cR, { users: e, guildId: t, channelId: n, onHoverOrFocus: l }), [t, n, l]);
    return (0, s.jsx)(rW.Y, { renderPopout: () => o(i), ...a });
}
function cR(e) {
    let { users: t, guildId: n, channelId: i, onHoverOrFocus: l } = e,
        a = r.useRef(null),
        { isHoveringOrFocusing: o } = (0, tV.A)(a);
    return (
        r.useEffect(() => {
            l?.(o);
        }, [l, o]),
        (0, s.jsx)("div", {
            ref: a,
            className: cT.o,
            style: { "--custom-popover-width": "200px" },
            children: (0, s.jsx)(cj.Ip, {
                className: cT.G,
                children: t.map((e) =>
                    (0, s.jsx)(
                        cb,
                        { user: e, guildId: n ?? void 0, channelId: i, nick: aM.Ay.getNickname(n, i, e) },
                        e.id,
                    ),
                ),
            }),
        })
    );
}
var ck = n(768920);
let cL = { mass: 1, tension: 170, friction: 26 };
function cM(e) {
    let { className: t, guildId: n, channelId: i, members: l, ref: a, motion: d } = e,
        c = l.length > 4,
        u = c ? l.slice(0, 3) : l,
        m = c ? l.length - 4 + 1 : 0,
        h = Math.min(c ? u.length + 1 : u.length, 4),
        g = (d?.percentX ?? 0) * 6,
        p = (d?.percentY ?? 0) * 6,
        A = 1 + ((d?.proximity ?? 0) / 2) * 0.08,
        [f, x] = (0, c_.z)(() => ({ x: 0, y: 0, scale: 1, config: cL }));
    return (
        r.useEffect(() => {
            x({ x: g, y: p, scale: A });
        }, [g, p, A, x]),
        (0, s.jsxs)(cC.animated.div, {
            ref: a,
            className: o()(ck.gg, t),
            "data-count": h,
            "aria-hidden": !0,
            style: {
                transform: (0, cC.to)([f.x, f.y, f.scale], (e, t, n) => `translate3d(${e}px, ${t}px, 0) scale(${n})`),
            },
            children: [
                u.map((e, t) =>
                    (0, s.jsx)(
                        "div",
                        {
                            className: ck.my,
                            children: (0, s.jsx)(tw.m, {
                                text: aM.Ay.getName(n, i, e),
                                asContainer: !0,
                                tag: "div",
                                children: (0, s.jsx)(tp.eu, {
                                    src: (function (e, t, n) {
                                        let i = sx.Ay.getMember(t, e.id);
                                        if (null != i) {
                                            let e = (0, D.xT)(i);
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
                c && (0, s.jsx)(cP, { guildId: n, channelId: i, members: l, count: m }, "overflow"),
            ],
        })
    );
}
function cP(e) {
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
    return (0, s.jsx)(cS, {
        targetElementRef: a,
        guildId: t,
        channelId: n,
        users: i,
        shouldShow: d,
        onHoverOrFocus: c,
        children: (e) =>
            (0, s.jsx)("div", {
                className: o()(ck.my, ck.k2),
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
var cO = n(183751);
function cD(e) {
    let { invite: t, message: n, guild: i, onTransitionToInviteChannel: l, onAcceptInstantInvite: a } = e,
        d = r.useRef(null),
        c = i ?? null;
    null == c && null != t.guild && (c = dK.DY(t.guild));
    let m = null != t.channel ? (0, dV.OY)(t.channel) : null;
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
        g = (0, u.bG)([cI.Ay], () => (h ? cI.Ay.getVoiceStatesForChannelAlt(m.id, c.id) : []), [m.id, c.id, h]),
        { label: A, sublabel: I } = (function (e) {
            let { currentUserId: t, author: n, voiceStates: i } = e,
                l = n.id === t,
                s = i.length > 0,
                r = i.some((e) => e.user?.id === n.id),
                a = i.length - !!r;
            if (!s)
                return {
                    label: l ? K.intl.string(K.t.DVDvCD) : K.intl.string(K.t.TY77rq),
                    sublabel: K.intl.string(K.t.wM2WTM),
                };
            let o = r ? K.t["2RWMFV"] : K.t.IWXzHV,
                d = r ? K.t.Da7tZx : K.t["3VbQvv"];
            return { label: l ? K.intl.format(o, { othersCount: a }) : K.intl.format(d, { othersCount: a }) };
        })({ currentUserId: (0, u.bG)([k.default], () => k.default.getId()), author: n.author, voiceStates: g }),
        E = (0, u.bG)([n9.A], () => null != n9.A.getGuild(c.id), [c.id]),
        v = (0, u.bG)([ea.Ay], () => ea.Ay.getVoiceChannelId() === m.id, [m.id]),
        C = (0, u.bG)([sx.Ay], () => d7([sx.Ay], t), [t]),
        _ = t.state === es.elq.ACCEPTING,
        { analyticsLocations: j } = (0, x.Ay)(f.A.INVITE_EMBED),
        N = (0, l4._U)(t.code, n.id),
        y = (function (e) {
            let { invite: t, message: n, voiceStates: i, guildId: l, channelId: s } = e;
            return (0, u.bG)(
                [ch.A, cx.A],
                () => {
                    if ((0, dB.G4)(t) && null != t.target_user) {
                        let e = ch.A.getStreamForUser(t.target_user.id, l);
                        if (null != e && e.channelId === s) return e;
                    }
                    let e = n.author.id;
                    if (i.some((t) => t.voiceState.userId === e && t.voiceState.selfStream)) {
                        let t = ch.A.getStreamForUser(e, l);
                        if (null != t && t.channelId === s) return t;
                    }
                    let r = i
                        .filter((t) => t.voiceState.selfStream && t.voiceState.userId !== e)
                        .map((e) => e.voiceState.userId);
                    if (0 === r.length) return null;
                    for (let e of [...r].sort((e, t) => {
                        let n = cx.A.getUserAffinity(e)?.vcProbability ?? 0;
                        return (cx.A.getUserAffinity(t)?.vcProbability ?? 0) - n;
                    })) {
                        let t = ch.A.getStreamForUser(e, l);
                        if (null != t && t.channelId === s) return t;
                    }
                    return null;
                },
                [t, n, i, l, s],
            );
        })({ invite: t, message: n, voiceStates: g, guildId: c.id, channelId: m.id }),
        b = (0, cf.AO)(y),
        T = null != y,
        S = r.useCallback(() => {
            let e = E ? "transition" : "accept";
            (E ? l() : a(),
                (0, dD.he)(
                    {
                        invite: t,
                        action: e,
                        inviter_id: n.author.id,
                        invite_message_id: n.id,
                        invite_instance_id: N,
                        application_id: b?.id ?? void 0,
                        stream_key: null != y ? (0, cA._z)(y) : void 0,
                        number_of_users_in_channel: g.length,
                    },
                    j,
                ));
        }, [t, n, j, N, E, b, y, g.length, l, a]),
        R = r.useCallback(() => {
            (E ? (0, sU.iN)(m.id) : a({ autoJoin: !1 }),
                eH.default.track(es.HAw.VOICE_INVITE_EMBED_BREADCRUMB_CLICKED, {
                    invite_code: t.code,
                    invite_guild_id: c.id,
                    invite_channel_id: m.id,
                    invite_instance_id: N,
                    is_member: E,
                    application_id: b?.id ?? null,
                    stream_key: null != y ? (0, cA._z)(y) : null,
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
    let M = (0, u.bG)([ou.Ay], () => ou.Ay.useReducedMotion),
        P = r.useRef(null),
        [O, D] = r.useState({ percentX: 0, percentY: 0, proximity: 0 }),
        G = (0, u.bG)(
            [cx.A],
            () => {
                let e = g.map((e) => e.user),
                    t = e.find((e) => e.id === n.author.id),
                    i = e
                        .filter((e) => e.id !== n.author.id)
                        .sort((e, t) => {
                            let n = cx.A.getUserAffinity(e.id)?.vcProbability ?? 0;
                            return (cx.A.getUserAffinity(t.id)?.vcProbability ?? 0) - n;
                        });
                return null != t ? [t, ...i] : i;
            },
            [g, n.author.id],
        ),
        U = r.useMemo(() => tm().throttle(D, 20), [D]);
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
            (U.cancel(), D({ percentX: 0, percentY: 0, proximity: 0 }));
        }, [U]);
    return (0, s.jsxs)("div", {
        className: cO.kL,
        children: [
            (0, s.jsxs)("div", {
                ref: P,
                className: cO.hw,
                onMouseMove: w,
                onMouseLeave: B,
                children: [
                    (0, s.jsx)("div", { className: cO.ys }),
                    (0, s.jsx)("div", { className: cO.r$, style: { "--custom-number-of-dots": 20 } }),
                    (0, s.jsxs)("div", {
                        className: cO.rf,
                        children: [
                            (0, s.jsxs)("div", {
                                className: o()(cO.Qs, { [cO.tE]: 0 === G.length }),
                                children: [
                                    (0, s.jsx)(cv, { channel: m, guild: c, onClick: R }),
                                    (0, s.jsxs)("div", {
                                        className: cO.WD,
                                        children: [
                                            (0, s.jsx)(p.E, {
                                                variant: "body-md/medium",
                                                children: (0, s.jsx)(r$.A, { lineClamp: 3, delay: 150, children: A }),
                                            }),
                                            null != I
                                                ? (0, s.jsx)(p.E, {
                                                      variant: "body-sm/normal",
                                                      className: cO.$B,
                                                      children: (0, s.jsx)(r$.A, { delay: 150, children: I }),
                                                  })
                                                : null,
                                        ],
                                    }),
                                ],
                            }),
                            G.length > 0
                                ? (0, s.jsx)("div", {
                                      className: cO.RE,
                                      children: (0, s.jsx)(cM, {
                                          ref: d,
                                          guildId: c.id,
                                          channelId: m.id,
                                          members: G,
                                          motion: O,
                                      }),
                                  })
                                : null,
                        ],
                    }),
                    (0, s.jsx)("div", {
                        className: cO.xk,
                        children: (0, s.jsx)(eh.$, {
                            onClick: S,
                            loading: _,
                            variant: v ? "secondary" : "active",
                            fullWidth: !0,
                            disabled: !C,
                            text: v ? K.intl.string(K.t["3xjX0U"]) : K.intl.string(K.t.gpqgah),
                        }),
                    }),
                ],
            }),
            (0, s.jsxs)("div", {
                className: cO.qr,
                children: [
                    (0, s.jsx)(cp.EyeSlashIcon, { size: "custom", color: "currentColor", className: cO.Dq }),
                    (0, s.jsx)(p.E, {
                        variant: "body-sm/medium",
                        color: "currentColor",
                        lineClamp: 1,
                        children: K.intl.string(K.t.fkg9mQ),
                    }),
                ],
            }),
        ],
    });
}
function cG(e) {
    let { code: t, message: n, getAcceptInviteContext: i } = e,
        {
            invite: l,
            inviteError: a,
            transientResolveFailure: o,
        } = (0, u.cf)(
            [dz.A],
            () => ({
                invite: dz.A.getInvite(t),
                inviteError: dz.A.getInviteError(t),
                transientResolveFailure: dz.A.isTransientResolveFailure(t),
            }),
            [t],
        ),
        [d, c] = r.useState(() => ({ code: t, pending: (0, dH.Gz)(t) })),
        m = d.pending;
    d.code !== t && ((m = (0, dH.Gz)(t)), c({ code: t, pending: m }));
    let h = r.useEffectEvent(() => ({ inviteInstanceId: (0, l4._U)(t, n.id) })),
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
        let n = (0, dH.WL)(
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
        I = (0, u.bG)([n9.A], () => (l?.guild != null ? n9.A.getGuild(l.guild.id) : null), [l]),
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
        C = (0, u.bG)([dU.Ay], () => dU.Ay.getGuildScheduledEvent(A.guild_scheduled_event?.id), [A]);
    function _() {
        null != A.channel && dD.Ay.transitionToInvite(A, { forceTransition: !0 });
    }
    function j() {
        let { autoJoin: e } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        function n() {
            dD.Ay.acceptInviteAndTransitionToInviteChannel({
                inviteKey: t,
                context: i("Invite Button Embed", t),
                autoJoin: e,
            });
        }
        let s = null == I && l?.guild != null ? dK.DY(l.guild) : I;
        (0, dF.g0)({
            guildId: l?.guild?.id ?? null,
            guild: s,
            isMember: null != I,
            analyticsLocations: f,
            onGateConfirm: n,
        }) === dF.Wx.PROCEED && n();
    }
    let N = (0, s.jsx)(ct, {
        onTransitionToInviteChannel: _,
        onAcceptInstantInvite: j,
        currentUserId: v,
        guild: I,
        invite: A,
        message: n,
    });
    switch (A.state) {
        case es.elq.RESOLVING:
            N = (0, s.jsx)(i1, {});
            break;
        case es.elq.EXPIRED:
        case es.elq.BANNED:
            N = (0, s.jsx)(cm, { banned: A.state === es.elq.BANNED, author: n.author });
            break;
        case es.elq.ERROR:
            if (o) return null;
            N = (0, s.jsx)(d1, { author: n.author, inviteError: a });
            break;
        default:
            switch ((0, dB.On)(A)) {
                case dB.Xd.GROUP_DM:
                    N = (0, s.jsx)(d4, {
                        onTransitionToInviteChannel: _,
                        onAcceptInstantInvite: j,
                        currentUserId: v,
                        invite: A,
                        message: n,
                    });
                    break;
                case dB.Xd.FRIEND:
                    N = (0, s.jsx)(d5, { invite: A, message: n, getAcceptInviteContext: i });
                    break;
                default:
                    if ((0, dB.G4)(A)) {
                        if (null != A.channel && (0, dV.OY)(A.channel).isGuildVoice() && null != A.guild && E) {
                            N = (0, s.jsx)(cD, {
                                onTransitionToInviteChannel: _,
                                onAcceptInstantInvite: j,
                                guild: I,
                                invite: A,
                                message: n,
                            });
                            break;
                        }
                        N = (0, s.jsx)(cg, {
                            onTransitionToInviteChannel: _,
                            onAcceptInstantInvite: j,
                            currentUserId: v,
                            message: n,
                            guild: I,
                            invite: A,
                        });
                        break;
                    }
                    if ((0, dB.ly)(A)) {
                        N = (0, s.jsx)(dw.Ay, {
                            guildScheduledEvent: C,
                            guild: A.guild,
                            channel: A.channel,
                            isMember: null != I,
                            onAcceptInstantInvite: j,
                            onTransitionToInviteChannel: _,
                        });
                        break;
                    }
                    if ((0, dB.oK)(A)) {
                        N = (0, s.jsx)(dJ, { invite: A, getAcceptInviteContext: i, message: n });
                        break;
                    }
                    if (null != A.channel && (0, dV.OY)(A.channel).isGuildVoice() && null != A.guild && E) {
                        N = (0, s.jsx)(cD, {
                            onTransitionToInviteChannel: _,
                            onAcceptInstantInvite: j,
                            guild: I,
                            invite: A,
                            message: n,
                        });
                        break;
                    }
                    (0, dG.v)(A) &&
                        (N = (0, s.jsx)(cc, {
                            onTransitionToInviteChannel: _,
                            onAcceptInstantInvite: j,
                            isMemberOfGuild: null != I,
                            invite: A,
                            message: n,
                        }));
            }
    }
    return null != l || m ? (0, s.jsx)(oK.A, { section: es.JJy.INVITE_LINK, children: N }) : null;
}
var cU = n(450568),
    cw = n(860227),
    cB = n(656941),
    cH = n(503002),
    cF = n(123791),
    cV = n(627363);
function cz(e) {
    let { applicationId: t, guildId: n } = e,
        { data: i } = (0, cV.YY)(t);
    return null == i ? null : (0, s.jsx)(cK, { app: i, guildId: n });
}
function cK(e) {
    let { app: t, guildId: i } = e;
    (0, cF.C)(t.id);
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
        icon: cH.ShopSparkleIcon,
        text: K.intl.format(K.t.XDRjs5, { appName: t.name }),
    });
}
var cW = n(349878),
    cY = n(96782),
    cZ = n(367790),
    cX = n(861986),
    cq = n(87221),
    cJ = n(313433);
function c$(e) {
    let { count: t } = e;
    return (0, s.jsxs)("div", {
        className: cJ.kL,
        children: [
            Array.from({ length: t }, (e, t) =>
                (0, s.jsxs)(
                    "div",
                    {
                        className: cJ.Yf,
                        children: [
                            (0, s.jsx)(cq.ImageWarningIcon, { size: "lg", color: n$.A.colors.TEXT_MUTED }),
                            (0, s.jsx)(p.E, {
                                variant: "body-sm/medium",
                                color: "text-muted",
                                children: K.intl.string(K.t.B2xSxL),
                            }),
                        ],
                    },
                    t,
                ),
            ),
            (0, s.jsxs)("div", {
                className: cJ.Fj,
                children: [
                    (0, s.jsx)(ix.CircleInformationIcon, { size: "sm", color: n$.A.colors.TEXT_MUTED }),
                    (0, s.jsx)(p.E, {
                        variant: "body-sm/normal",
                        color: "text-muted",
                        children: K.intl.string(K.t["VGf+K3"]),
                    }),
                ],
            }),
        ],
    });
}
var cQ = n(269849),
    c0 = n(343552),
    c1 = n(371803),
    c2 = n(581619),
    c3 = n(803931);
let c5 = [es.Auw.GIFV],
    c6 = 15 * np.A.Millis.MINUTE,
    c4 = new Set(["discord-developers", "discord-testers", "discord-townhall", "discordgameslab"]),
    c9 = (e) => () => {
        let t = (0, c1.A)(e);
        return null == t
            ? null
            : (0, s.jsx)(o_.A, {
                  width: t.width,
                  height: t.height,
                  src: t.src,
                  url: t.url,
                  format: t.format,
                  className: c3.jj,
              });
    };
function c8(e) {
    let { url: t, image: n, video: i, thumbnail: l, providerName: a, children: o } = e,
        d = r.useMemo(() => (0, c0.bu)(t, n, i, l, a), [t, n, i, l, a]);
    return (0, s.jsx)(lw.G.Provider, { value: d, children: o });
}
class c7 extends r.Component {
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
            ...(null != t ? { invite_instance_id: (0, l4._U)(t, i.id) } : {}),
        };
    };
    shouldRenderInvite(e) {
        let { channel: t } = this.props;
        return !(t.isDM() && !t.isSystemDM() && !t.isGroupDM() && c4.has(e));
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
            case a0.xC.MARK_AS_FALSE_POSITIVE:
                i = (0, s.jsx)(i_, { messageId: e.id, channelId: t.id });
                break;
            case a0.xC.AGE_VERIFICATION_RETRY:
                i = (0, s.jsxs)(s.Fragment, {
                    children: [
                        (0, s.jsx)(ef, { channelId: t.id, messageId: e.id }),
                        (0, em.cc)(t.id, e.id) ? (0, s.jsx)(ej, { channelId: t.id }) : null,
                    ],
                });
                break;
            case a0.xC.CONNECT_TO_TEEN:
                i = (0, s.jsx)(ev, { channelId: t.id });
                break;
            default:
                return null;
        }
        return (0, s.jsx)("div", { className: c3.od, children: i });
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
                                    return (0, s.jsx)(lW, { code: a, message: e });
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
                        cG,
                        { code: l, message: e, getAcceptInviteContext: this.getAcceptInviteContext },
                        l,
                    );
                case tR.I.TEMPLATE:
                    return (0, s.jsx)(l6, { code: l }, l);
                case tR.I.EVENT:
                    return (0, s.jsx)(l$.A, { code: l }, l);
                case tR.I.CHANNEL_LINK:
                    return (0, s.jsx)(oe, { code: l, message: e }, l);
                case tR.I.GUILD_PRODUCT:
                    return (0, s.jsx)(lJ, { code: l }, l);
                case tR.I.SERVER_SHOP:
                    return (0, s.jsx)(ih, { guildId: l }, l);
                case tR.I.SOCIAL_LAYER_STOREFRONT: {
                    let n = (0, rh.rg)(l);
                    if (null == n) return null;
                    let i = n.scopeId;
                    if (n.skuIds.length > 1)
                        return (0, s.jsx)(
                            rH,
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
                        rF.A,
                        {
                            guildId: i,
                            skuId: r,
                            channel: t,
                            customNavigateToSocialLayerStorefront: () => {
                                (0, rm.navigateToSocialLayerStorefrontWithGuildPreview)({ guildId: i });
                            },
                        },
                        l,
                    );
                }
                case tR.I.SOCIAL_LAYER_STOREFRONT_APP: {
                    let n = (0, rh.rg)(l);
                    if (null == n) return null;
                    let i = n.scopeId;
                    if (n.skuIds.length > 1)
                        return (0, s.jsx)(
                            rH,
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
                    return (0, s.jsx)(rF.I, { applicationId: i, skuId: r, channel: t }, l);
                }
                case tR.I.QUESTS_EMBED:
                    return (0, s.jsx)(sL.A, { questId: l }, l);
                case tR.I.GAME_PROFILE:
                    return (0, s.jsx)(lp, { gameId: l, sourceUserId: e.author.id }, l);
                case tR.I.GAME_SERVER_SHARE:
                    return (0, s.jsx)(lU, { code: l }, l);
                case tR.I.USER_PROFILE:
                    return (0, s.jsx)(aZ, { userId: l, guildId: t.guild_id, channelId: t.id, messageId: e.id }, l);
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
                    return (0, s.jsx)(nO, { skuId: e.skuId, tab: e.tab, channel: t }, l);
                }
                case tR.I.EXPERIMENT:
                case tR.I.USER_WISHLIST:
                    return null;
                case tR.I.GAME_ORGANIZATION_INVITE:
                    return (0, s.jsx)(lr, { code: l }, l);
                case tR.I.CONJURE_PROJECT:
                    return (0, s.jsx)(
                        nY,
                        { applicationId: l, guildId: t.guild_id ?? null, channelId: t.id, ticket: (0, nD.iW)(r) },
                        l,
                    );
                default:
                    throw Error(`Unknown coded link type: ${i}`);
            }
        });
    }
    renderGiftCodes(e) {
        let { giftCodes: t, author: n, channel_id: i, type: l, content: r, giftInfo: a } = e,
            o = O.default.getCurrentUser();
        return null != o && t.length > 0
            ? t.map((e) =>
                  (0, s.jsx)(
                      "div",
                      {
                          className: c3.zv,
                          children: (0, s.jsx)(dO, {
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
            : (0, s.jsx)(cZ.A, {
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
        if (0 === h.length || e.isPoll() || (0, aX._c)(e)) return null;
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
                    ...(0, si.Rr)(t, e),
                    original: t.url,
                    srcIsAnimated: (0, c.Lt)(t.flags ?? 0, es.sbO.IS_ANIMATED),
                }))
                .filter((e) => "INVALID" !== e.type)),
            (i = (0, cQ.o)(n, t, "Media Mosaic")),
            { ...(n.length > 1 ? i : (0, cQ.o)([], t, "Media Mosaic")), srcToOpenAtTime: i.srcToSeekOverride }),
            E = (0, c.Lt)(g, es.pr7.IS_VOICE_MESSAGE);
        function v(e, t) {
            let n = (0, c.Lt)(e.originalItem.flags ?? 0, es.sbO.IS_SPOILER) || (0, rV.BV)(l);
            return (0, a1.iW)(e.originalItem, t, n);
        }
        let C = p.map((t) => {
            let n = (0, si.aG)(t),
                i = {
                    message: e,
                    item: (0, cY.rC)(t, o),
                    mediaId: (0, sl.d$)(e.channel_id, e.id, t.id),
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
                    renderAudioComponent: E ? cU.SX : cU.Nj,
                    renderImageComponent: cU.Cr,
                    renderVideoComponent: cU.I1,
                    renderPlaintextFilePreview: cU.R6,
                    renderGenericFileComponent: cU.UB,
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
                    gifFavoriteButton: c9(n),
                    allowFullScreen: this.props.allowFullScreen ?? !this.props.disableComponentInteractivity,
                },
                s = (0, aJ.E)({ proxyURL: t.proxy_url, url: t.url });
            return (
                (i.onOpenInMediaViewer = I[s]),
                s in A && ((i.onClick = A[s]), (i.handlePreloadImage = f[s]), (i.onSeekRequest = x[s])),
                i
            );
        });
        return (0, s.jsx)(cW.A, { items: C });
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
            u = (0, a1.sC)(e, i, o, d);
        if (e.type === es.Auw.GIFT) return null;
        let m = c5.includes(e.type) ? e.url : (e.image?.url ?? e.video?.url);
        return (0, s.jsx)(
            c8,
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
            : (null != e.url && "" !== e.url ? sn.A.parseEmbedTitleWithoutLinks : sn.A.parseEmbedTitle)(t, !0, {
                  channelId: this.props.channel.id,
              });
    renderEmbedDescription = (e, t, n) =>
        e.type === es.Auw.RICH
            ? sn.A.parseRichEmbedText(t, !0, {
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
            let { ModifyMosaicAttachmentModal: i } = await Promise.all([n.e(867138), n.e(570698)]).then(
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
                      c2.zx.has(t.type) ||
                      (0, a$.p6)(t) ||
                      ((0, c.Lt)(t.flags ?? 0, es.iSj.IS_CONTENT_INVENTORY_ENTRY) &&
                          !(
                              0 ===
                                  (i = (e.components ?? []).filter((e) => e.type === l8.I5.CONTENT_INVENTORY_ENTRY))
                                      .length ||
                              i.some((e) => {
                                  let { contentInventoryEntry: t } = e;
                                  return !l7.has(t.content_type);
                              })
                          )) ||
                      (0, a$.V)(t) ||
                      (0, a$.G8)(t) ||
                      (0, a$.Xk)(t) ||
                      (function (e) {
                          let { type: t, url: n } = e;
                          if (t === es.Auw.RICH || null == n) return !1;
                          try {
                              return null != (0, nD.tY)(new URL(n));
                          } catch {
                              return !1;
                          }
                      })(t) ||
                      (0, a$.nL)(t)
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
                          c = (0, a1.sC)(t, e, d, i),
                          u = function () {
                              let d = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                              return (0, s.jsx)(
                                  oa,
                                  {
                                      components: t.components ?? [],
                                      message: e,
                                      gifAutoPlay: n,
                                      getGifFavButton: c9,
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
                                s2.Ay,
                                {
                                    type: s2.Ay.Types.EMBED,
                                    reason: c,
                                    isSingleMosaicItem: !0,
                                    containerStyles: { width: "fit-content" },
                                    children: (e) => u(e),
                                },
                                t.id,
                            )
                          : u();
                  }
                  let r = { renderImageComponent: rY.LL, renderVideoComponent: rY.$o, renderLinkComponent: rY.bU };
                  if (
                      t.type === es.Auw.ARTICLE &&
                      null != t.url &&
                      /^https?:\/\/(?:canary|ptb|www)?\.discord(?:app)?\.com\/store\/skus\/(?:[0-9]+)/.test(t.url) &&
                      null != t.provider &&
                      "Discord" === t.provider.name
                  ) {
                      let i = aQ.A.safeParseWithQuery(t.url);
                      if (null != i && null != i.pathname) {
                          let l = i.pathname.split("/")[3];
                          if (null != l)
                              return (0, s.jsx)(
                                  dN,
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
        return (0, s.jsx)(ol.N, {
            gifAutoPlay: t,
            getGifFavButton: c9,
            getOnMediaItemContextMenu:
                null == r
                    ? void 0
                    : (e) => (t) => {
                          (t.stopPropagation(), t.preventDefault(), r?.(t, e));
                      },
            shouldHideMediaOptions: i,
            enabledContentHarmTypeFlags: n,
            children: (0, s.jsx)(se.Ay, { message: e, shouldDisableInteractiveComponents: l }),
        });
    }
    renderActivityInvite(e) {
        if (null == e.activity) return null;
        let { channel: t, hideInviteEmbedBanner: n, hideActivityInvite: i } = this.props;
        return i ? null : (0, s.jsx)(cB.A, { channel: t, message: e, hideParty: !1, hideInviteEmbedBanner: n });
    }
    renderPublishBump(e) {
        return this.props.channel.type !== es.rbe.GUILD_ANNOUNCEMENT || this.props.isMessageSnapshot
            ? null
            : (0, s.jsx)(td, { channelId: e.channel_id, messageId: e.id });
    }
    renderEphemeralAccessories(e) {
        return (0, a2.ec)(e)
            ? (0, s.jsx)(oC.A, {
                  message: e,
                  onDeleteMessage: () => {
                      A.A.dismissAutomatedMessage(e);
                  },
              })
            : null;
    }
    renderStickersAccessories(e) {
        let t = (0, sS.o6)(e),
            { channel: n, isInteracting: i } = this.props;
        return 0 === t.length
            ? null
            : t.map((e) => (0, s.jsx)(am, { channel: n, isInteracting: i, renderableSticker: e }, e.id));
    }
    renderThreadAccessories(e) {
        if (e.hasFlag(es.pr7.HAS_THREAD) && !1 !== this.props.renderThreadAccessory)
            return (0, s.jsx)(aS, { message: e, compact: this.props.compact });
    }
    renderThreadRoleMentionWarning(e) {
        if (
            e.hasFlag(es.pr7.FAILED_TO_MENTION_SOME_ROLES_IN_THREAD) &&
            this.props.isCurrentUser &&
            !(Date.now() - iM.default.extractTimestamp(e.id) >= c6)
        )
            return (0, s.jsx)("div", { className: c3.xM, children: K.intl.string(K.t.ma8Rs0) });
    }
    renderSuppressConfirmModal() {
        let { channel: e, message: t } = this.props;
        return (0, s.jsxs)(g.M, {
            dismissable: !0,
            header: K.intl.string(K.t.VL1KOk),
            confirmText: K.intl.string(K.t.YEHppG),
            cancelText: K.intl.string(K.t["ETE/oC"]),
            onCancel: () => this.setState({ showSuppressModal: !1 }),
            onConfirm: () => {
                (A.A.suppressEmbeds(e.id, t.id), this.setState({ showSuppressModal: !1 }));
            },
            children: [
                (0, s.jsx)(p.E, {
                    variant: "body-md/normal",
                    color: "text-default",
                    className: c3.IX,
                    children: K.intl.string(K.t["vXZ+Fo"]),
                }),
                (0, s.jsx)(p.E, {
                    variant: "body-md/normal",
                    color: "text-muted",
                    children: K.intl.string(K.t["5j2by3"]),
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
                  header: K.intl.string(K.t.CbTIEo),
                  confirmText: K.intl.string(K.t.kFwAsa),
                  cancelText: K.intl.string(K.t["ETE/oC"]),
                  onCancel: () => this.setState({ showRemoveAttachmentModal: !1, attachmentToDelete: null }),
                  onConfirm: () => {
                      let i = t.attachments.filter((e) => e.id !== n.id);
                      (A.A.patchMessageAttachments(e.id, t.id, i),
                          this.setState({ showRemoveAttachmentModal: !1, attachmentToDelete: null }));
                  },
                  children: (0, s.jsx)(p.E, {
                      variant: "body-md/normal",
                      color: "text-default",
                      className: c3.IX,
                      children: K.intl.string(K.t.faHmO3),
                  }),
              });
    }
    renderInteractionPremiumUpsell(e) {
        let t = e.applicationId;
        return e.type !== d.l.INTERACTION_PREMIUM_UPSELL || null == t
            ? null
            : (0, s.jsx)(cz, { applicationId: t, guildId: this.props.channel.guild_id });
    }
    renderEmbeddedApplicationInstanceEmbed(e) {
        let { application: t, activityInstance: n } = e;
        return null == t || null == n
            ? null
            : (0, s.jsx)(e0.c, {
                  contentClassification: t.content_classification,
                  channel: this.props.channel,
                  variant: "app_embed",
                  children: (0, s.jsx)(ov, {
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
                : (0, s.jsx)(sT, { embedUrl: t.url, message: e, channel: this.props.channel }, t.id),
        );
    }
    renderSafetyPolicyNotice(e) {
        return 1 === e.embeds.length && e.embeds[0].type === es.Auw.SAFETY_POLICY_NOTICE
            ? (0, s.jsx)(rn, { message: e })
            : null;
    }
    renderSafetySystemNotification(e) {
        return 1 === e.embeds.length && e.embeds[0].type === es.Auw.SAFETY_SYSTEM_NOTIFICATION
            ? (0, s.jsx)(ru, { embed: e.embeds[0] })
            : null;
    }
    renderMediaObscureNotice(e) {
        return (0 !== e.attachments.length || 0 !== e.embeds.length || 0 !== e.components.length) && (0, ip.KM)(e)
            ? (0, s.jsx)(iE, { message: e })
            : null;
    }
    renderPoll(e, t) {
        if (null != t) return (0, s.jsx)(sk.A, { message: e, poll: t, className: c3.PM });
    }
    renderShareClientTheme(e) {
        return null != e.sharedClientTheme ? (0, s.jsx)(tb, { message: e }) : null;
    }
    renderReportedMessage(e) {
        if (e.messageSnapshots.length > 0 && (0, sM.Mn)(e, this.props.channel))
            return (0, s.jsx)(s1, { message: e, renderAccessories: this.props.renderAccessories });
    }
    renderForwardedMessage(e) {
        if (e.messageSnapshots.length > 0 && !(0, sM.Mn)(e, this.props.channel))
            return (0, s.jsx)(iK, {
                message: e,
                renderAccessories: this.props.renderAccessories,
                disableComponentInteractivity: this.props.disableComponentInteractivity,
                allowFullScreen: this.props.allowFullScreen,
                onMediaItemContextMenu: this.props.onMediaItemContextMenu,
            });
    }
    renderEditedTag(e, t) {
        return (0, s.jsx)(cX.A, { message: e, compact: t, location: cX.O.AFTER_ACCESSORIES });
    }
    renderRestrictedHiddenMedia(e) {
        let t,
            n,
            i =
                (n =
                    null !=
                    (t = (function (e) {
                        if (!(0, iP.A)(e)) return;
                        let t = e.messageSnapshots[0];
                        if (null != t) return new iD(e, t, 0);
                    })(e))
                        ? t.messageSnapshot.message
                        : e).attachments.length +
                n.embeds.length +
                (0, sS.o6)(n).length;
        return 0 === i
            ? null
            : (0, s.jsx)("div", {
                  id: (0, cw.XL)(e),
                  className: o()(this.props.className, c3.kL),
                  children: (0, s.jsx)(c$, { count: i }),
              });
    }
    render() {
        let { className: e, message: t, poll: n, compact: i } = this.props,
            { showSuppressModal: l, showRemoveAttachmentModal: r } = this.state;
        if (!0 === this.props.restrictedPreview) {
            let n = this.renderForwardedMessage(t);
            return null != n
                ? (0, s.jsx)("div", { id: (0, cw.XL)(t), className: o()(e, c3.kL), children: n })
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
                  id: (0, cw.XL)(t),
                  className: o()(e, c3.kL),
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
function ue(e) {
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
        m = iR.X6.useSetting(),
        h = iR.hD.useSetting(),
        g = iR.rs.useSetting() && !(0, af.A)(e.message),
        p = iR.jW.useSetting() && !1 !== e.renderReactions,
        A = iR.kt.useSetting(),
        f = (0, u.bG)([aq.A], () => null == n.guild_id || aq.A.canChatInGuild(n.guild_id), [n]),
        x = (0, u.bG)([st.A], () => null != n.guild_id && st.A.isLurking(n.guild_id), [n]),
        I = (0, u.bG)([sx.Ay, O.default], () => {
            let e = O.default.getCurrentUser();
            return (null != n.guild_id && null != e ? sx.Ay.getMember(n.guild_id, e.id)?.isPending : null) ?? !1;
        }),
        { canAddNewReactions: E, canManageMessages: v } = (0, u.cf)(
            [te.A],
            () => ({
                canAddNewReactions: f && te.A.can(es.xBc.ADD_REACTIONS, n),
                canManageMessages: te.A.can(es.xBc.MANAGE_MESSAGES, n),
            }),
            [f, n],
        ),
        C = (0, lY.ix)(n.guild_id),
        [, _] = (0, lZ.c)(n.guild_id),
        j = (0, ah.Id)(n),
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
        y = d === i.author.id && j && !r && !(0, a3.x)(i),
        b = i.author.id === d,
        T = i.isFirstMessageInForumPost(n),
        S = (0, a6.A)({
            channel: n,
            canChat: f,
            renderReactions: p,
            canAddNewReactions: E,
            isLurking: x,
            communicationDisabled: _,
            isActiveChannelOrUnarchivableThread: j,
            isAutomodQuarantined: C,
        }),
        R = (0, iy.S)((i.editedTimestamp ?? i.timestamp).valueOf()),
        L = (0, ss.A)(n?.id),
        M = (0, sR.A)(i),
        P = (0, iA.P)(i),
        D = (0, a5.z)(n),
        G = (0, a0._f)(i.id, i.channel_id),
        U = (0, ig._R)(),
        w = (0, ib.U)();
    return (0, s.jsx)(c7, {
        canSuppressEmbeds: N,
        canDeleteAttachments: y,
        ...S,
        disableReactionReads: !!T || S.disableReactionReads,
        ...e,
        hasSpoilerEmbeds: e.hasSpoilerEmbeds && D,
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
function ut(e) {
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
        c = iR.X6.useSetting(),
        u = iR.hD.useSetting(),
        m = iR.rs.useSetting(),
        h = iR.kt.useSetting(),
        g = (0, ib.U)(),
        p = (0, iy.S)((t.editedTimestamp ?? t.timestamp).valueOf()),
        A = (0, ss.A)(n?.id),
        f = (0, iA.P)(t),
        x = (0, a0._f)(t.id, t.channel_id),
        I = (0, sR.A)(t);
    return (0, s.jsx)(c7, {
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
