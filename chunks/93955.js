n.d(t, { A: () => Q });
var l = n(477900),
    r = n(582128),
    s = n(503698),
    a = n.n(s),
    i = n(855986),
    o = n(331322),
    u = n(834730),
    c = n(406810),
    d = n(534514),
    m = n(866665),
    g = n(408278),
    h = n(885574),
    f = n(975807),
    E = n(688810),
    p = n(812095),
    x = n(288106),
    v = n(604913),
    A = n(65238),
    C = n(773669),
    y = n(975571),
    b = n(304210),
    L = n(324157),
    _ = n(258369),
    I = n(727142);
let S = function (e) {
    let { text: t, icon: n, indicatorColor: r } = e;
    return (0, l.jsxs)("span", {
        className: I.I,
        children: [
            null != r &&
                (0, l.jsx)("svg", {
                    className: I.q,
                    viewBox: "0 0 8 8",
                    "aria-hidden": !0,
                    children: (0, l.jsx)("circle", { cx: "4", cy: "4", r: "3.5", fill: r }),
                }),
            null != n && (0, l.jsx)(n, { size: "xxs", color: "currentColor" }),
            (0, l.jsx)(u.E, { variant: "body-xs/medium", color: "none", children: t }),
        ],
    });
};
var k = n(262056),
    N = n(775602),
    j = n(135996),
    O = n(295986);
let T = function (e) {
    let { assetPath: t, progress: n, progressText: r, progressColor: s } = e,
        a = (0, i.bG)([N.Ay], () => N.Ay.useReducedMotion)
            ? (0, l.jsx)(j.A, { src: t, className: O.C, width: 120, height: 120 })
            : (0, l.jsx)("img", { src: t, alt: "", className: O.C, width: 120, height: 120 });
    return null == n
        ? a
        : (0, l.jsx)("div", {
              className: O.U,
              role: "progressbar",
              "aria-valuenow": n.current,
              "aria-valuemin": 0,
              "aria-valuemax": n.target,
              "aria-valuetext": r ?? void 0,
              children: (0, l.jsx)(k.A, { current: n.current, target: n.target, progressColor: s, children: a }),
          });
};
var R = n(43990),
    D = n(450481),
    M = n(146587),
    w = n(634293);
function P(e) {
    let { product: t, onUseNowClick: n, useNowButtonVariant: r = "overlay-secondary" } = e,
        { handleUseNow: s, isApplying: a } = (0, D.p)({ product: t });
    return (0, l.jsx)("div", {
        className: w.l,
        children: (0, l.jsx)(R.$, {
            variant: r,
            onClick: () => {
                (n?.(), s());
            },
            size: "md",
            fullWidth: !0,
            minWidth: 96,
            loading: a,
            text: M.intl.string(M.t.MAS7uK),
        }),
    });
}
let B = function (e) {
    let {
        promotionRewardStatus: t,
        rewardProduct: n,
        claimRewardButtonVariant: r,
        useNowButtonVariant: s,
        isClaiming: a,
        onClaim: i,
        onUseNowClick: o,
    } = e;
    return t === x.GM.CONSUMED && null != n
        ? (0, l.jsx)(P, { product: n, onUseNowClick: o, useNowButtonVariant: s })
        : t === x.GM.EARNED
          ? (0, l.jsx)("div", {
                className: w.l,
                children: (0, l.jsx)(R.$, {
                    text: M.intl.string(M.t.pVBlCH),
                    variant: r,
                    fullWidth: !0,
                    minWidth: 96,
                    loading: a,
                    onClick: i,
                }),
            })
          : null;
};
var H = n(436733),
    U = n(497901),
    G = n(61750),
    F = n(602051),
    $ = n(119739);
let V = { [v.RB.LIGHT]: "theme-light", [v.RB.DARK]: "theme-dark" },
    K = { [v.RB.LIGHT]: "overlay-secondary", [v.RB.DARK]: "overlay-primary" },
    W = v.RB.DARK;
function z(e, t, n) {
    let l = r.useCallback((n) => (0, _.h)(n, e, t), [e, t]);
    return {
        handleInlineHelpTextClick: l,
        handleClaim: r.useCallback(() => {
            ((0, _.l)(e, t, F.Z.CLAIM_BUTTON_CLICKED), n());
        }, [e, t, n]),
        handleUseNowClick: r.useCallback(() => {
            (0, _.l)(e, t, F.Z.USE_NOW_BUTTON_CLICKED);
        }, [e, t]),
    };
}
function Y(e) {
    let {
            promotion: t,
            surface: n,
            assetPath: r,
            progress: s,
            progressColor: a,
            title: i,
            progressText: d,
            timeLeftText: m,
            contentThemeClassName: g,
            rewardProduct: h,
            claimRewardButtonVariant: f,
            isClaiming: E,
            onClaim: x,
        } = e,
        v = null != s ? d : i,
        { handleInlineHelpTextClick: A, handleClaim: C, handleUseNowClick: y } = z(t, n, x);
    return (0, l.jsxs)(o.B, {
        direction: "horizontal",
        gap: 16,
        align: "center",
        className: g,
        children: [
            (0, l.jsx)(T, { assetPath: r, progress: s, progressText: d, progressColor: a }),
            (0, l.jsxs)(o.B, {
                direction: "vertical",
                gap: 8,
                align: "start",
                className: $._,
                onClick: A,
                children: [
                    null != v &&
                        (0, l.jsx)(u.E, { variant: "body-md/semibold", color: "text-strong", children: (0, p.U)(v) }),
                    null != m && (0, l.jsx)(S, { icon: c.ClockIcon, text: m }),
                    (0, l.jsx)(B, {
                        promotionRewardStatus: t.rewardStatus,
                        rewardProduct: h,
                        claimRewardButtonVariant: f,
                        useNowButtonVariant: f,
                        isClaiming: E,
                        onClaim: C,
                        onUseNowClick: y,
                    }),
                ],
            }),
        ],
    });
}
function q(e) {
    let {
            promotion: t,
            surface: n,
            assetPath: s,
            progress: i,
            progressColor: E,
            backgroundUrl: v,
            title: A,
            description: C,
            progressText: b,
            timeLeftText: L,
            contentThemeClassName: I,
            rewardProduct: N,
            claimRewardButtonVariant: j,
            helpCenterId: O,
            isClaiming: R,
            onClaim: D,
        } = e,
        w = null != O && "" !== O ? y.A.getArticleURL(O) : null,
        { handleInlineHelpTextClick: P, handleClaim: H, handleUseNowClick: U } = z(t, n, D),
        G = r.useCallback(() => {
            null != w && ((0, _.l)(t, n, F.Z.INFO_BUTTON_CLICKED), (0, f.A)(w));
        }, [t, n, w]);
    return (0, l.jsxs)(o.B, {
        direction: "horizontal",
        gap: 16,
        padding: { top: 16, bottom: 16, left: 24, right: 24 },
        align: "center",
        justify: "space-between",
        className: a()($.N, I),
        style: { backgroundImage: `url(${v})` },
        children: [
            (0, l.jsx)(T, { assetPath: s, progress: i, progressText: b, progressColor: E }),
            (0, l.jsxs)(o.B, {
                direction: "vertical",
                gap: 10,
                align: "start",
                className: $._,
                onClick: P,
                children: [
                    (0, l.jsxs)(o.B, {
                        direction: "vertical",
                        gap: 4,
                        align: "start",
                        children: [
                            (0, l.jsx)(d.D, {
                                variant: "heading-lg/semibold",
                                color: "text-strong",
                                children: (0, p.U)(A),
                            }),
                            null != C &&
                                (0, l.jsx)(u.E, {
                                    variant: "body-sm/medium",
                                    color: "text-subtle",
                                    children: (0, p.U)(C),
                                }),
                        ],
                    }),
                    (0, l.jsxs)(o.B, {
                        direction: "horizontal",
                        gap: 8,
                        align: "center",
                        wrap: !0,
                        children: [
                            null != b && (0, l.jsx)(S, { text: b, indicatorColor: E ?? k.W }),
                            null != L && (0, l.jsx)(S, { icon: c.ClockIcon, text: L }),
                        ],
                    }),
                ],
            }),
            (0, l.jsxs)(o.B, {
                direction: "horizontal",
                gap: 8,
                align: "center",
                fullWidth: !1,
                children: [
                    (0, l.jsx)(B, {
                        promotionRewardStatus: t.rewardStatus,
                        rewardProduct: N,
                        claimRewardButtonVariant: j,
                        isClaiming: R,
                        onClaim: H,
                        onUseNowClick: U,
                    }),
                    t.rewardStatus !== x.GM.EARNED &&
                        null != w &&
                        (0, l.jsx)(m.m, {
                            text: M.intl.string(M.t.FdGl5A),
                            ariaHidden: !0,
                            children: (0, l.jsx)(g.K, {
                                "aria-label": M.intl.string(M.t.FdGl5A),
                                icon: h.CircleInformationIcon,
                                variant: "overlay-secondary",
                                size: "md",
                                onClick: G,
                            }),
                        }),
                ],
            }),
        ],
    });
}
function X(e) {
    let { variant: t, surface: n, promotion: s, collectAndClaim: a, rewardProduct: o, isClaiming: u, onClaim: c } = e,
        d = (0, i.bG)([C.default], () => C.default.locale);
    r.useEffect(() => {
        (0, _.l)(s, n, F.Z.PROMO_VIEWED);
    }, [s.id, n]);
    let { shared: m } = a,
        { assets: g, style: h } = m.progressIndicator,
        f = m.helpCenter?.id,
        E = h?.contentTheme ?? W,
        p = (function (e, t) {
            let { hiddenUrl: n, revealedUrl: l } = t;
            switch (e.rewardStatus) {
                case x.GM.IN_PROGRESS:
                    return { assetPath: n ?? l, showProgressRing: !0, timeLeftDate: e.endsAt };
                case x.GM.EARNED:
                    return { assetPath: n ?? l, showProgressRing: !0, timeLeftDate: e.redemptionEndsAt ?? e.endsAt };
                case x.GM.CONSUMED:
                    return { assetPath: l, showProgressRing: !1, timeLeftDate: null };
                default:
                    return null;
            }
        })(s, g.rewardPreview),
        v = (0, U.A)(p?.timeLeftDate);
    if (null == p) return null;
    let { progress: A } = s;
    if (
        (null == A &&
            (s.rewardStatus === x.GM.EARNED || s.rewardStatus === x.GM.CONSUMED) &&
            (A = { current: 4, target: 4, label: "collected" }),
        p.showProgressRing && null == A)
    )
        return null;
    let y = p.showProgressRing && null != A,
        {
            title: b,
            description: I,
            progressText: S,
            timeLeftText: k,
        } = (0, L.MZ)({
            promotion: s,
            promotionProgress: A,
            progressIndicator: m.progressIndicator,
            helpCenterId: f,
            daysRemaining: v,
            locale: d,
        }),
        N = {
            promotion: s,
            surface: n,
            assetPath: p.assetPath,
            progress: y ? A : null,
            progressColor: h?.progressColor,
            backgroundUrl: g.backgroundUrl,
            title: b,
            description: I,
            progressText: S,
            timeLeftText: k,
            contentThemeClassName: V[E],
            rewardProduct: o,
            claimRewardButtonVariant: K[E],
            helpCenterId: f,
            isClaiming: u,
            onClaim: c,
        };
    return "condensed" === t ? (0, l.jsx)(Y, { ...N }) : (0, l.jsx)(q, { ...N });
}
let Q = function (e) {
    let { variant: t, surface: n, collectionId: s } = e,
        a = (0, b.ST)(),
        { analyticsLocations: i } = (0, E.Ay)(),
        o = r.useCallback(
            (e) => {
                (0, G.A)({ product: e, analyticsLocations: i });
            },
            [i],
        ),
        { onClaim: u, isClaiming: c, rewardProduct: d } = (0, H.G)(a, o),
        m = (0, A.XF)(a);
    return null == a || null == m || null == s || m.collectionId !== s
        ? null
        : (0, l.jsx)(X, {
              variant: t,
              surface: n,
              promotion: a,
              collectAndClaim: m,
              rewardProduct: d,
              isClaiming: c,
              onClaim: u,
          });
};
