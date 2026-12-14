var n,
    a = t(477900),
    i = t(582128),
    s = t(503698),
    u = t.n(s),
    d = t(435558),
    l = t(646514),
    c = t(602853),
    o = t(817281),
    b = t(761929),
    h = t(925166),
    f = t(76268),
    S = t(964404),
    m = t(743898),
    p = t(909735),
    C = t(53569),
    g =
        (((n = {})[(n.PostSidebar = 0)] = "PostSidebar"),
        (n[(n.ThreadSidebar = 1)] = "ThreadSidebar"),
        (n[(n.CallChatSidebar = 2)] = "CallChatSidebar"),
        (n[(n.MessageRequestSidebar = 3)] = "MessageRequestSidebar"),
        (n[(n.HomeSidebar = 4)] = "HomeSidebar"),
        (n[(n.StageAudienceSidebar = 5)] = "StageAudienceSidebar"),
        n);
function R(e) {
    let { resizableNode: r, onApply: t, onEmit: n, onEnd: i, capturePointer: s } = e,
        u = (0, b.A)({
            resizableDomNodeRef: r,
            onApplyDimension: t,
            onElementResize: n,
            onElementResizeEnd: i,
            orientation: b.R.HORIZONTAL_LEFT,
            throttleDuration: 16,
            usePointerEvents: s,
        });
    return s ? (0, a.jsx)(A, { handleResizeStart: u }) : (0, a.jsx)("div", { onMouseDown: u, className: C.Di });
}
function A(e) {
    let { handleResizeStart: r } = e,
        t = i.useCallback(
            (e) => {
                0 === e.button && (e.currentTarget.setPointerCapture(e.pointerId), r(e));
            },
            [r],
        );
    return (0, a.jsx)("div", { onPointerDown: t, className: C.Di });
}
t.d(
    r,
    {},
    {
        A: function (e) {
            let {
                    sidebarType: r,
                    maxWidth: t,
                    onWidthChange: n,
                    children: s,
                    floatingLayer: b,
                    capturePointer: g = !1,
                    minWidth: A = 450,
                    defaultWidth: x = A,
                    persistOnResizeOnly: E = !1,
                    canFloat: j = !0,
                } = e,
                k = i.useRef(null),
                D = i.useRef(null),
                N = i.useRef(null),
                y = (function (e) {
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
                })(r),
                v = j && (0, m.P)({ maxWidth: t, minWidth: A }),
                P = (0, c.r)(l.A.modules.chat.RESIZE_HANDLE_WIDTH),
                W = (0, p.f4)("ChannelChatResizableSidebar") && (1 === r || 0 === r),
                w = h.A.useConfig({ location: "ChannelChatResizableSidebar" }),
                z = !((0, f.A)() && w.sidebarEnabled) || w.appBarToggleEnabled,
                T = Math.max(S.Ay[y] ?? x, A),
                L = i.useRef(T),
                H = i.useRef(T),
                U = i.useRef(!1),
                _ = i.useCallback(
                    (e) => {
                        let r = (0, d.clamp)(e, A, t);
                        ((L.current = r), null != k.current && (k.current.style.width = `${r}px`));
                        let n = v || W ? r : r + P;
                        (null != D.current && (D.current.style.minWidth = `${n}px`),
                            null != N.current && (N.current.style.width = `${n}px`));
                    },
                    [A, t, v, W, P],
                ),
                I = i.useCallback(
                    (e) => {
                        let r = L.current;
                        (_(e), (H.current = L.current), L.current !== r && (U.current = !0));
                    },
                    [_],
                ),
                M = i.useCallback(() => {
                    n?.(L.current, v);
                }, [n, v]),
                q = i.useCallback(() => {
                    (!E || U.current) && ((U.current = !1), o.Ay.updatedUnsyncedSettings({ [y]: L.current }));
                }, [y, E]);
            i.useLayoutEffect(() => {
                (_(H.current), M());
            }, [_, M]);
            let F = b ?? i.Fragment;
            return (0, a.jsxs)(a.Fragment, {
                children: [
                    !v && (0, a.jsx)("div", { ref: D }),
                    (0, a.jsx)(F, {
                        children: (0, a.jsxs)("div", {
                            className: u()(C.PA, { [C.Nc]: W, [C.cg]: z }),
                            children: [
                                (0, a.jsx)("div", { ref: N, className: u()(C.Uc, { [C.DU]: v, [C.iK]: !v }) }),
                                !v &&
                                    (0, a.jsx)(R, {
                                        resizableNode: k,
                                        onApply: I,
                                        onEmit: M,
                                        onEnd: q,
                                        capturePointer: g,
                                    }),
                                (0, a.jsx)("div", { ref: k, className: u()(C.kL, { [C.DU]: v }), children: s }),
                            ],
                        }),
                    }),
                ],
            });
        },
        X: g,
    },
);
