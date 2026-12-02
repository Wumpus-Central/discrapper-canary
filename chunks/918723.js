t.d(l, { P: () => K, default: () => T });
var n = t(477900),
    a = t(582128),
    r = t(855986),
    s = t(834730),
    o = t(320448),
    d = t(847374),
    c = t(939249),
    i = t(738188),
    u = t(430993),
    x = t(821609),
    m = t(364840),
    h = t(234103),
    j = t(20742),
    b = t(990779),
    y = t(488412),
    p = t(667931),
    k = t(311540),
    v = t(659813);
let f = { collapsed: new Set(), revealed: new Set() };
var g = t(296032),
    N = t(872892);
function $(e) {
    return e.endMark ? N.xl : g.d[e.colorSlot];
}
function S(e) {
    return `conjure-perf-trace-${e}`;
}
function E(e) {
    let { start: l, end: t, extent: a, barClass: r, duration: o } = e,
        d = (l / a) * 100,
        c = ((t - l) / a) * 100;
    return (0, n.jsxs)("div", {
        className: N.c1,
        style: { "--custom-conjure-perf-trace-left": String(d), "--custom-conjure-perf-trace-width": String(c) },
        children: [
            null == r ? null : (0, n.jsx)("div", { className: r }),
            (0, n.jsx)(s.E, {
                variant: "body-xs/normal",
                color: "text-muted",
                tabularNumbers: !0,
                className: `${N.p0} ${d + c > 85 ? N.EU : N.jh}`,
                children: o,
            }),
        ],
    });
}
function C(e) {
    let { node: l, extent: t, collapsed: r, selected: u, onSelect: x, onToggle: m, onExpandSubtree: h } = e,
        j = l.children.length > 0,
        b = r ? o.ChevronSmallRightIcon : d.ChevronSmallDownIcon,
        p = a.useCallback(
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
    return (0, n.jsxs)(c.D, {
        tag: "div",
        role: "treeitem",
        id: S(l.key),
        tabIndex: -1,
        "aria-level": l.depth + 1,
        "aria-expanded": j ? !r : void 0,
        "aria-selected": u,
        className: `${N.$y} ${u ? N.wQ : ""}`,
        onClick: p,
        children: [
            (0, n.jsxs)("div", {
                className: N.So,
                style: { "--custom-conjure-perf-trace-depth": String(l.depth) },
                children: [
                    j
                        ? (0, n.jsx)(c.D, {
                              tag: "span",
                              "aria-hidden": !0,
                              tabIndex: -1,
                              className: N.ai,
                              onClick: k,
                              children: (0, n.jsx)(b, { size: "xs", color: "currentColor" }),
                          })
                        : (0, n.jsx)("span", { className: N.YJ }),
                    (0, n.jsx)(s.E, {
                        variant: "body-xs/normal",
                        color: "text-muted",
                        tabularNumbers: !0,
                        className: N.U9,
                        children: l.descendants > 0 ? l.descendants : "",
                    }),
                    (0, n.jsx)("span", { className: `${N.nf} ${$(l)}` }),
                    (0, n.jsx)(s.E, {
                        variant: "body-sm/semibold",
                        color: "text-strong",
                        className: N.eu,
                        children: l.service,
                    }),
                    (0, n.jsx)(s.E, {
                        variant: "body-sm/normal",
                        color: "text-default",
                        className: N.MQ,
                        children: l.operation,
                    }),
                    l.count > 1
                        ? (0, n.jsx)(s.E, {
                              variant: "body-xs/semibold",
                              color: "text-default",
                              className: N.qS,
                              children: `\xd7${l.count}`,
                          })
                        : null,
                    l.failed ? (0, n.jsx)(i.WarningIcon, { size: "xs", color: "currentColor", className: N.ik }) : null,
                ],
            }),
            (0, n.jsx)(E, {
                start: l.start,
                end: l.end,
                extent: t,
                barClass: (function (e) {
                    if (e.endMark) return null;
                    let l = e.marker ? `${N.M0} ${N.Mx}` : N.M0;
                    return e.failed ? `${l} ${N.Nh}` : e.running ? `${l} ${N.rF}` : `${l} ${g.d[e.colorSlot]}`;
                })(l),
                duration: (0, y.n2)(l),
            }),
        ],
    });
}
function w(e) {
    let { row: l, extent: t, selected: a, onReveal: r } = e;
    return (0, n.jsxs)(c.D, {
        tag: "div",
        role: "treeitem",
        id: S(l.key),
        tabIndex: -1,
        "aria-level": l.depth + 1,
        "aria-expanded": !1,
        "aria-selected": a,
        className: `${N.$y} ${a ? N.wQ : ""}`,
        onClick: () => r(l.parentKey),
        children: [
            (0, n.jsxs)("div", {
                className: N.So,
                style: { "--custom-conjure-perf-trace-depth": String(l.depth) },
                children: [
                    (0, n.jsx)("span", {
                        className: N.ai,
                        children: (0, n.jsx)(o.ChevronSmallRightIcon, { size: "xs", color: "currentColor" }),
                    }),
                    (0, n.jsx)("span", { className: N.U9 }),
                    (0, n.jsx)("span", { className: `${N.nf} ${N.dL}` }),
                    (0, n.jsx)(s.E, {
                        variant: "body-sm/normal",
                        color: "text-muted",
                        className: N.MQ,
                        children: (0, y.oX)(l),
                    }),
                ],
            }),
            (0, n.jsx)(E, {
                start: l.start,
                end: l.end,
                extent: t,
                barClass: `${N.M0} ${N.ab} ${N.dL}`,
                duration: (0, y.Zy)(l.totalMs),
            }),
        ],
    });
}
function M(e) {
    let { node: l } = e;
    return null == l
        ? (0, n.jsx)(s.E, {
              variant: "body-sm/normal",
              color: "text-muted",
              children: "Select a span to see its details.",
          })
        : (0, n.jsxs)("div", {
              className: N._0,
              children: [
                  (0, n.jsxs)("div", {
                      className: N.kc,
                      children: [
                          (0, n.jsx)("span", { className: `${N.nf} ${$(l)}` }),
                          (0, n.jsx)(s.E, { variant: "body-sm/semibold", color: "text-strong", children: l.service }),
                          (0, n.jsx)(s.E, { variant: "body-sm/normal", color: "text-default", children: l.operation }),
                      ],
                  }),
                  (0, y.qL)(l).map((e) => {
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
                                            className: N.xd,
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
                                                            className: N.vl,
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
function I(e) {
    let { trace: l } = e,
        t = a.useMemo(() => (0, k.k)(l), [l]);
    return (0, n.jsx)(g.A, { stats: t });
}
function A(e) {
    let { trace: l } = e,
        t = (function (e) {
            let l = a.useMemo(() => (null == e ? null : (0, p.TK)(e, (0, v.p)(e))), [e]),
                [t, n] = a.useState(() => (null == l ? f : (0, p.hB)(l))),
                [r, s] = a.useState(null),
                o = a.useRef(null == l ? new Set() : (0, p.x7)(l));
            a.useEffect(() => {
                if (null == l) return;
                let e = o.current;
                ((o.current = (0, p.x7)(l)), n((t) => (0, p._0)(t, l, e)));
            }, [l]);
            let d = a.useMemo(() => (null == l ? [] : (0, p.wu)(l, t)), [l, t]),
                c = a.useCallback(
                    (e) => {
                        let t = null == l ? null : (0, p.IE)(l, e);
                        null != t && n((e) => (0, p.TN)(e, t));
                    },
                    [l],
                ),
                i = a.useCallback((e) => {
                    n((l) => ({ ...l, revealed: new Set(l.revealed).add(e) }));
                }, []),
                u = a.useCallback(
                    (e) => {
                        let t = null == l ? null : (0, p.IE)(l, e);
                        null != t && n((e) => (0, p.H$)(e, t));
                    },
                    [l],
                ),
                x = a.useCallback(() => {
                    null != l && n((0, p.vH)(l));
                }, [l]),
                m = a.useCallback(() => {
                    null != l && n((0, p.rQ)(l));
                }, [l]),
                h = a.useCallback(() => {
                    null != l && n((0, p.hB)(l));
                }, [l]),
                j = d.find((e) => e.key === r);
            return {
                rows: d,
                collapsed: t.collapsed,
                selectedKey: r,
                selected: j?.kind === "node" ? j.node : null,
                toggle: c,
                reveal: i,
                expandSubtree: u,
                select: s,
                expandAll: x,
                collapseAll: m,
                reset: h,
            };
        })(l),
        { rows: r, collapsed: o, selected: d, selectedKey: c, select: i, toggle: h, reveal: j, expandSubtree: b } = t,
        k = (0, p.dj)(l),
        g = a.useMemo(() => (0, p.nF)(k), [k]),
        $ = g.length > 1 ? ((g[1] - g[0]) / k) * 100 : 100,
        E = N.Zu,
        A = { "--custom-conjure-perf-trace-step": String($) };
    if (null != l.ended_at) {
        let e = (l.ended_at / k) * 100;
        ((E = `${N.Zu} ${N.d3}`), (A["--custom-conjure-perf-trace-ended"] = String(e)));
    }
    let K = a.useCallback(
        (e) => {
            let l,
                t = r.findIndex((e) => e.key === c),
                n = r[t];
            if ("ArrowDown" === e.key) l = r[Math.min(r.length - 1, t + 1)];
            else if ("ArrowUp" === e.key) l = r[Math.max(0, t - 1)];
            else if (null == n) return;
            else if ("smaller" === n.kind && ("ArrowRight" === e.key || "Enter" === e.key)) j(n.parentKey);
            else if ("node" === n.kind && "ArrowRight" === e.key && e.shiftKey) b(n.key);
            else if ("node" === n.kind && "ArrowRight" === e.key && o.has(n.key)) h(n.key);
            else {
                if ("node" !== n.kind || "ArrowLeft" !== e.key || !(n.node.children.length > 0) || o.has(n.key)) return;
                h(n.key);
            }
            (e.preventDefault(),
                null != l && (i(l.key), document.getElementById(S(l.key))?.scrollIntoView({ block: "nearest" })));
        },
        [o, b, j, r, i, c, h],
    );
    return (0, n.jsxs)(n.Fragment, {
        children: [
            (0, n.jsxs)(u.c, {
                children: [
                    (0, n.jsxs)("div", {
                        className: N.z,
                        children: [
                            (0, n.jsx)(s.E, {
                                variant: "body-md/semibold",
                                color: "text-strong",
                                tabularNumbers: !0,
                                children: (0, y.LK)(l),
                            }),
                            (0, n.jsx)(s.E, {
                                variant: "body-sm/normal",
                                color: "text-muted",
                                tabularNumbers: !0,
                                children: (0, y.Tl)(l),
                            }),
                            null == l.started_by
                                ? null
                                : (0, n.jsx)(s.E, {
                                      variant: "body-sm/normal",
                                      color: "text-muted",
                                      children: `Started by ${l.started_by.trace_name}`,
                                  }),
                            0 === l.dropped
                                ? null
                                : (0, n.jsx)(s.E, {
                                      variant: "body-sm/normal",
                                      color: "text-feedback-warning",
                                      children: `${(0, y.xo)(l.dropped)} not recorded`,
                                  }),
                        ],
                    }),
                    (0, n.jsx)(I, { trace: l }),
                    (0, n.jsxs)("div", {
                        className: N.KE,
                        children: [
                            (0, n.jsx)(x.$, { size: "sm", variant: "secondary", text: "Time sinks", onClick: t.reset }),
                            (0, n.jsx)(x.$, {
                                size: "sm",
                                variant: "secondary",
                                text: "Expand all",
                                onClick: t.expandAll,
                            }),
                            (0, n.jsx)(x.$, {
                                size: "sm",
                                variant: "secondary",
                                text: "Collapse all",
                                onClick: t.collapseAll,
                            }),
                            (0, n.jsx)(s.E, {
                                variant: "body-xs/normal",
                                color: "text-muted",
                                children: "Shift-click a span to expand everything under it.",
                            }),
                        ],
                    }),
                    (0, n.jsxs)("div", {
                        role: "tree",
                        tabIndex: 0,
                        "aria-label": "Spans",
                        "aria-activedescendant": null == c ? void 0 : S(c),
                        className: E,
                        style: A,
                        onKeyDown: K,
                        children: [
                            (0, n.jsxs)("div", {
                                className: N.t7,
                                "aria-hidden": !0,
                                children: [
                                    (0, n.jsx)("div", {
                                        className: N.So,
                                        children: (0, n.jsx)(s.E, {
                                            variant: "body-xs/semibold",
                                            color: "text-muted",
                                            children: "Span",
                                        }),
                                    }),
                                    (0, n.jsx)("div", {
                                        className: N.c1,
                                        children: g.map((e) =>
                                            (0, n.jsx)(
                                                s.E,
                                                {
                                                    variant: "body-xs/normal",
                                                    color: "text-muted",
                                                    tabularNumbers: !0,
                                                    className: `${N.io} ${(e / k) * 100 > 85 ? N.L5 : ""}`,
                                                    style: {
                                                        "--custom-conjure-perf-trace-left": String((e / k) * 100),
                                                    },
                                                    children: (0, y.$Q)(e),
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
                                          C,
                                          {
                                              node: e.node,
                                              extent: k,
                                              collapsed: o.has(e.key),
                                              selected: e.key === c,
                                              onSelect: i,
                                              onToggle: h,
                                              onExpandSubtree: b,
                                          },
                                          e.key,
                                      )
                                    : (0, n.jsx)(w, { row: e, extent: k, selected: e.key === c, onReveal: j }, e.key),
                            ),
                        ],
                    }),
                ],
            }),
            (0, n.jsx)(m.j, { children: (0, n.jsx)(M, { node: d }) }),
        ],
    });
}
function K(e) {
    let { transitionState: l, onClose: t, trace: a } = e,
        r = a?.name ?? "Perf Trace";
    return (0, n.jsxs)(h.d, {
        transitionState: l,
        onClose: t,
        size: "xxl",
        maxHeight: "viewport",
        "aria-label": r,
        children: [
            (0, n.jsx)(j.rQ, { title: r }),
            null == a
                ? (0, n.jsx)(u.c, {
                      children: (0, n.jsx)(s.E, {
                          variant: "body-sm/normal",
                          color: "text-muted",
                          children: "This trace is no longer available.",
                      }),
                  })
                : (0, n.jsx)(A, { trace: a }),
        ],
    });
}
function T(e) {
    let { projectId: l, traceId: t, ...a } = e,
        s = (0, r.bG)([b.A], () => b.A.getTimingTrace(l, t), [l, t]);
    return (0, n.jsx)(K, { ...a, trace: s });
}
