var n = r(477900),
    a = r(582128),
    i = r(855986),
    o = r(315710),
    l = r(265872),
    s = r(123292),
    c = r(976860),
    d = r(385703),
    u = r(537869),
    p = r(117157),
    _ = r(2053),
    h = r(56344),
    m = r(403326),
    g = r(675607),
    f = r(905438);
r(886707);
var v = r(652215),
    x = r(319755),
    y = r(271508);
let b = [];
function k(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
    return (0, i.bG)(
        [d.A],
        () => {
            let r = d.A.getPreparedThreadPullRequests(e);
            return t ? (r?.all ?? b) : (r?.active ?? b);
        },
        [e, t],
    );
}
function C(e) {
    let { pullRequest: t, onClose: r } = e,
        i = a.useRef(null);
    return (
        (0, o.tj)(i),
        a.useEffect(() => i.current?.focus(), []),
        (0, n.jsx)("div", {
            ref: i,
            tabIndex: -1,
            className: x.SW,
            role: "dialog",
            "aria-label": `Pull request ${t.number}`,
            onKeyDown: (e) => {
                "Escape" === e.key && (e.stopPropagation(), r());
            },
            children: (0, n.jsx)(h.A, { pullRequest: t }),
        })
    );
}
function A(e) {
    let { pullRequest: t, compact: r = !1, label: i, onShowDetails: o, position: c = "bottom", tooltip: d } = e,
        p = a.useRef(null),
        h = (0, f.A)(t);
    return (0, n.jsx)(l.Y, {
        targetElementRef: p,
        position: c,
        align: "right" === c ? "center" : "right",
        renderPopout: (e) => {
            let { closePopout: t } = e;
            return (0, n.jsx)(C, { pullRequest: h, onClose: t });
        },
        children: (e, t) => {
            let { onClick: a } = e,
                { isShown: l } = t;
            return (0, n.jsxs)("span", {
                ref: p,
                className: r ? y.q : y.j,
                "data-cap-pr-indicator": r || void 0,
                children: [
                    (0, n.jsx)(g.A, { state: (0, g._)(h) }),
                    (0, n.jsx)(u.A, {
                        text: d ?? (0, _.O)(h),
                        position: "right" === c ? "right" : "top",
                        children: (0, n.jsx)(s.Q, {
                            text: i ?? `#${h.number}`,
                            textVariant: "body-xs/medium",
                            variant: "secondary",
                            "aria-label": i ?? `Details for ${h.owner}/${h.repo} pull request ${h.number}`,
                            "aria-haspopup": null == o ? "dialog" : void 0,
                            "aria-expanded": null == o ? l : void 0,
                            onMouseDown: (e) => e.stopPropagation(),
                            onKeyDown: (e) => {
                                (e.stopPropagation(), (0, m.xw)(e))
                                    ? (0, m.mn)(e, h)
                                    : ("Enter" === e.key || " " === e.key) &&
                                      (e.preventDefault(), null != o ? o() : a());
                            },
                            onClick: (e) => {
                                (e.preventDefault(), e.stopPropagation(), null != o ? o() : a(e));
                            },
                            onContextMenu: (e) => (0, m.mn)(e, h),
                        }),
                    }),
                ],
            });
        },
    });
}
function I(e) {
    let { channelId: t, pullRequests: r, compact: a = !1, position: i = "bottom" } = e,
        o = r[0];
    if (null == o) return null;
    let l = r.length > 1;
    return (0, n.jsx)(A, {
        pullRequest: o,
        compact: a,
        position: i,
        label: l ? `PRs (${r.length})` : void 0,
        tooltip: l ? `${r.length} PRs` : void 0,
        onShowDetails: l
            ? () => {
                  ((0, p.Ni)(t), (0, c.pX)(v.BVt.CHANNEL("@cap", t)));
              }
            : void 0,
    });
}
r.d(
    t,
    {},
    {
        CL: function (e) {
            return (0, i.bG)([d.A], () => d.A.getPreparedThreadPullRequests(e)?.primary, [e]);
        },
        JH: I,
        _H: function (e) {
            let { channelId: t } = e,
                r = k(t);
            return null == r[0]
                ? null
                : (0, n.jsx)(I, { channelId: t, pullRequests: r, compact: !0, position: "right" });
        },
        p_: A,
        zH: k,
    },
);
