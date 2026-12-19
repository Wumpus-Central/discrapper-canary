var l = n(477900),
    a = n(582128),
    o = n(517352),
    i = n(554146),
    r = n(206248),
    s = n(43105),
    d = n(273185),
    u = n(641436),
    c = n(498470),
    p = n(807098),
    m = n(92551),
    b = n(637706),
    f = n(788883),
    g = n(49999),
    _ = n(146587);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { children: t, targetElementRef: n, dismissPopover: N } = e,
                A = (0, u.uF)(o.oW.PREMIUM_TAB_POPOVER),
                I = (0, p.T)(A?.surface.asset),
                E = a.useMemo(() => null != I && (0, d.r1)(I), [I]);
            if (null == A) return t;
            let { surface: T, id: h, promotionId: y, componentType: S } = A,
                x = A.getFormatVariableValues(_.intl.currentLocale),
                v = (0, m.n)(T.header, x);
            if (!v.ok) return t;
            let O = (0, m.d)(T.body, x);
            if (!O.ok) return t;
            let C = (0, m.n)(T.button?.copy ?? "", x);
            if (!C.ok) return t;
            let R = (0, l.jsx)(f.A, {
                    componentType: S,
                    componentId: h,
                    promotionId: y,
                    dismissibleContent: i.M.PREMIUM_MARKETING_MOMENT_REMINDER_UPSELL,
                }),
                { icon: M, iconPosition: P, variant: L } = (0, c.xh)({ buttonAction: T.button?.buttonAction });
            function D() {
                return N(g.i.USER_DISMISS);
            }
            let j =
                    null != T.button
                        ? {
                              text: C.content,
                              variant: L ?? "expressive",
                              onClick: (0, c.h3)({
                                  buttonAction: T.button.buttonAction,
                                  deeplinkSection: T.button.deeplinkSection,
                                  applicationId: T.button.navigableStorefrontApplicationId?.value,
                                  shopCollectionId: T.button.shopCollectionId?.value,
                                  giftModalDestination: T.button.giftModalDestination,
                                  onClose: D,
                              }),
                              icon: M,
                              iconPosition: P,
                          }
                        : void 0,
                U = (0, b.C)(T.helpArticle, T.helpArticleId),
                G = null != U ? { text: U.linkText, link: U.url } : void 0,
                k = {
                    targetElementRef: n,
                    title: v.content,
                    body: O.content,
                    textLink: G,
                    position: "right",
                    alignmentStrategy: "edge",
                    align: "top",
                    caretConfig: { align: "start" },
                    onRequestClose: D,
                };
            if (E) {
                let e = { ...k, assetUrl: I ?? "", action: j, disableMediaViewer: !0 };
                return (0, l.jsxs)(l.Fragment, {
                    children: [R, (0, l.jsx)("div", { children: t }), (0, l.jsx)(r.H, { ...e })],
                });
            }
            let B = {
                ...k,
                graphic: null != I ? { type: "image", src: I, aspectRatio: "16/9" } : void 0,
                size: "md",
                actions: null != j ? [j] : void 0,
                gradientColor: "nitro-pink",
            };
            return (0, l.jsxs)(l.Fragment, {
                children: [R, (0, l.jsx)("div", { children: t }), (0, l.jsx)(s.A, { ...B })],
            });
        },
    },
);
