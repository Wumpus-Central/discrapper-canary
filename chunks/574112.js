(n.d(t, {
    IG: () => v,
    $J: () => b,
    W1: () => L,
    _Q: () => G,
    se: () => k,
    v0: () => D,
    b6: () => x,
    pu: () => w,
    Ps: () => F,
    bg: () => y,
    UR: () => R,
}),
    n(321073),
    n(323874),
    n(14289),
    n(35956),
    n(134528),
    n(947204));
var i = n(115560),
    r = n(323889),
    a = n(412703),
    s = n(73153),
    l = n(975807),
    o = n(438457),
    d = n(144779),
    u = n(7588),
    c = n(249612),
    _ = n(522978),
    E = n(780964),
    f = n(203982),
    A = n(723702),
    h = n(914313),
    I = n(561844),
    p = n(590202),
    m = n(506988);
function g(e, t, n) {
    switch (e) {
        case I.Dq.MAIN_CTA:
            (0, o.r)({
                type: d.F.CLICK_EXTERNAL_ADVERTISER_CTA,
                questContentCTA: p.Cy.GAME_STORE_OPEN_GAME_LINK,
                ...n,
                ...t,
            });
            break;
        case I.Dq.RATING_STAT:
            (0, o.r)({
                type: d.F.CLICK_EXTERNAL_ADVERTISER_CTA,
                questContentCTA: p.Cy.GAME_STORE_OPEN_REVIEWS,
                ...n,
                ...t,
            });
            break;
        case I.Dq.SEE_MORE:
            (0, o.r)({ type: d.F.CLICK_INTERNAL, questContentCTA: p.Cy.EXPAND, ...n, ...t });
    }
}
var T = n(651892),
    S = n(792620),
    N = n(577090),
    C = n(652215),
    O = n(146587);
function R(e) {
    let t = (0, S.t)({ quest: e }) || (0, S.fE)({ quest: e }) || (0, S.I6)(e),
        n = (0, S.uD)(e),
        i = [];
    return (t && i.push(N.fO.DESKTOP), n && i.push(N.fO.CONSOLE), i);
}
function y(e) {
    let t = Object.keys(e.config.taskConfigV2.tasks),
        n = [];
    for (let e of t)
        switch (e) {
            case a.n.PLAY_ON_XBOX:
                n.push(C.fg2.XBOX);
                break;
            case a.n.PLAY_ON_PLAYSTATION:
                n.push(C.fg2.PLAYSTATION);
        }
    return n;
}
function L(e) {
    let t = (0, S.vv)(e),
        n = (0, S.vl)(e),
        i = (0, S.Hi)(e);
    return t || n || i;
}
function b(e) {
    return "xbox" === e.connected_account_type ? C.fg2.XBOX : C.fg2.PLAYSTATION;
}
function D(e, t) {
    let { platformType: n, quest: i } = e;
    ((0, o.r)({
        type: d.F.CLICK_INTERNAL,
        adCreativeType: r.p.QUEST,
        adCreativeId: i.id,
        questContentCTA: t.ctaContent,
        surfaceId: t.content,
        sourceQuestContent: t.sourceQuestContent,
        impressionId: t.impressionId,
    }),
        (0, _.A)({ platformType: n, location: t.ctaContent }));
}
function v(e) {
    return b(e) === C.fg2.XBOX ? O.t["mytEv+"] : O.t.iDiwby;
}
function P(e) {
    if (((0, A.un)() || "ios" === (0, A.R0)()) && e.ios?.iosAppId != null) {
        let t = e.ios.iosAppId.startsWith("id") ? e.ios.iosAppId : `id${e.ios.iosAppId}`;
        return `https://apps.apple.com/app/${t}`;
    }
    return ((0, A.m0)() || "android" === (0, A.R0)()) && e.android?.androidAppId != null
        ? `https://play.google.com/store/apps/details?id=${e.android.androidAppId}`
        : null;
}
function M(e) {
    if ((0, A.m0)() && e.android?.androidAppId != null)
        return {
            url: `https://play.google.com/d?id=${e.android.androidAppId}`,
            os: "android",
            storeAppId: e.android.androidAppId,
            appId: null,
        };
    if ((0, A.un)() && e.ios?.iosAppId != null) {
        let t = e.ios.iosAppId.startsWith("id") ? e.ios.iosAppId.slice(2) : e.ios.iosAppId;
        return { url: `https://apps.apple.com/app/id${t}`, os: "ios", storeAppId: t, appId: parseInt(t, 10) };
    }
    return null;
}
function U(e) {
    let {
        link: t,
        directLink: n,
        inlineStoreParams: i,
        trackOverlayEvent: r,
        trackOverlaySurfaceClick: a,
        appStoreOverlayCarouselScrollContext: s,
        getIosAttribution: o,
        allowExternalOpen: d = !0,
    } = e;
    return (h.OO.getConfig({ location: "quest_open_game_link" }).enabled, d && (0, l.A)(t), Promise.resolve(!1));
}
function w(e, t) {
    let n,
        a,
        s,
        l = (0, T.Jx)(e.config),
        _ = null == (n = e.config.ctaConfig) ? null : P({ url: (0, T.Jx)(e.config), android: n.android, ios: n.ios });
    (null != _ && (l = _),
        (function (e) {
            try {
                return new URL(e).searchParams.has("dclid");
            } catch {
                return !1;
            }
        })(l) &&
            (l = (function (e, t) {
                try {
                    let n = new URL(e);
                    return (n.searchParams.set("dclid", t), n.toString());
                } catch {
                    return e;
                }
            })(l, (s = (0, i.A)()))));
    let { impressionId: E } = t,
        A = null != E ? (0, u.vV)(e.config.ctaConfig?.ios?.iosAppId != null, t.sourceQuestContent, e.id) : null;
    (f._.dispatch(C.jej.QUEST_GAME_LINK_OPENED),
        U({
            link: l,
            directLink: _,
            inlineStoreParams:
                null == (a = e.config.ctaConfig)
                    ? null
                    : M({ url: (0, T.Jx)(e.config), android: a.android, ios: a.ios }),
            trackOverlayEvent: (n, i, r, a, s) =>
                (0, I.eA)({
                    quest: e,
                    trackingCtx: t,
                    inlineStoreAppId: i,
                    overlayVariant: r,
                    event: n,
                    timeSpentMs: a,
                    overlaySurface: s,
                }),
            trackOverlaySurfaceClick: (n) =>
                (function (e) {
                    let { questId: t, trackingCtx: n, overlaySurface: i } = e;
                    g(
                        i,
                        {
                            surfaceId: m.uF.CUSTOM_APP_STORE_OVERLAY,
                            sourceQuestContent: n.sourceQuestContent,
                            questContentPosition: n.position,
                            impressionId: n.impressionId,
                        },
                        { adCreativeType: r.p.QUEST, adCreativeId: t },
                    );
                })({ questId: e.id, trackingCtx: t, overlaySurface: n }),
            appStoreOverlayCarouselScrollContext: { questId: e.id },
            getIosAttribution: null != A && null != E ? () => (0, c.FW)({ impressionId: E }) : void 0,
        }).then((n) => {
            "custom" === n
                ? (0, o.r)({
                      type: d.F.CLICK_INTERNAL,
                      ...(t.adCreative ?? { adCreativeType: r.p.QUEST, adCreativeId: e.id }),
                      questContentCTA: p.Cy.OPEN_CUSTOM_APP_STORE,
                      surfaceId: t.content,
                      sourceQuestContent: t.sourceQuestContent,
                      questContentPosition: t.position,
                      impressionId: t.impressionId,
                      clickId: s,
                  })
                : (0, o.r)({
                      type: d.F.CLICK_EXTERNAL_ADVERTISER_CTA,
                      ...(t.adCreative ?? { adCreativeType: r.p.QUEST, adCreativeId: e.id, quest: e }),
                      questContentCTA: t.ctaContent,
                      surfaceId: t.content,
                      sourceQuestContent: t.sourceQuestContent,
                      questContentPosition: t.position,
                      impressionId: t.impressionId,
                      clickId: s,
                  });
        }));
}
function G(e, t) {
    let { adContentId: n, adCreativeType: i, cta: r } = e;
    return (function (e, t, n) {
        let { adContentId: i, adCreativeType: r, cta: a } = e,
            { preferExternalAppStore: s } = n,
            _ = a.url,
            E = P(a);
        (null != E && (_ = E), f._.dispatch(C.jej.QUEST_GAME_LINK_OPENED));
        let { impressionId: A } = t,
            h = null != A ? (0, u.vV)(a.ios?.iosAppId != null, t.sourceQuestContent, i) : null,
            T = M(a),
            S = null != h && null != A ? () => (0, c.FW)({ impressionId: A }) : void 0;
        function N(e) {
            "custom" === e
                ? (0, o.r)({
                      type: d.F.CLICK_INTERNAL,
                      adCreativeType: r,
                      adCreativeId: i,
                      questContentCTA: p.Cy.OPEN_CUSTOM_APP_STORE,
                      surfaceId: t.content,
                      sourceQuestContent: t.sourceQuestContent,
                      questContentPosition: t.position,
                      impressionId: t.impressionId,
                  })
                : (0, o.r)({
                      type: d.F.CLICK_EXTERNAL_ADVERTISER_CTA,
                      adCreativeType: r,
                      adCreativeId: i,
                      questContentCTA: t.ctaContent,
                      surfaceId: t.content,
                      sourceQuestContent: t.sourceQuestContent,
                      questContentPosition: t.position,
                      impressionId: t.impressionId,
                  });
        }
        return s && null == S
            ? ((0, l.A)(_), N(!1), Promise.resolve(!1))
            : U({
                  link: _,
                  directLink: E,
                  inlineStoreParams: T,
                  trackOverlayEvent: (e, n, a, s, l) =>
                      (0, I.YE)({
                          adContentId: i,
                          adCreativeType: r,
                          trackingCtx: t,
                          inlineStoreAppId: n,
                          overlayVariant: a,
                          event: e,
                          timeSpentMs: s,
                          overlaySurface: l,
                      }),
                  trackOverlaySurfaceClick: (e) =>
                      (function (e) {
                          let { adContentId: t, adCreativeType: n, trackingCtx: i, overlaySurface: r } = e;
                          g(
                              r,
                              {
                                  surfaceId: m.uF.CUSTOM_APP_STORE_OVERLAY,
                                  sourceQuestContent: i.sourceQuestContent,
                                  questContentPosition: i.position,
                                  impressionId: i.impressionId,
                              },
                              { adCreativeType: n, adCreativeId: t },
                          );
                      })({ adContentId: i, adCreativeType: r, trackingCtx: t, overlaySurface: e }),
                  appStoreOverlayCarouselScrollContext: { adContentId: i },
                  getIosAttribution: S,
              }).then((e) => (N(e), e));
    })({ adContentId: n, adCreativeType: i, cta: r }, t, { preferExternalAppStore: !1 });
}
function x(e, t) {
    let { quest: i } = e;
    ((0, o.r)({
        type: d.F.CLICK_INTERNAL,
        adCreativeType: r.p.QUEST,
        adCreativeId: i.id,
        questContentCTA: t.ctaContent,
        surfaceId: t.content,
        sourceQuestContent: t.sourceQuestContent,
        impressionId: t.impressionId,
        questContentPosition: t.position,
    }),
        (function () {
            {
                let { openUserSettings: e } = n(766075);
                e(E.WebUserSettings.CONNECTIONS_CATEGORY);
            }
        })());
}
function k(e, t) {
    let { quest: n } = e;
    (0, o.r)({
        type: d.F.CLICK_INTERNAL,
        adCreativeType: r.p.QUEST,
        adCreativeId: n.id,
        questContentCTA: t.ctaContent,
        surfaceId: t.content,
        sourceQuestContent: t.sourceQuestContent,
        impressionId: t.impressionId,
        questContentPosition: t.position,
        questContentRowIndex: t.rowIndex,
    });
    let i = y(n);
    if (1 === i.length) return (0, _.A)({ platformType: i.at(0) });
    s.h.dispatch({
        type: "CONNECTIONS_GRID_MODAL_SHOW",
        onComplete: (e) => (0, _.A)({ platformType: e }),
        includedPlatformTypes: new Set(i),
        includeApplicationConnections: !1,
    });
}
function F(e, t, n) {
    let { quest: i } = e;
    return (
        (0, o.r)({
            type: d.F.CLICK_INTERNAL,
            adCreativeType: r.p.QUEST,
            adCreativeId: i.id,
            questContentCTA: t.ctaContent,
            surfaceId: t.content,
            sourceQuestContent: t.sourceQuestContent,
            impressionId: t.impressionId,
            questContentPosition: t.position,
            questContentRowIndex: t.rowIndex,
        }),
        (0, _.A)({ platformType: n })
    );
}
