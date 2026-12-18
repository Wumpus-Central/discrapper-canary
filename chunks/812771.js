var a,
    n = r(477900),
    i = r(582128),
    s = r(503698),
    u = r.n(s),
    d = r(435558),
    l = r(646514),
    c = r(602853),
    o = r(817281),
    b = r(761929),
    h = r(925166),
    f = r(76268),
    S = r(964404),
    p = r(743898),
    C = r(909735),
    m = r(53569),
    g =
        (((a = {})[(a.PostSidebar = 0)] = "PostSidebar"),
        (a[(a.ThreadSidebar = 1)] = "ThreadSidebar"),
        (a[(a.CallChatSidebar = 2)] = "CallChatSidebar"),
        (a[(a.MessageRequestSidebar = 3)] = "MessageRequestSidebar"),
        (a[(a.HomeSidebar = 4)] = "HomeSidebar"),
        (a[(a.StageAudienceSidebar = 5)] = "StageAudienceSidebar"),
        (a[(a.CapDetailsSidebar = 6)] = "CapDetailsSidebar"),
        a);
function R(e) {
    let { resizableNode: t, onApply: r, onEmit: a, onEnd: i, capturePointer: s } = e,
        u = (0, b.A)({
            resizableDomNodeRef: t,
            onApplyDimension: r,
            onElementResize: a,
            onElementResizeEnd: i,
            orientation: b.R.HORIZONTAL_LEFT,
            throttleDuration: 16,
            usePointerEvents: s,
        });
    return s ? (0, n.jsx)(A, { handleResizeStart: u }) : (0, n.jsx)("div", { onMouseDown: u, className: m.Di });
}
function A(e) {
    let { handleResizeStart: t } = e,
        r = i.useCallback(
            (e) => {
                0 === e.button && (e.currentTarget.setPointerCapture(e.pointerId), t(e));
            },
            [t],
        );
    return (0, n.jsx)("div", { onPointerDown: r, className: m.Di });
}
r.d(
    t,
    {},
    {
        A: function (e) {
            let {
                    sidebarType: t,
                    maxWidth: r,
                    onWidthChange: a,
                    children: s,
                    floatingLayer: b,
                    capturePointer: g = !1,
                    minWidth: A = 450,
                    defaultWidth: x,
                    persistOnResizeOnly: D = !1,
                    canFloat: E = !0,
                } = e,
                j = i.useRef(null),
                k = i.useRef(null),
                y = i.useRef(null),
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
                        case 6:
                            return "capDetailsSidebarWidth";
                    }
                })(t),
                v = E && (0, p.P)({ maxWidth: r, minWidth: A }),
                P = (0, c.r)(l.A.modules.chat.RESIZE_HANDLE_WIDTH),
                W = (0, C.f4)("ChannelChatResizableSidebar") && (1 === t || 0 === t),
                w = h.A.useConfig({ location: "ChannelChatResizableSidebar" }),
                z = !((0, f.A)() && w.sidebarEnabled) || w.appBarToggleEnabled,
                T = Math.max((null != x ? (S.Ay.getUserAgnosticState()[N] ?? x) : S.Ay[N]) ?? A, A),
                L = i.useRef(T),
                U = i.useRef(T),
                H = i.useRef(!1),
                _ = i.useCallback(
                    (e) => {
                        let t = (0, d.clamp)(e, A, r);
                        ((L.current = t), null != j.current && (j.current.style.width = `${t}px`));
                        let a = v || W ? t : t + P;
                        (null != k.current && (k.current.style.minWidth = `${a}px`),
                            null != y.current && (y.current.style.width = `${a}px`));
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
                    a?.(L.current, v);
                }, [a, v]),
                q = i.useCallback(() => {
                    (!D || H.current) && ((H.current = !1), o.Ay.updatedUnsyncedSettings({ [N]: L.current }));
                }, [N, D]);
            (i.useLayoutEffect(() => {
                (_(U.current), M());
            }, [_, M]),
                i.useEffect(() => {
                    v && (H.current = !1);
                }, [v]));
            let F = b ?? i.Fragment;
            return (0, n.jsxs)(n.Fragment, {
                children: [
                    !v && (0, n.jsx)("div", { ref: k }),
                    (0, n.jsx)(F, {
                        children: (0, n.jsxs)("div", {
                            className: u()(m.PA, { [m.Nc]: W, [m.cg]: z }),
                            children: [
                                (0, n.jsx)("div", { ref: y, className: u()(m.Uc, { [m.DU]: v, [m.iK]: !v }) }),
                                !v &&
                                    (0, n.jsx)(R, {
                                        resizableNode: j,
                                        onApply: I,
                                        onEmit: M,
                                        onEnd: q,
                                        capturePointer: g,
                                    }),
                                (0, n.jsx)("div", { ref: j, className: u()(m.kL, { [m.DU]: v }), children: s }),
                            ],
                        }),
                    }),
                ],
            });
        },
        X: g,
    },
);
