t.d(n, { K: () => C, A: () => E });
var l = t(477900);
t(582128);
var a = t(503698),
    r = t.n(a),
    i = t(536001),
    s = t(402883),
    o = t(331322),
    d = t(834730),
    u = t(534514),
    c = t(329921),
    m = t(280336),
    g = t(747556),
    f = t(160733),
    x = t(710778),
    h = t(140735),
    p = t(260981),
    A = t(540418),
    b = t(907085),
    v = t(179820),
    y = t(792996),
    j = t(381134);
function N(e) {
    let { rarity: n, className: t } = e,
        a = (function (e) {
            switch (e) {
                case i.x.COMMON:
                    return { Icon: p.ExperimentalCommonIcon, className: j.e8, label: y.intl.string(y.t.L0K5ci) };
                case i.x.RARE:
                    return { Icon: A.ExperimentalRareIcon, className: j.D3, label: y.intl.string(y.t["sTx/5z"]) };
                case i.x.EPIC:
                    return { Icon: b.ExperimentalEpicIcon, className: j.mk, label: y.intl.string(y.t.RD8RiN) };
                case i.x.MYTHIC:
                    return { Icon: v.ExperimentalMythicIcon, className: j.nM, label: y.intl.string(y.t.vqc1ol) };
                default:
                    return null;
            }
        })(n);
    if (null == a) return null;
    let { Icon: s, className: o, label: d } = a;
    return (0, l.jsx)("div", {
        role: "img",
        "aria-label": d,
        className: r()(j.Tc, o, t),
        children: (0, l.jsx)(s, { size: "xxs", color: "currentColor" }),
    });
}
var I = t(460969);
t(518477);
var _ = t(881518);
function C(e) {
    let {
            children: n,
            title: t,
            eyebrow: a,
            body: p,
            screenReaderBody: A = p,
            variant: b = "default",
            badgeImage: v,
            badgeName: y,
            progressCircle: j,
            rarity: C,
            isAnimated: E = !1,
            unlock: S,
            isUnlockPending: R = !1,
            targetElementRef: O,
            onShow: B,
            position: D = "top",
            shouldShow: P,
        } = e,
        T = E && null == j && null == S,
        U = r()({ [_.ce]: null != S || R, [_.Yb]: S?.isStarted }),
        {
            tooltipId: w,
            isVisible: k,
            targetElementRef: G,
            trigger: M,
        } = (0, s.D)({ children: n, targetElementRef: O, delay: 300, onTooltipShow: B, shouldShow: P }),
        $ = null != C && C !== i.x.COMMON,
        L = (0, l.jsxs)(
            "div",
            {
                className: _.Qs,
                style: S?.timingStyle,
                "data-mana-component": "mini-premium-tooltip",
                children: [
                    $ && (0, l.jsx)("div", { className: _.xV, children: (0, l.jsx)(N, { rarity: C }) }),
                    (0, l.jsx)("div", {
                        className: r()(_.fA, { [_.qJ]: T, [_.yH]: R }),
                        "aria-hidden": !0,
                        children:
                            null != S
                                ? S.graphic
                                : (0, l.jsx)(I.BadgeImageWithProgressCircle, {
                                      src: v,
                                      alt: y,
                                      progressCircleText: j?.text,
                                      progressCirclePercent: j?.percent,
                                      progressCircleUrgency: j?.urgency,
                                      compact: !0,
                                  }),
                    }),
                    (0, l.jsxs)(o.B, {
                        gap: 4,
                        align: "center",
                        className: _.i8,
                        children: [
                            null != a &&
                                (0, l.jsx)(d.E, {
                                    variant: "body-sm/medium",
                                    color: "text-subtle",
                                    className: r()(_.UP, U),
                                    children: a,
                                }),
                            (0, l.jsx)(u.D, {
                                variant: "display-sm",
                                color: "text-strong",
                                className: r()(_.DD, { [_.x$]: "nitro" === b }, U),
                                children: t,
                            }),
                            null != p &&
                                (0, l.jsx)(d.E, {
                                    variant: "body-sm/medium",
                                    color: "text-subtle",
                                    className: r()(_.rf, U),
                                    children: p,
                                }),
                            null != S &&
                                (0, l.jsx)("div", {
                                    className: r()(_.BI, { [_.Dp]: S.isStarted }),
                                    children: (0, l.jsx)(d.E, {
                                        variant: "body-sm/normal",
                                        color: "text-default",
                                        children: S.label,
                                    }),
                                }),
                        ],
                    }),
                    null != S &&
                        (0, l.jsxs)("div", {
                            className: _.VU,
                            children: [
                                (0, l.jsx)(c.N, {}),
                                (0, l.jsx)(d.E, {
                                    variant: "body-xs/medium",
                                    color: "text-default",
                                    children: S.label,
                                }),
                            ],
                        }),
                ],
            },
            S?.id,
        ),
        H = null != A ? `${y}. ${A}` : y,
        V = (0, m.j)({ shouldShow: k })((e, n) =>
            n
                ? (0, l.jsx)(g.Bc, {
                      isRichTooltip: !0,
                      children: (0, l.jsx)(f.R, {
                          isVisible: k,
                          isRendered: !0,
                          targetElementRef: G,
                          content: L,
                          position: D,
                          align: "center",
                          animationStyle: e,
                          positionKey: (0, x.Xj)(t),
                      }),
                  })
                : null,
        );
    return (0, l.jsxs)(l.Fragment, { children: [M, (0, l.jsx)(h.A, { id: w, children: H }), V] });
}
let E = C;
