t.d(l, { P: () => z, default: () => Q });
var n = t(477900),
    a = t(582128),
    r = t(855986),
    s = t(834730),
    o = t(320448),
    d = t(847374),
    i = t(939249),
    c = t(738188),
    u = t(430993),
    x = t(43990),
    m = t(364840),
    h = t(234103),
    j = t(20742),
    y = t(990779),
    b = t(488412),
    f = t(667931),
    k = t(311540),
    p = t(659813);
let v = { collapsed: new Set(), revealed: new Set() };
var g = t(296032),
    N = t(258576),
    $ = t(146587),
    S = t(872892);
function E(e) {
    return e.endMark ? S.xl : g.d[e.colorSlot];
}
function C(e) {
    return `conjure-perf-trace-${e}`;
}
function w(e) {
    let { start: l, end: t, extent: a, barClass: r, duration: o } = e,
        d = (l / a) * 100,
        i = ((t - l) / a) * 100;
    return (0, n.jsxs)("div", {
        className: S.c1,
        style: { "--custom-conjure-perf-trace-left": String(d), "--custom-conjure-perf-trace-width": String(i) },
        children: [
            null == r ? null : (0, n.jsx)("div", { className: r }),
            (0, n.jsx)(s.E, {
                variant: "body-xs/normal",
                color: "text-muted",
                tabularNumbers: !0,
                className: `${S.p0} ${d + i > 85 ? S.EU : S.jh}`,
                children: o,
            }),
        ],
    });
}
function M(e) {
    let { node: l, extent: t, collapsed: r, selected: u, onSelect: x, onToggle: m, onExpandSubtree: h } = e,
        j = l.children.length > 0,
        y = r ? o.ChevronSmallRightIcon : d.ChevronSmallDownIcon,
        f = a.useCallback(
            (e) => {
                (e.shiftKey && h(l.key), x(l.key));
            },
            [l.key, h, x],
        ),
        k = a.useCallback(
            (e) => {
                (e.stopPropagation(), e.shiftKey ? h(l.key) : m(l.key));
            },
            [l.key, h, m],
        );
    return (0, n.jsxs)(i.D, {
        tag: "div",
        role: "treeitem",
        id: C(l.key),
        tabIndex: -1,
        "aria-level": l.depth + 1,
        "aria-expanded": j ? !r : void 0,
        "aria-selected": u,
        className: `${S.$y} ${u ? S.wQ : ""}`,
        onClick: f,
        children: [
            (0, n.jsxs)("div", {
                className: S.So,
                style: { "--custom-conjure-perf-trace-depth": String(l.depth) },
                children: [
                    j
                        ? (0, n.jsx)(i.D, {
                              tag: "span",
                              "aria-hidden": !0,
                              tabIndex: -1,
                              className: S.ai,
                              onClick: k,
                              children: (0, n.jsx)(y, { size: "xs", color: "currentColor" }),
                          })
                        : (0, n.jsx)("span", { className: S.YJ }),
                    (0, n.jsx)(s.E, {
                        variant: "body-xs/normal",
                        color: "text-muted",
                        tabularNumbers: !0,
                        className: S.U9,
                        children: l.descendants > 0 ? l.descendants : "",
                    }),
                    (0, n.jsx)("span", { className: `${S.nf} ${E(l)}` }),
                    (0, n.jsx)(s.E, {
                        variant: "body-sm/semibold",
                        color: "text-strong",
                        className: S.eu,
                        children: l.service,
                    }),
                    (0, n.jsx)(s.E, {
                        variant: "body-sm/normal",
                        color: "text-default",
                        className: S.MQ,
                        children: l.operation,
                    }),
                    l.count > 1
                        ? (0, n.jsx)(s.E, {
                              variant: "body-xs/semibold",
                              color: "text-default",
                              className: S.qS,
                              children: `\xd7${l.count}`,
                          })
                        : null,
                    l.failed ? (0, n.jsx)(c.WarningIcon, { size: "xs", color: "currentColor", className: S.ik }) : null,
                ],
            }),
            (0, n.jsx)(w, {
                start: l.start,
                end: l.end,
                extent: t,
                barClass: (function (e) {
                    if (e.endMark) return null;
                    let l = e.marker ? `${S.M0} ${S.Mx}` : S.M0;
                    return e.failed ? `${l} ${S.Nh}` : e.running ? `${l} ${S.rF}` : `${l} ${g.d[e.colorSlot]}`;
                })(l),
                duration: (0, b.n2)(l),
            }),
        ],
    });
}
function I(e) {
    let { row: l, extent: t, selected: a, onReveal: r } = e;
    return (0, n.jsxs)(i.D, {
        tag: "div",
        role: "treeitem",
        id: C(l.key),
        tabIndex: -1,
        "aria-level": l.depth + 1,
        "aria-expanded": !1,
        "aria-selected": a,
        className: `${S.$y} ${a ? S.wQ : ""}`,
        onClick: () => r(l.parentKey),
        children: [
            (0, n.jsxs)("div", {
                className: S.So,
                style: { "--custom-conjure-perf-trace-depth": String(l.depth) },
                children: [
                    (0, n.jsx)("span", {
                        className: S.ai,
                        children: (0, n.jsx)(o.ChevronSmallRightIcon, { size: "xs", color: "currentColor" }),
                    }),
                    (0, n.jsx)("span", { className: S.U9 }),
                    (0, n.jsx)("span", { className: `${S.nf} ${S.dL}` }),
                    (0, n.jsx)(s.E, {
                        variant: "body-sm/normal",
                        color: "text-muted",
                        className: S.MQ,
                        children: (0, b.oX)(l),
                    }),
                ],
            }),
            (0, n.jsx)(w, {
                start: l.start,
                end: l.end,
                extent: t,
                barClass: `${S.M0} ${S.ab} ${S.dL}`,
                duration: (0, b.Zy)(l.totalMs),
            }),
        ],
    });
}
function A(e) {
    let { node: l } = e;
    return null == l
        ? (0, n.jsx)(s.E, {
              variant: "body-sm/normal",
              color: "text-muted",
              children: "Select a span to see its details.",
          })
        : (0, n.jsxs)("div", {
              className: S._0,
              children: [
                  (0, n.jsxs)("div", {
                      className: S.kc,
                      children: [
                          (0, n.jsx)("span", { className: `${S.nf} ${E(l)}` }),
                          (0, n.jsx)(s.E, { variant: "body-sm/semibold", color: "text-strong", children: l.service }),
                          (0, n.jsx)(s.E, { variant: "body-sm/normal", color: "text-default", children: l.operation }),
                      ],
                  }),
                  (0, b.qL)(l).map((e) => {
                      let { title: l, rows: t } = e;
                      return (0, n.jsxs)(
                          a.Fragment,
                          {
                              children: [
                                  null == l
                                      ? null
                                      : (0, n.jsx)(s.E, {
                                            variant: "body-xs/semibold",
                                            color: "text-strong",
                                            className: S.xd,
                                            children: l,
                                        }),
                                  t.map((e) => {
                                      let { label: l, value: t, block: r } = e;
                                      return (0, n.jsxs)(
                                          a.Fragment,
                                          {
                                              children: [
                                                  (0, n.jsx)(s.E, {
                                                      variant: "body-xs/semibold",
                                                      color: "text-muted",
                                                      children: l,
                                                  }),
                                                  r
                                                      ? (0, n.jsx)(s.E, {
                                                            variant: "mono-md/bold",
                                                            color: "text-default",
                                                            selectable: !0,
                                                            className: S.vl,
                                                            children: t,
                                                        })
                                                      : (0, n.jsx)(s.E, {
                                                            variant: "body-xs/normal",
                                                            color: "text-default",
                                                            tabularNumbers: !0,
                                                            selectable: !0,
                                                            children: t,
                                                        }),
                                              ],
                                          },
                                          l,
                                      );
                                  }),
                              ],
                          },
                          l ?? "timing",
                      );
                  }),
              ],
          });
}
function K(e) {
    let { trace: l } = e,
        t = a.useMemo(() => (0, k.k)(l), [l]);
    return (0, n.jsx)(g.A, { stats: t });
}
function T(e) {
    let { trace: l } = e,
        t = (function (e) {
            let l = a.useMemo(() => (null == e ? null : (0, f.TK)(e, (0, p.p)(e))), [e]),
                [t, n] = a.useState(() => (null == l ? v : (0, f.hB)(l))),
                [r, s] = a.useState(null),
                o = a.useRef(null == l ? new Set() : (0, f.x7)(l));
            a.useEffect(() => {
                if (null == l) return;
                let e = o.current;
                ((o.current = (0, f.x7)(l)), n((t) => (0, f._0)(t, l, e)));
            }, [l]);
            let d = a.useMemo(() => (null == l ? [] : (0, f.wu)(l, t)), [l, t]),
                i = a.useCallback(
                    (e) => {
                        let t = null == l ? null : (0, f.IE)(l, e);
                        null != t && n((e) => (0, f.TN)(e, t));
                    },
                    [l],
                ),
                c = a.useCallback((e) => {
                    n((l) => ({ ...l, revealed: new Set(l.revealed).add(e) }));
                }, []),
                u = a.useCallback(
                    (e) => {
                        let t = null == l ? null : (0, f.IE)(l, e);
                        null != t && n((e) => (0, f.H$)(e, t));
                    },
                    [l],
                ),
                x = a.useCallback(() => {
                    null != l && n((0, f.vH)(l));
                }, [l]),
                m = a.useCallback(() => {
                    null != l && n((0, f.rQ)(l));
                }, [l]),
                h = a.useCallback(() => {
                    null != l && n((0, f.hB)(l));
                }, [l]),
                j = d.find((e) => e.key === r);
            return {
                rows: d,
                collapsed: t.collapsed,
                selectedKey: r,
                selected: j?.kind === "node" ? j.node : null,
                toggle: i,
                reveal: c,
                expandSubtree: u,
                select: s,
                expandAll: x,
                collapseAll: m,
                reset: h,
            };
        })(l),
        { rows: r, collapsed: o, selected: d, selectedKey: i, select: c, toggle: h, reveal: j, expandSubtree: y } = t,
        k = (0, f.dj)(l),
        g = a.useMemo(() => (0, f.nF)(k), [k]),
        E = g.length > 1 ? ((g[1] - g[0]) / k) * 100 : 100,
        w = S.Zu,
        T = { "--custom-conjure-perf-trace-step": String(E) };
    if (null != l.ended_at) {
        let e = (l.ended_at / k) * 100;
        ((w = `${S.Zu} ${S.d3}`), (T["--custom-conjure-perf-trace-ended"] = String(e)));
    }
    let z = a.useCallback(
        (e) => {
            let l,
                t = r.findIndex((e) => e.key === i),
                n = r[t];
            if ("ArrowDown" === e.key) l = r[Math.min(r.length - 1, t + 1)];
            else if ("ArrowUp" === e.key) l = r[Math.max(0, t - 1)];
            else if (null == n) return;
            else if ("smaller" === n.kind && ("ArrowRight" === e.key || "Enter" === e.key)) j(n.parentKey);
            else if ("node" === n.kind && "ArrowRight" === e.key && e.shiftKey) y(n.key);
            else if ("node" === n.kind && "ArrowRight" === e.key && o.has(n.key)) h(n.key);
            else {
                if ("node" !== n.kind || "ArrowLeft" !== e.key || !(n.node.children.length > 0) || o.has(n.key)) return;
                h(n.key);
            }
            (e.preventDefault(),
                null != l && (c(l.key), document.getElementById(C(l.key))?.scrollIntoView({ block: "nearest" })));
        },
        [o, y, j, r, c, i, h],
    );
    return (0, n.jsxs)(n.Fragment, {
        children: [
            (0, n.jsxs)(u.c, {
                children: [
                    (0, n.jsxs)("div", {
                        className: S.z,
                        children: [
                            (0, n.jsx)(s.E, {
                                variant: "body-md/semibold",
                                color: "text-strong",
                                tabularNumbers: !0,
                                children: (0, b.LK)(l),
                            }),
                            (0, n.jsx)(s.E, {
                                variant: "body-sm/normal",
                                color: "text-muted",
                                tabularNumbers: !0,
                                children: (0, b.Tl)(l),
                            }),
                            null == l.started_by
                                ? null
                                : (0, n.jsx)(s.E, {
                                      variant: "body-sm/normal",
                                      color: "text-muted",
                                      children: $.intl.formatToPlainString(N.default.qrxxEn, {
                                          name: l.started_by.trace_name,
                                      }),
                                  }),
                            0 === l.dropped
                                ? null
                                : (0, n.jsx)(s.E, {
                                      variant: "body-sm/normal",
                                      color: "text-feedback-warning",
                                      children: $.intl.formatToPlainString(N.default.k816xe, { count: l.dropped }),
                                  }),
                        ],
                    }),
                    (0, n.jsx)(K, { trace: l }),
                    (0, n.jsxs)("div", {
                        className: S.KE,
                        children: [
                            (0, n.jsx)(x.$, {
                                size: "sm",
                                variant: "secondary",
                                text: $.intl.string(N.default["lXKLs/"]),
                                onClick: t.reset,
                            }),
                            (0, n.jsx)(x.$, {
                                size: "sm",
                                variant: "secondary",
                                text: $.intl.string(N.default["TcW+PW"]),
                                onClick: t.expandAll,
                            }),
                            (0, n.jsx)(x.$, {
                                size: "sm",
                                variant: "secondary",
                                text: $.intl.string(N.default.gdNkw5),
                                onClick: t.collapseAll,
                            }),
                            (0, n.jsx)(s.E, {
                                variant: "body-xs/normal",
                                color: "text-muted",
                                children: $.intl.string(N.default.QUfY2T),
                            }),
                        ],
                    }),
                    (0, n.jsxs)("div", {
                        role: "tree",
                        tabIndex: 0,
                        "aria-label": "Spans",
                        "aria-activedescendant": null == i ? void 0 : C(i),
                        className: w,
                        style: T,
                        onKeyDown: z,
                        children: [
                            (0, n.jsxs)("div", {
                                className: S.t7,
                                "aria-hidden": !0,
                                children: [
                                    (0, n.jsx)("div", {
                                        className: S.So,
                                        children: (0, n.jsx)(s.E, {
                                            variant: "body-xs/semibold",
                                            color: "text-muted",
                                            children: "Span",
                                        }),
                                    }),
                                    (0, n.jsx)("div", {
                                        className: S.c1,
                                        children: g.map((e) =>
                                            (0, n.jsx)(
                                                s.E,
                                                {
                                                    variant: "body-xs/normal",
                                                    color: "text-muted",
                                                    tabularNumbers: !0,
                                                    className: `${S.io} ${(e / k) * 100 > 85 ? S.L5 : ""}`,
                                                    style: {
                                                        "--custom-conjure-perf-trace-left": String((e / k) * 100),
                                                    },
                                                    children: (0, b.$Q)(e),
                                                },
                                                e,
                                            ),
                                        ),
                                    }),
                                ],
                            }),
                            r.map((e) =>
                                "node" === e.kind
                                    ? (0, n.jsx)(
                                          M,
                                          {
                                              node: e.node,
                                              extent: k,
                                              collapsed: o.has(e.key),
                                              selected: e.key === i,
                                              onSelect: c,
                                              onToggle: h,
                                              onExpandSubtree: y,
                                          },
                                          e.key,
                                      )
                                    : (0, n.jsx)(I, { row: e, extent: k, selected: e.key === i, onReveal: j }, e.key),
                            ),
                        ],
                    }),
                ],
            }),
            (0, n.jsx)(m.j, { children: (0, n.jsx)(A, { node: d }) }),
        ],
    });
}
function z(e) {
    let { transitionState: l, onClose: t, returnRef: a, trace: r, emptyMessage: o, headerAction: d } = e,
        i = r?.name ?? $.intl.string(N.default.X5yRea);
    return (0, n.jsxs)(h.d, {
        transitionState: l,
        onClose: t,
        returnRef: a,
        size: "xxl",
        maxHeight: "viewport",
        "aria-label": i,
        children: [
            (0, n.jsx)(j.rQ, { title: i, trailing: d }),
            null == r
                ? (0, n.jsx)(u.c, {
                      children: (0, n.jsx)(s.E, {
                          variant: "body-sm/normal",
                          color: "text-muted",
                          role: "status",
                          children: o ?? $.intl.string(N.default.nUFNQz),
                      }),
                  })
                : (0, n.jsx)(T, { trace: r }, r.id),
        ],
    });
}
function Q(e) {
    let { projectId: l, traceId: t, ...a } = e,
        s = (0, r.bG)([y.A], () => y.A.getTimingTrace(l, t), [l, t]);
    return (0, n.jsx)(z, { ...a, trace: s });
}
