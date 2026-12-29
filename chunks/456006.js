(n.r(t),
    n.d(t, {
        attachFrameHostWindow: () => U,
        attachFrameIframe: () => P,
        clearMainFrameSlot: () => C,
        demoteMainFrame: () => O,
        detachFrameHostWindow: () => w,
        detachFrameIframe: () => M,
        getPendingExplicitRefresh: () => G,
        isLatestProxyTicketRequest: () => k,
        launchFrame: () => N,
        promoteFrame: () => R,
        refreshProxyTicket: () => x,
        resetFrameLayoutModes: () => v,
        setFrameRunsInBackground: () => L,
        setFrameUserMuted: () => b,
        updateFrameLayoutMode: () => y,
        updateFramePanelMode: () => D,
    }));
var i = n(991690),
    r = n(73153),
    a = n(730602),
    s = n(872142),
    l = n(933958),
    o = n(988534);
function d() {
    let e = l.Ay.getCurrentEmbeddedActivity();
    null != e && (0, o.d)({ location: e.location, applicationId: e.applicationId, showFeedback: !1 });
}
var u = n(85982),
    c = n(627363),
    _ = n(197184),
    E = n(91242),
    f = n(457827),
    A = n(731640),
    h = n(182025),
    I = n(143454),
    p = n(165610),
    m = n(5867);
let g = 0,
    T = 0,
    S = new Map();
async function N(e) {
    let {
            applicationId: t,
            surface: n,
            launch: l,
            analyticsContext: o,
            hostWindowKey: f,
            shareTicket: m,
            showErrorModal: T = !0,
            invite: S,
        } = e,
        N = (0, p.VA)(t, n),
        O = E.A.getFrame(N);
    if (null != O) {
        let e = (0, A.zN)(N);
        return (
            null == e && (e = (0, A.U)(h.cu.LAUNCH_FRAME, N, t, n)),
            e.finish({ type: h.Vj.REUSED }),
            O.intent === p.sV.MAIN && (R(N), y({ frameId: N, layoutMode: p.y0.FOCUSED })),
            N
        );
    }
    (0, p.Yf)(n) === p.sV.MAIN && (d(), C());
    let L = (0, A.U)(h.cu.LAUNCH_FRAME, N, t, n),
        b = ++g;
    r.h.dispatch({
        type: "FRAME_LAUNCH_START",
        applicationId: t,
        frameId: N,
        surface: n,
        hostWindowKey: f,
        launch: l,
        invite: S,
        launchRequestId: b,
    });
    try {
        c.YY.fetchMany([t]);
        let e = L.span(h.aY.PROXY_TICKET, async (e) => {
                let r = (0, _.V)(n),
                    s =
                        n.type === i.U.DEMO
                            ? await (0, a.Gt)(t, void 0, n.type, void 0, m)
                            : await (0, a.Gt)(t, r, n.type, S);
                return (s.prefetched && e.setStatus(h.xo.PREFETCHED), s.ticket);
            }),
            s = (0, I.UR)(L, t),
            [d] = await Promise.all([e, s]);
        return (
            r.h.dispatch({
                type: "FRAME_LAUNCH",
                applicationId: t,
                frameId: N,
                surface: n,
                proxyTicket: d,
                analyticsContext: o,
                launch: l ?? {},
                invite: S,
                hostWindowKey: f,
                launchRequestId: b,
            }),
            N
        );
    } catch (e) {
        if (T) {
            let n = await (0, s.f)(e, t);
            (0, u.A)(n.message);
        }
        throw (
            r.h.dispatch({
                type: "FRAME_LAUNCH_FAIL",
                surface: n,
                applicationId: t,
                frameId: N,
                launchRequestId: b,
                error: e,
                analyticsContext: o,
            }),
            e
        );
    }
}
function C() {
    let e = E.A.getMainFrame();
    null != e && (e.intent === p.sV.MAIN ? (0, f.r)(e.id) : O(e.id));
}
function O(e) {
    E.A.getMainFrame()?.id === e && (v(e), r.h.dispatch({ type: "FRAME_CLEAR_MAIN_SLOT", frameId: e }));
}
function R(e) {
    null != E.A.getFrame(e) &&
        E.A.getMainFrame()?.id !== e &&
        (d(), C(), r.h.dispatch({ type: "FRAME_PROMOTE", frameId: e }));
}
function y(e) {
    let { frameId: t, layoutMode: n } = e,
        i = E.A.getFrame(t);
    null != i &&
        r.h.dispatch({ type: "FRAME_UPDATE_LAYOUT_MODE", applicationId: i.applicationId, frameId: t, layoutMode: n });
}
function L(e, t) {
    r.h.dispatch({ type: "FRAME_SET_RUNS_IN_BACKGROUND", frameId: e, enabled: t });
}
function b(e, t) {
    r.h.dispatch({ type: "FRAME_SET_USER_MUTED", frameId: e, muted: t });
}
function D(e, t) {
    r.h.dispatch({ type: "FRAME_SET_PANEL_MODE", frameId: e, activityPanelMode: t });
}
function v(e) {
    (y({ frameId: e, layoutMode: p.y0.FOCUSED }), D(e, m.Gd.PANEL));
}
function P(e, t) {
    r.h.dispatch({ type: "FRAME_IFRAME_MOUNT", frameId: e, iframeId: t });
}
function M(e, t) {
    r.h.dispatch({ type: "FRAME_IFRAME_UNMOUNT", frameId: e, iframeId: t });
}
function U(e, t) {
    r.h.dispatch({ type: "FRAME_HOST_WINDOW_MOUNT", frameId: e, windowKey: t });
}
function w(e, t) {
    r.h.dispatch({ type: "FRAME_HOST_WINDOW_UNMOUNT", frameId: e, windowKey: t });
}
function G(e) {
    let t = E.A.getFrame(e),
        n = (0, p.x1)(t) ? t.data.proxyTicketRequestId : null;
    return null != n ? S.get(n) : void 0;
}
async function x(e) {
    let { refresh: t = !1 } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        n = E.A.getFrame(e);
    if (null == n || n.surface.type === i.U.DEMO) return !1;
    let l = ++T,
        o = (async function (e, t, n) {
            let { applicationId: i, surface: l, id: o } = e,
                d = (0, p.x1)(e) ? e.data.invite : e.invite;
            r.h.dispatch({
                type: "FRAME_SET_PROXY_TICKET_REFRESHING",
                applicationId: i,
                frameId: o,
                refreshing: !0,
                requestId: t,
            });
            try {
                let e = await (0, a.D2)(i, (0, _.V)(l), l.type, d);
                k(o, t) &&
                    r.h.dispatch({
                        type: "FRAME_UPDATE_PROXY_TICKET",
                        applicationId: i,
                        frameId: o,
                        proxyTicket: e,
                        refresh: n,
                    });
            } catch (t) {
                let e = await (0, s.f)(t, i);
                return ((0, u.A)(e.message), !1);
            } finally {
                k(o, t) &&
                    r.h.dispatch({
                        type: "FRAME_SET_PROXY_TICKET_REFRESHING",
                        applicationId: i,
                        frameId: o,
                        refreshing: !1,
                        requestId: t,
                    });
            }
            return !0;
        })(n, l, t);
    if (!t) return o;
    S.set(l, o);
    try {
        return await o;
    } finally {
        S.delete(l);
    }
}
function k(e, t) {
    let n = E.A.getFrame(e);
    return (0, p.x1)(n) && n.data.proxyTicketRequestId === t;
}
