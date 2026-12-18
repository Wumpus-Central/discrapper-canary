r.d(t, { A: () => k });
var n = r(477900),
    a = r(582128),
    i = r(855986),
    o = r(28863),
    l = r(834730),
    s = r(773669),
    c = r(433949),
    d = r(820390),
    u = r(637065),
    p = r(385703),
    _ = r(485483),
    h = r(399224),
    m = r(2053),
    g = r(403326),
    f = r(504472),
    v = r(675607),
    x = r(174380),
    y = r(905438),
    b = r(319755);
function k(e) {
    let { pullRequest: t, muted: r = !1, removed: k = !1 } = e,
        C = (0, y.A)(t),
        A = (0, v._)(C),
        I = (0, i.bG)([s.default], () => s.default.locale),
        w = a.useMemo(() => new Intl.NumberFormat(I, { useGrouping: !0 }), [I]),
        { override: j } = (0, i.cf)(
            [p.A],
            () => {
                let e;
                if ("closed" === C.status || "merged" === C.status || !(0, u.hs)({ owner: C.owner, repo: C.repo }))
                    return { override: e };
                for (let t of p.A.getTrackedThreadIds()) {
                    let r = p.A.getThreadDetails(t)?.buildOverrides?.find((e) => {
                        let { branch: t } = e;
                        return t === C.branch;
                    });
                    null != r &&
                        (null == e ||
                            (!0 === e.derived && !0 !== r.derived) ||
                            (e.derived === r.derived && r.updatedAt > e.updatedAt)) &&
                        (e = r);
                }
                return { override: e };
            },
            [C.branch, C.owner, C.repo, C.status],
        ),
        S = (0, _.rv)(C.url),
        M = (0, _.sM)(C.url);
    return (0, n.jsxs)("div", {
        className: b.Nr,
        "data-cap-details-card": !0,
        "data-cap-tour-target": "pr",
        onContextMenu: (e) => (null != S ? S(e) : (0, g.mn)(e, C)),
        onKeyDown: (e) => {
            (0, g.xw)(e) && (null != S ? S(e) : (0, g.mn)(e, C));
        },
        children: [
            (0, n.jsxs)("div", {
                className: b.rf,
                "data-cap-pr-join": C.number,
                children: [
                    (0, n.jsx)(o.Anchor, {
                        className: b.nN,
                        onKeyDown: f.h,
                        href: null == M ? C.url : M.href,
                        target: null == M ? "_blank" : void 0,
                        rel: null == M ? "noopener noreferrer" : void 0,
                        useDefaultUnderlineStyles: !1,
                        "aria-label": `${(0, m.O)(C)}, #${C.number}, ${(0, x.a)(A).label} pull request${null == C.diffstat ? "" : `, ${w.format(C.diffstat.additions)} additions, ${w.format(C.diffstat.deletions)} deletions`}`,
                        onClick: M?.onClick ?? ((e) => e.stopPropagation()),
                        children: (0, n.jsx)("span", { "aria-hidden": !0 }),
                    }),
                    (0, n.jsx)(c.A, {
                        variant: "body-sm/semibold",
                        color: r || k ? "text-muted" : "text-strong",
                        lineClamp: 2,
                        children: (0, m.O)(C),
                    }),
                    (0, n.jsxs)("div", {
                        className: b.yu,
                        children: [
                            (0, n.jsx)(v.A, { state: A }),
                            (0, n.jsx)(f.A, { number: C.number, url: C.url }),
                            null != C.diffstat &&
                                (0, n.jsxs)("span", {
                                    className: b.EJ,
                                    "data-cap-pr-diffstat": !0,
                                    children: [
                                        (0, n.jsxs)(l.E, {
                                            tag: "span",
                                            variant: "body-xs/medium",
                                            color: "text-feedback-positive",
                                            children: ["+", w.format(C.diffstat.additions)],
                                        }),
                                        (0, n.jsx)(l.E, {
                                            tag: "span",
                                            variant: "body-xs/normal",
                                            color: "text-default",
                                            className: b.B6,
                                            children: "/",
                                        }),
                                        (0, n.jsxs)(l.E, {
                                            tag: "span",
                                            variant: "body-xs/medium",
                                            color: "text-feedback-critical",
                                            children: ["\u2212", w.format(C.diffstat.deletions)],
                                        }),
                                    ],
                                }),
                        ],
                    }),
                ],
            }),
            (0, n.jsx)(h.W, {
                url: C.url,
                removed: k,
                label: `Actions for ${(0, m.O)(C)}`,
                onClick: (e) => (null != S ? S(e) : (0, g.mn)(e, C)),
            }),
            (0, n.jsx)(d.A, { override: j }),
        ],
    });
}
