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
    _ = n(637706),
    I = n(788883),
    m = n(49999),
    A = n(146587);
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
                R = N.getFormatVariableValues(A.intl.currentLocale),
                P = (0, b.n)(g.header, R);
            if (!P.ok) return t;
            let C = (0, b.d)(g.body, R);
            if (!C.ok) return t;
            let M = (0, b.n)(g.button?.copy ?? "", R);
            if (!M.ok) return t;
            let v = (0, l.jsx)(I.A, {
                    componentType: O,
                    componentId: S,
                    promotionId: y,
                    dismissibleContent: r.M.PREMIUM_MARKETING_MOMENT_REMINDER_UPSELL,
                }),
                { icon: h, iconPosition: D, variant: L } = (0, p.xh)({ buttonAction: g.button?.buttonAction });
            function G() {
                return E(m.i.USER_DISMISS);
            }
            let U =
                    null != g.button
                        ? {
                              text: M.content,
                              variant: L ?? "expressive",
                              onClick: (0, p.h3)({
                                  buttonAction: g.button.buttonAction,
                                  deeplinkSection: g.button.deeplinkSection,
                                  applicationId: g.button.navigableStorefrontApplicationId?.value,
                                  shopCollectionId: g.button.shopCollectionId?.value,
                                  giftModalDestination: g.button.giftModalDestination,
                                  onClose: G,
                              }),
                              icon: h,
                              iconPosition: D,
                          }
                        : void 0,
                x = (0, _.C)(g.helpArticle, g.helpArticleId),
                B = null != x ? { text: x.linkText, link: x.url } : void 0,
                F = {
                    targetElementRef: n,
                    title: P.content,
                    body: C.content,
                    textLink: B,
                    position: "right",
                    alignmentStrategy: "edge",
                    align: "top",
                    caretConfig: { align: "start" },
                    onRequestClose: G,
                };
            if (T) {
                let e = { ...F, assetUrl: f ?? "", action: U, disableMediaViewer: !0 };
                return (0, l.jsxs)(l.Fragment, {
                    children: [v, (0, l.jsx)("div", { children: t }), (0, l.jsx)(i.H, { ...e })],
                });
            }
            let k = {
                ...F,
                graphic: null != f ? { type: "image", src: f, aspectRatio: "16/9" } : void 0,
                size: "md",
                actions: null != U ? [U] : void 0,
                gradientColor: "nitro-pink",
            };
            return (0, l.jsxs)(l.Fragment, {
                children: [v, (0, l.jsx)("div", { children: t }), (0, l.jsx)(d.A, { ...k })],
            });
        },
    },
);
