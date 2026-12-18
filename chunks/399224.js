r.d(t, { W: () => q });
var n = r(477900),
    a = r(582128),
    i = r(855986),
    o = r(408278),
    l = r(365199),
    s = r(811893),
    c = r(473935),
    d = r(173936),
    u = r(99677),
    p = r(245604),
    _ = r(624479),
    h = r(366605),
    m = r(702860),
    g = r(194085),
    f = r(378570),
    v = r(396055),
    x = r(385703),
    y = r(779516),
    b = r(219087),
    k = r(522847),
    C = r(468164),
    A = r(269082),
    I = r(986188);
function w(e, t) {
    (e.preventDefault(), e.stopPropagation());
    let r = e.currentTarget.closest("[data-cap-details-card]"),
        n = r?.closest('[data-cap-details-surface], [aria-label="Cap artifacts"]'),
        a = [...(n?.querySelectorAll("[data-cap-details-card]") ?? [])],
        i = a.indexOf(r),
        o = a[i + 1] ?? a[i - 1],
        l = r?.contains(document.activeElement);
    (t(),
        l &&
            null != o &&
            requestAnimationFrame(() => {
                o.isConnected && o.querySelector('a, button, [role="button"]')?.focus();
            }));
}
var j = r(401137),
    S = r(485483),
    M = r(137193),
    R = r(321576),
    L = r(149432),
    P = r(319755);
function q(e) {
    var t;
    let r,
        s,
        { label: c, onClick: d, url: u, linkKey: p, removed: _ = !1, codeFileSummary: h = !1 } = e,
        m = (0, b.A)("[data-cap-details-card]"),
        f = (function (e, t) {
            let r = a.useContext(S.Ok),
                n = r?.shift ?? !1,
                o = r?.threadId,
                [l] = a.useState(Date.now),
                s = (0, i.bG)([x.A], () => (null == o ? void 0 : x.A.getThreadDetails(o)), [o]),
                c = r?.links ?? s?.links ?? [];
            (0, L.c)(c);
            let d = (0, I.Zb)(c, e ?? "", t),
                u = (0, j.mg)(d, o, s?.trackedPullRequests, I.sU),
                p = (0, j.wz)(d, u),
                _ =
                    null != d &&
                    ((0, A.H1)(d, c, s, l, I.LW) ||
                        (null != d.pullRequest &&
                            "earlier" === x.A.getStackPresentations().visibility.get((0, I.U3)(d)?.key ?? "")));
            return { context: r, shift: n, record: s, items: c, link: d, jump: u, statusCard: p, earlier: _ };
        })(u, p),
        v =
            ((t = f.shift),
            (r = a.useRef(null)),
            (s = a.useRef(!1)),
            a.useLayoutEffect(() => {
                !t && s.current && (r.current?.focus(), (s.current = !1));
            }, [t]),
            {
                overflow: r,
                onFocusCapture(e) {
                    s.current = null != e.target.closest("[data-cap-shift-action]");
                },
                onBlurCapture(e) {
                    e.currentTarget.contains(e.relatedTarget) || (s.current = !1);
                },
            }),
        { context: y } = f;
    if (null == y || null == u)
        return (0, n.jsx)("div", {
            ref: m,
            className: P.o1,
            "data-cap-details-actions": !0,
            children: (0, n.jsx)(o.K, {
                icon: l.MoreHorizontalIcon,
                size: "sm",
                variant: "icon-only",
                "aria-label": c,
                onClick: d,
            }),
        });
    let k = {
        ...f,
        ...(function (e) {
            let { link: t, record: r } = e,
                n = (0, j.jF)(t),
                a = t?.subconversation?.relation !== "parent",
                i = null == t || (null != t.pullRequest && (0, C.B6)(t.pullRequest)) ? void 0 : (0, C.m)(t, r),
                o = null == t ? void 0 : (0, I.U3)(t)?.code,
                l = (0, j.LE)(t, o);
            return { primary: n, allowsEarlier: a, tracking: i, code: o, identity: l };
        })(f),
        context: y,
        overflow: v.overflow,
        label: c,
        onClick: d,
        url: u,
        linkKey: p,
        removed: _,
        codeFileSummary: h,
    };
    return (0, n.jsx)("div", {
        ref: m,
        className: P.TC,
        "data-cap-details-actions": !0,
        onFocusCapture: v.onFocusCapture,
        onBlurCapture: v.onBlurCapture,
        children: (0, n.jsx)(g.Ay, { children: _ ? (0, n.jsx)(F, { ...k }) : (0, n.jsx)(G, { ...k }) }),
    });
}
function D(e) {
    let { code: t, primary: r, link: a, url: i } = e;
    return (0, n.jsx)(
        g.qv,
        {
            tooltipText: null == t ? void 0 : "",
            label: r,
            icon: s.WindowLaunchIcon,
            onClick: (e) => {
                (e.stopPropagation(), (0, M.$)(a, i));
            },
        },
        "open",
    );
}
function E(e) {
    let { shift: t, identity: r, code: a, url: i } = e;
    return (
        t &&
        (0, n.jsxs)(n.Fragment, {
            children: [
                null != r &&
                    null == a &&
                    (0, n.jsx)("span", {
                        "data-cap-shift-action": !0,
                        children: (0, n.jsx)(g.qv, {
                            label: r.label,
                            icon: c.IdIcon,
                            onClick: (e) => {
                                (e.stopPropagation(), (0, y.t)(r.value));
                            },
                        }),
                    }),
                (0, n.jsx)("span", {
                    "data-cap-shift-action": !0,
                    children: (0, n.jsx)(g.qv, {
                        tooltipText: null == a ? void 0 : "",
                        label: "Copy link",
                        icon: d.LinkIcon,
                        onClick: (e) => {
                            (e.stopPropagation(), (0, y.t)(i));
                        },
                    }),
                }),
            ],
        })
    );
}
function T(e) {
    let { shift: t, statusCard: r, context: a } = e;
    return (
        t &&
        null != r &&
        (0, n.jsx)("span", {
            "data-cap-shift-action": !0,
            children: (0, n.jsx)(g.qv, {
                label: "Jump to status card",
                icon: R.A,
                onClick: (e) => {
                    (e.stopPropagation(), (0, f.ci)(r.channelId ?? a.threadId, r.messageId));
                },
            }),
        })
    );
}
function B(e) {
    let { jump: t, codeFileSummary: r, code: a, link: i, record: o, context: l } = e;
    return (
        t?.messageId != null &&
        !r &&
        (0, n.jsx)(
            g.qv,
            {
                tooltipText: null == a ? void 0 : "",
                label: (0, j.lM)(i, o?.trackedPullRequests),
                icon: u.ChatArrowRightIcon,
                onClick: (e) => {
                    (e.stopPropagation(), (0, f.ci)(t.channelId ?? l.threadId, t.messageId));
                },
            },
            "jump",
        )
    );
}
function F(e) {
    let { shift: t, link: r, code: a, items: i, url: o, linkKey: s, context: c, label: d, onClick: u } = e;
    return (0, n.jsxs)(n.Fragment, {
        children: [
            t &&
                r?.pullRequest != null &&
                (0, n.jsxs)(n.Fragment, {
                    children: [(0, n.jsx)(E, { ...e }), (0, n.jsx)(T, { ...e }), (0, n.jsx)(B, { ...e })],
                }),
            (0, n.jsx)(g.qv, {
                tooltipText: null == a ? void 0 : "",
                label: "Restore",
                icon: p.CirclePlusIcon,
                onClick: (e) =>
                    w(e, () => {
                        for (let e of (0, k.qy)(i, o, s)) (0, v.SV)(c.threadId, (0, A.SB)(e), !1);
                    }),
            }),
            (0, n.jsx)(g.qv, { label: d, tooltipText: "", icon: l.MoreHorizontalIcon, onClick: (e) => u?.(e) }),
        ],
    });
}
function G(e) {
    let {
        code: t,
        tracking: r,
        link: a,
        context: i,
        label: o,
        onClick: s,
        shift: c,
        allowsEarlier: d,
        overflow: u,
        earlier: f,
        items: x,
        url: b,
        linkKey: C,
    } = e;
    return (0, n.jsxs)(n.Fragment, {
        children: [
            (0, n.jsx)(E, { ...e }),
            null != t &&
                (0, n.jsx)(g.qv, {
                    label: "Copy path",
                    icon: _.CopyIcon,
                    onClick: (e) => {
                        (e.stopPropagation(), (0, y.t)(t.path));
                    },
                }),
            (0, n.jsx)(T, { ...e }),
            (0, n.jsx)(B, { ...e }),
            (0, n.jsx)(D, { ...e }),
            null != r &&
                a?.pullRequest != null &&
                (0, n.jsx)(g.qv, {
                    label: r.label,
                    icon: h.PinIcon,
                    onClick: (e) => w(e, () => (0, v.LW)(i.threadId, a.pullRequest, !r.tracked)),
                }),
            (!c || !d || null == a) &&
                (0, n.jsx)(g.qv, {
                    ref: u,
                    label: o,
                    tooltipText: "",
                    icon: l.MoreHorizontalIcon,
                    onClick: (e) => s?.(e),
                }),
            c &&
                null != a &&
                d &&
                (0, n.jsx)("span", {
                    "data-cap-shift-action": !0,
                    children: (0, n.jsx)(g.qv, {
                        dangerous: !f,
                        label: f ? "Move back" : "Move to Earlier",
                        tooltipText: null == t ? void 0 : "",
                        icon: f ? p.CirclePlusIcon : m.CircleMinusIcon,
                        onClick: (e) =>
                            w(e, () => {
                                for (let e of (0, k.qy)(x, b, C)) (0, v.cO)(i.threadId, e, !f);
                            }),
                    }),
                }),
        ],
    });
}
