n.d(t, { A: () => C });
var i = n(582128),
    r = n(379197),
    a = n(488430),
    s = n(517352),
    l = n(855986),
    o = n(554146),
    d = n(192308),
    u = n(543862),
    c = n(263775),
    _ = n(641436),
    E = n(412260),
    f = n(457421),
    A = n(327019),
    h = n(174929),
    I = n(807098),
    p = n(894585);
function m(e) {
    if ("" === e) return;
    let t = new Date(e);
    return Number.isNaN(t.getTime()) ? void 0 : t;
}
function g(e) {
    let t = null != e && "" !== e.lightUrl ? e.lightUrl : void 0,
        n = null != e && "" !== e.darkUrl ? e.darkUrl : void 0;
    if (null != t || null != n) return { srcLightHovered: t, srcDarkHovered: n };
}
let T = {
    [h.s.UNSPECIFIED]: void 0,
    [h.s.SM_TILE]: A.l.SM_TILE,
    [h.s.MD_TILE]: A.l.MD_TILE,
    [h.s.LG_TILE]: A.l.LG_TILE,
    [h.s.VIDEO_TILE]: A.l.VIDEO_TILE,
};
var S = n(212407),
    N = n(49999);
let C = function () {
    let { campaignOptions: e, dismissCampaignMarketing: t } = (function () {
            var e, t;
            let n,
                r,
                a = (0, _.uF)(s.oW.SHOP_COACHMARK),
                l =
                    ((e = a?.surface ?? null),
                    (n = (0, I.T)(e?.asset)),
                    (0, i.useMemo)(
                        () =>
                            null == e
                                ? null
                                : {
                                      type: p.FF.COACHMARK,
                                      title: () => e.header,
                                      body: () => e.body,
                                      assetDark: n ?? "",
                                      assetLight: n ?? "",
                                      buttonLabel: "" !== e.buttonLabel ? e.buttonLabel : void 0,
                                      badgeIcon: "" !== e.badgeIcon ? e.badgeIcon : void 0,
                                      badgeText: "" !== e.badgeText ? e.badgeText : void 0,
                                      badgeCountdownEndsAt: m(e.badgeCountdownEndsAt),
                                      showHoverGradient: e.showHoverGradient,
                                      displayType: T[e.displayType],
                                      entryPointBackgroundAssets: g(e.hoverBackground),
                                      version: e.version,
                                  },
                        [n, e],
                    )),
                d = (0, _.uF)(s.oW.SHOP_TAB_TOOLTIP),
                u =
                    ((t = d?.surface ?? null),
                    (r = (0, I.T)(t?.asset)),
                    (0, i.useMemo)(
                        () =>
                            null == t
                                ? null
                                : {
                                      type: p.FF.TAB_TOOLTIP,
                                      title: () => t.header,
                                      body: () => t.body,
                                      asset: r ?? "",
                                      badgeIcon: "" !== t.badgeIcon ? t.badgeIcon : void 0,
                                      badgeText: "" !== t.badgeText ? t.badgeText : void 0,
                                      badgeCountdownEndsAt: m(t.badgeCountdownEndsAt),
                                      showHoverGradient: t.showHoverGradient,
                                      entryPointBackgroundAssets: g(t.hoverBackground),
                                  },
                        [r, t],
                    )),
                E = l ?? u,
                f = (null != l ? a?.promotionId : d?.promotionId) ?? "",
                A = null != E && "" !== f,
                [h, S] = (0, c.Cc)(A ? o.M.SHOP_TAB_TOOLTIP : null, f, void 0, !0);
            return { campaignOptions: A && null != h ? E : null, dismissCampaignMarketing: S };
        })(),
        n = null != e,
        A = (0, l.bG)(
            [E.A],
            () =>
                null != E.A.lastFetchedActivePromotions ||
                (!E.A.isFetchingActivePromotions && null != E.A.lastFetchedActivePromotionsLocale),
        ),
        h = (0, l.bG)([f.A], () => f.A.getMarketingBySurface(r.R.DESKTOP_SHOP_BUTTON)),
        [C] = (0, c.RF)(!A || n ? null : o.M.COLLECTIBLES_SHOP_ENTRY_MARKETING, h?.version ?? 0, void 0, !0),
        O = (0, d.Rv)(),
        R = (0, S.bv)(h),
        y = i.useMemo(
            () =>
                null == C || O
                    ? null
                    : (function (e, t) {
                          if (t?.type === a.G.BADGE)
                              return {
                                  type: p.FF.BADGE,
                                  badgeIcon: t.badgeIcon,
                                  badgeText: t.badgeText,
                                  badgeCountdownEndsAt: t.badgeCountdownEndsAt,
                                  entrypointBackgroundStyle: t.refTargetBackground?.style,
                                  entryPointBackgroundAssets: {
                                      srcDark: e.buttonBGRestingDark,
                                      srcLight: e.buttonBGRestingLight,
                                      srcDarkHovered: e.buttonBGHoverDark,
                                      srcLightHovered: e.buttonBGHoverLight,
                                  },
                                  showHoverGradient: t.showHoverGradient,
                                  version: t.version,
                              };
                          if (t?.type === a.G.COACHMARK) {
                              let e = t.refTargetBackground;
                              return {
                                  type: p.FF.COACHMARK,
                                  title: () => t.title,
                                  body: () => t.body,
                                  assetDark: t.assetDark,
                                  assetLight: t.assetLight,
                                  buttonLabel: t.buttonLabel,
                                  badgeIcon: t.badgeIcon,
                                  badgeText: t.badgeText,
                                  badgeCountdownEndsAt: t.badgeCountdownEndsAt,
                                  showHoverGradient: t.showHoverGradient,
                                  version: t.version,
                                  displayType: t.displayType,
                                  entrypointBackgroundStyle: e?.style,
                                  entryPointBackgroundAssets: {
                                      srcDarkHovered: e?.asset?.hovered?.dark,
                                      srcLightHovered: e?.asset?.hovered?.light,
                                  },
                              };
                          }
                          return t?.type === a.G.TAB_TOOLTIP
                              ? {
                                    type: p.FF.TAB_TOOLTIP,
                                    title: () => t.title,
                                    body: () => t.body,
                                    asset: t.asset,
                                    badgeIcon: t.badgeIcon,
                                    badgeText: t.badgeText,
                                    badgeCountdownEndsAt: t.badgeCountdownEndsAt,
                                    entrypointBackgroundStyle: t.refTargetBackground?.style,
                                    entryPointBackgroundAssets: {
                                        srcDark: e.buttonBGRestingDark,
                                        srcLight: e.buttonBGRestingLight,
                                        srcDarkHovered: e.buttonBGHoverDark,
                                        srcLightHovered: e.buttonBGHoverLight,
                                    },
                                    showHoverGradient: t.showHoverGradient,
                                    version: t.version,
                                }
                              : null;
                      })(R, h),
            [C, O, R, h],
        ),
        L = O ? null : e;
    return {
        shopButtonDisplayOptions: L ?? y,
        dismissShopButtonDC: i.useCallback(
            (e) => {
                if (null != L) {
                    (t(e),
                        null != h &&
                            (0, u.$l)(o.M.COLLECTIBLES_SHOP_ENTRY_MARKETING, h.version, {
                                dismissAction: N.i.AUTO_DISMISS,
                            }));
                    return;
                }
                null != y &&
                    null != h &&
                    (0, u.$l)(o.M.COLLECTIBLES_SHOP_ENTRY_MARKETING, h.version, {
                        dismissAction: e,
                        version: h.version,
                    });
            },
            [L, y, t, h],
        ),
    };
};
