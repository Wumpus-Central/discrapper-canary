var l = n(477900),
    o = n(582128),
    a = n(517352),
    r = n(554146),
    i = n(206248),
    d = n(43105),
    s = n(273185),
    u = n(641436),
    p = n(498470),
    c = n(807098),
    b = n(92551),
    m = n(637706),
    _ = n(788883),
    A = n(49999),
    I = n(146587);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { children: t, targetElementRef: n, dismissPopover: E } = e,
                N = (0, u.uF)(a.oW.PREMIUM_TAB_POPOVER),
                f = (0, c.T)(N?.surface.asset),
                T = o.useMemo(() => null != f && (0, s.r1)(f), [f]);
            if (null == N) return t;
            let { surface: g, id: S, promotionId: y, componentType: O } = N,
                M = N.getFormatVariableValues(I.intl.currentLocale),
                P = (0, b.n)(g.header, M);
            if (!P.ok) return t;
            let C = (0, b.d)(g.body, M);
            if (!C.ok) return t;
            let R = (0, b.n)(g.button?.copy ?? "", M);
            if (!R.ok) return t;
            let h = (0, l.jsx)(_.A, {
                    componentType: O,
                    componentId: S,
                    promotionId: y,
                    dismissibleContent: r.M.PREMIUM_MARKETING_MOMENT_REMINDER_UPSELL,
                }),
                { icon: v, iconPosition: L, variant: D } = (0, p.xh)({ buttonAction: g.button?.buttonAction });
            function U() {
                return E(A.i.USER_DISMISS);
            }
            let x =
                    null != g.button
                        ? {
                              text: R.content,
                              variant: D ?? "expressive",
                              onClick: (0, p.h3)({
                                  buttonAction: g.button.buttonAction,
                                  deeplinkSection: g.button.deeplinkSection,
                                  applicationId: g.button.navigableStorefrontApplicationId?.value,
                                  shopCollectionId: g.button.shopCollectionId?.value,
                                  giftModalDestination: g.button.giftModalDestination,
                                  onClose: U,
                              }),
                              icon: v,
                              iconPosition: L,
                          }
                        : void 0,
                G = (0, m.C)(g.helpArticle, g.helpArticleId),
                B = null != G ? { text: G.linkText, link: G.url } : void 0,
                F = {
                    targetElementRef: n,
                    title: P.content,
                    body: C.content,
                    textLink: B,
                    position: "right",
                    alignmentStrategy: "edge",
                    align: "top",
                    caretConfig: { align: "start" },
                    onRequestClose: U,
                };
            if (T) {
                let e = { ...F, assetUrl: f ?? "", action: x, disableMediaViewer: !0 };
                return (0, l.jsxs)(l.Fragment, {
                    children: [h, (0, l.jsx)("div", { children: t }), (0, l.jsx)(i.H, { ...e })],
                });
            }
            let k = {
                ...F,
                graphic: null != f ? { type: "image", src: f, aspectRatio: "16/9" } : void 0,
                size: "md",
                actions: null != x ? [x] : void 0,
                gradientColor: "nitro-pink",
            };
            return (0, l.jsxs)(l.Fragment, {
                children: [h, (0, l.jsx)("div", { children: t }), (0, l.jsx)(d.A, { ...k })],
            });
        },
    },
);
