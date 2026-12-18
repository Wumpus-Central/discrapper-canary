(n.r(t),
    n.d(t, {
        attachFrameHostWindow: () => U,
        attachFrameIframe: () => P,
        clearMainFrameSlot: () => S,
        demoteMainFrame: () => N,
        detachFrameHostWindow: () => w,
        detachFrameIframe: () => M,
        launchFrame: () => T,
        promoteFrame: () => C,
        refreshProxyTicket: () => G,
        resetFrameGuestClaims: () => L,
        resetFrameLayoutModes: () => v,
        setFramePictureInPictureInteractive: () => y,
        setFrameRunsInBackground: () => R,
        setFrameUserMuted: () => b,
        updateFrameLayoutMode: () => O,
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
var c = n(85982),
    u = n(627363),
    _ = n(197184),
    E = n(91242),
    f = n(457827),
    A = n(731640),
    h = n(182025),
    I = n(143454),
    p = n(165610),
    m = n(5867);
let g = 0;
async function T(e) {
    let {
            applicationId: t,
            surface: n,
            launch: l,
            analyticsContext: o,
            hostWindowKey: f,
            shareTicket: m,
            showErrorModal: T = !0,
            invite: N,
        } = e,
        R = (0, p.VA)(t, n),
        y = E.A.getFrame(R);
    if (null != y) {
        let e = (0, A.zN)(R);
        return (
            null == e && (e = (0, A.U)(h.cu.LAUNCH_FRAME, R, t, n)),
            e.finish({ type: h.Vj.REUSED }),
            y.intent === p.sV.MAIN && (C(R), O({ frameId: R, layoutMode: p.y0.FOCUSED })),
            R
        );
    }
    (0, p.Yf)(n) === p.sV.MAIN && (d(), S());
    let L = (0, A.U)(h.cu.LAUNCH_FRAME, R, t, n),
        b = ++g;
    r.h.dispatch({
        type: "FRAME_LAUNCH_START",
        applicationId: t,
        frameId: R,
        surface: n,
        hostWindowKey: f,
        launch: l,
        invite: N,
        launchRequestId: b,
    });
    try {
        u.YY.fetchMany([t]);
        let e = L.span(h.aY.PROXY_TICKET, async (e) => {
                let r = (0, _.V)(n),
                    s =
                        n.type === i.U.DEMO
                            ? await (0, a.Gt)(t, void 0, n.type, void 0, m)
                            : await (0, a.Gt)(t, r, n.type, N);
                return (s.prefetched && e.setStatus(h.xo.PREFETCHED), s.ticket);
            }),
            s = (0, I.UR)(L, t),
            [d] = await Promise.all([e, s]);
        return (
            r.h.dispatch({
                type: "FRAME_LAUNCH",
                applicationId: t,
                frameId: R,
                surface: n,
                proxyTicket: d,
                analyticsContext: o,
                launch: l ?? {},
                invite: N,
                hostWindowKey: f,
                launchRequestId: b,
            }),
            R
        );
    } catch (e) {
        if (T) {
            let n = await (0, s.f)(e, t);
            (0, c.A)(n.message);
        }
        throw (
            r.h.dispatch({
                type: "FRAME_LAUNCH_FAIL",
                surface: n,
                applicationId: t,
                frameId: R,
                launchRequestId: b,
                error: e,
                analyticsContext: o,
            }),
            e
        );
    }
}
function S() {
    let e = E.A.getMainFrame();
    null != e && (e.intent === p.sV.MAIN ? (0, f.r)(e.id) : N(e.id));
}
function N(e) {
    E.A.getMainFrame()?.id === e && (v(e), r.h.dispatch({ type: "FRAME_CLEAR_MAIN_SLOT", frameId: e }));
}
function C(e) {
    null != E.A.getFrame(e) &&
        E.A.getMainFrame()?.id !== e &&
        (d(), S(), r.h.dispatch({ type: "FRAME_PROMOTE", frameId: e }));
}
function O(e) {
    let { frameId: t, layoutMode: n } = e,
        i = E.A.getFrame(t);
    null != i &&
        r.h.dispatch({ type: "FRAME_UPDATE_LAYOUT_MODE", applicationId: i.applicationId, frameId: t, layoutMode: n });
}
function R(e, t) {
    r.h.dispatch({ type: "FRAME_SET_RUNS_IN_BACKGROUND", frameId: e, enabled: t });
}
function y(e, t) {
    r.h.dispatch({ type: "FRAME_SET_PICTURE_IN_PICTURE_INTERACTIVE", frameId: e, enabled: t });
}
function L(e) {
    y(e, !1);
}
function b(e, t) {
    r.h.dispatch({ type: "FRAME_SET_USER_MUTED", frameId: e, muted: t });
}
function D(e, t) {
    r.h.dispatch({ type: "FRAME_SET_PANEL_MODE", frameId: e, activityPanelMode: t });
}
function v(e) {
    (O({ frameId: e, layoutMode: p.y0.FOCUSED }), D(e, m.Gd.PANEL));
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
async function G(e) {
    let { refresh: t = !1 } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        n = E.A.getFrame(e);
    if (null == n) return !1;
    let { applicationId: l, surface: o } = n;
    if (o.type === i.U.DEMO) return !1;
    let d = (0, p.x1)(n) ? n.data.invite : n.invite;
    r.h.dispatch({ type: "FRAME_SET_PROXY_TICKET_REFRESHING", applicationId: l, frameId: e, refreshing: !0 });
    try {
        let n = await (0, a.D2)(l, (0, _.V)(o), o.type, d);
        r.h.dispatch({ type: "FRAME_UPDATE_PROXY_TICKET", applicationId: l, frameId: e, proxyTicket: n, refresh: t });
    } catch (t) {
        let e = await (0, s.f)(t, l);
        return ((0, c.A)(e.message), !1);
    } finally {
        r.h.dispatch({ type: "FRAME_SET_PROXY_TICKET_REFRESHING", applicationId: l, frameId: e, refreshing: !1 });
    }
    return !0;
}
