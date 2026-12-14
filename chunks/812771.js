var n,
    a = r(477900),
    i = r(582128),
    s = r(503698),
    u = r.n(s),
    l = r(435558),
    d = r(646514),
    c = r(602853),
    o = r(817281),
    b = r(761929),
    h = r(925166),
    f = r(76268),
    S = r(964404),
    m = r(743898),
    p = r(909735),
    g = r(53569),
    C =
        (((n = {})[(n.PostSidebar = 0)] = "PostSidebar"),
        (n[(n.ThreadSidebar = 1)] = "ThreadSidebar"),
        (n[(n.CallChatSidebar = 2)] = "CallChatSidebar"),
        (n[(n.MessageRequestSidebar = 3)] = "MessageRequestSidebar"),
        (n[(n.HomeSidebar = 4)] = "HomeSidebar"),
        (n[(n.StageAudienceSidebar = 5)] = "StageAudienceSidebar"),
        n);
function R(e) {
    let { resizableNode: t, onApply: r, onEmit: n, onEnd: i, capturePointer: s } = e,
        u = (0, b.A)({
            resizableDomNodeRef: t,
            onApplyDimension: r,
            onElementResize: n,
            onElementResizeEnd: i,
            orientation: b.R.HORIZONTAL_LEFT,
            throttleDuration: 16,
            usePointerEvents: s,
        });
    return s ? (0, a.jsx)(A, { handleResizeStart: u }) : (0, a.jsx)("div", { onMouseDown: u, className: g.Di });
}
function A(e) {
    let { handleResizeStart: t } = e,
        r = i.useCallback(
            (e) => {
                0 === e.button && (e.currentTarget.setPointerCapture(e.pointerId), t(e));
            },
            [t],
        );
    return (0, a.jsx)("div", { onPointerDown: r, className: g.Di });
}
r.d(
    t,
    {},
    {
        A: function (e) {
            let {
                    sidebarType: t,
                    maxWidth: r,
                    onWidthChange: n,
                    children: s,
                    floatingLayer: b,
                    capturePointer: C = !1,
                    minWidth: A = 450,
                    defaultWidth: x,
                    persistOnResizeOnly: E = !1,
                    canFloat: j = !0,
                } = e,
                k = i.useRef(null),
                y = i.useRef(null),
                D = i.useRef(null),
                N = (function (e) {
                    switch (e) {
                        case 0:
                            return "postSidebarWidth";
                        case 1:
                            return "threadSidebarWidth";
                        case 2:
                            return "callChatSidebarWidth";
                        case 3:
                            return "messageRequestSidebarWidth";
                        case 4:
                            return "homeSidebarWidth";
                        case 5:
                            return "stageAudienceSidebarWidth";
                    }
                })(t),
                v = j && (0, m.P)({ maxWidth: r, minWidth: A }),
                P = (0, c.r)(d.A.modules.chat.RESIZE_HANDLE_WIDTH),
                W = (0, p.f4)("ChannelChatResizableSidebar") && (1 === t || 0 === t),
                w = h.A.useConfig({ location: "ChannelChatResizableSidebar" }),
                z = !((0, f.A)() && w.sidebarEnabled) || w.appBarToggleEnabled,
                T = Math.max((null != x ? (S.Ay.getUserAgnosticState()[N] ?? x) : S.Ay[N]) ?? A, A),
                L = i.useRef(T),
                U = i.useRef(T),
                H = i.useRef(!1),
                _ = i.useCallback(
                    (e) => {
                        let t = (0, l.clamp)(e, A, r);
                        ((L.current = t), null != k.current && (k.current.style.width = `${t}px`));
                        let n = v || W ? t : t + P;
                        (null != y.current && (y.current.style.minWidth = `${n}px`),
                            null != D.current && (D.current.style.width = `${n}px`));
                    },
                    [A, r, v, W, P],
                ),
                I = i.useCallback(
                    (e) => {
                        let t = L.current;
                        (_(e), (U.current = L.current), L.current !== t && (H.current = !0));
                    },
                    [_],
                ),
                M = i.useCallback(() => {
                    n?.(L.current, v);
                }, [n, v]),
                q = i.useCallback(() => {
                    (!E || H.current) && ((H.current = !1), o.Ay.updatedUnsyncedSettings({ [N]: L.current }));
                }, [N, E]);
            (i.useLayoutEffect(() => {
                (_(U.current), M());
            }, [_, M]),
                i.useEffect(() => {
                    v && (H.current = !1);
                }, [v]));
            let F = b ?? i.Fragment;
            return (0, a.jsxs)(a.Fragment, {
                children: [
                    !v && (0, a.jsx)("div", { ref: y }),
                    (0, a.jsx)(F, {
                        children: (0, a.jsxs)("div", {
                            className: u()(g.PA, { [g.Nc]: W, [g.cg]: z }),
                            children: [
                                (0, a.jsx)("div", { ref: D, className: u()(g.Uc, { [g.DU]: v, [g.iK]: !v }) }),
                                !v &&
                                    (0, a.jsx)(R, {
                                        resizableNode: k,
                                        onApply: I,
                                        onEmit: M,
                                        onEnd: q,
                                        capturePointer: C,
                                    }),
                                (0, a.jsx)("div", { ref: k, className: u()(g.kL, { [g.DU]: v }), children: s }),
                            ],
                        }),
                    }),
                ],
            });
        },
        X: C,
    },
);
