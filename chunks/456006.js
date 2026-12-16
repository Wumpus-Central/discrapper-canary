(n.r(t),
    n.d(t, {
        attachFrameHostWindow: () => M,
        attachFrameIframe: () => v,
        clearMainFrameSlot: () => T,
        demoteMainFrame: () => S,
        detachFrameHostWindow: () => U,
        detachFrameIframe: () => P,
        launchFrame: () => g,
        promoteFrame: () => N,
        refreshProxyTicket: () => w,
        resetFrameGuestClaims: () => y,
        resetFrameLayoutModes: () => D,
        setFramePictureInPictureInteractive: () => R,
        setFrameRunsInBackground: () => O,
        setFrameUserMuted: () => L,
        updateFrameLayoutMode: () => C,
        updateFramePanelMode: () => b,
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
    u = n(197184),
    _ = n(91242),
    E = n(457827),
    A = n(731640),
    f = n(182025),
    h = n(534645),
    I = n(165610),
    p = n(5867);
let m = 0;
async function g(e) {
    let {
            applicationId: t,
            surface: n,
            launch: l,
            analyticsContext: o,
            hostWindowKey: E,
            shareTicket: p,
            showErrorModal: g = !0,
            invite: S,
        } = e,
        O = (0, I.VA)(t, n),
        R = _.A.getFrame(O);
    if (null != R) {
        let e = (0, A.zN)(O);
        return (
            null == e && (e = (0, A.U)(f.cu.LAUNCH_FRAME, O, t, n)),
            e.finish({ type: f.Vj.REUSED }),
            R.intent === I.sV.MAIN && (N(O), C({ frameId: O, layoutMode: I.y0.FOCUSED })),
            O
        );
    }
    (0, I.Yf)(n) === I.sV.MAIN && (d(), T());
    let y = (0, A.U)(f.cu.LAUNCH_FRAME, O, t, n),
        L = ++m;
    r.h.dispatch({
        type: "FRAME_LAUNCH_START",
        applicationId: t,
        frameId: O,
        surface: n,
        hostWindowKey: E,
        launch: l,
        invite: S,
        launchRequestId: L,
    });
    try {
        let e = y.span(f.aY.PROXY_TICKET, async (e) => {
                let r = (0, u.V)(n),
                    s =
                        n.type === i.U.DEMO
                            ? await (0, a.Gt)(t, void 0, n.type, void 0, p)
                            : await (0, a.Gt)(t, r, n.type, S);
                return (s.prefetched && e.setStatus(f.xo.PREFETCHED), s.ticket);
            }),
            s = (0, h.U)(y, t),
            [d] = await Promise.all([e, s]);
        return (
            r.h.dispatch({
                type: "FRAME_LAUNCH",
                applicationId: t,
                frameId: O,
                surface: n,
                proxyTicket: d,
                analyticsContext: o,
                launch: l ?? {},
                invite: S,
                hostWindowKey: E,
                launchRequestId: L,
            }),
            O
        );
    } catch (e) {
        if (g) {
            let n = await (0, s.f)(e, t);
            (0, c.A)(n.message);
        }
        throw (
            r.h.dispatch({
                type: "FRAME_LAUNCH_FAIL",
                surface: n,
                applicationId: t,
                frameId: O,
                launchRequestId: L,
                error: e,
                analyticsContext: o,
            }),
            e
        );
    }
}
function T() {
    let e = _.A.getMainFrame();
    null != e && (e.intent === I.sV.MAIN ? (0, E.r)(e.id) : S(e.id));
}
function S(e) {
    _.A.getMainFrame()?.id === e && (D(e), r.h.dispatch({ type: "FRAME_CLEAR_MAIN_SLOT", frameId: e }));
}
function N(e) {
    null != _.A.getFrame(e) &&
        _.A.getMainFrame()?.id !== e &&
        (d(), T(), r.h.dispatch({ type: "FRAME_PROMOTE", frameId: e }));
}
function C(e) {
    let { frameId: t, layoutMode: n } = e,
        i = _.A.getFrame(t);
    null != i &&
        r.h.dispatch({ type: "FRAME_UPDATE_LAYOUT_MODE", applicationId: i.applicationId, frameId: t, layoutMode: n });
}
function O(e, t) {
    r.h.dispatch({ type: "FRAME_SET_RUNS_IN_BACKGROUND", frameId: e, enabled: t });
}
function R(e, t) {
    r.h.dispatch({ type: "FRAME_SET_PICTURE_IN_PICTURE_INTERACTIVE", frameId: e, enabled: t });
}
function y(e) {
    R(e, !1);
}
function L(e, t) {
    r.h.dispatch({ type: "FRAME_SET_USER_MUTED", frameId: e, muted: t });
}
function b(e, t) {
    r.h.dispatch({ type: "FRAME_SET_PANEL_MODE", frameId: e, activityPanelMode: t });
}
function D(e) {
    (C({ frameId: e, layoutMode: I.y0.FOCUSED }), b(e, p.Gd.PANEL));
}
function v(e, t) {
    r.h.dispatch({ type: "FRAME_IFRAME_MOUNT", frameId: e, iframeId: t });
}
function P(e, t) {
    r.h.dispatch({ type: "FRAME_IFRAME_UNMOUNT", frameId: e, iframeId: t });
}
function M(e, t) {
    r.h.dispatch({ type: "FRAME_HOST_WINDOW_MOUNT", frameId: e, windowKey: t });
}
function U(e, t) {
    r.h.dispatch({ type: "FRAME_HOST_WINDOW_UNMOUNT", frameId: e, windowKey: t });
}
async function w(e) {
    let { refresh: t = !1 } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        n = _.A.getFrame(e);
    if (null == n) return !1;
    let { applicationId: l, surface: o } = n;
    if (o.type === i.U.DEMO) return !1;
    let d = (0, I.x1)(n) ? n.data.invite : n.invite;
    r.h.dispatch({ type: "FRAME_SET_PROXY_TICKET_REFRESHING", applicationId: l, frameId: e, refreshing: !0 });
    try {
        let n = await (0, a.D2)(l, (0, u.V)(o), o.type, d);
        r.h.dispatch({ type: "FRAME_UPDATE_PROXY_TICKET", applicationId: l, frameId: e, proxyTicket: n, refresh: t });
    } catch (t) {
        let e = await (0, s.f)(t, l);
        return ((0, c.A)(e.message), !1);
    } finally {
        r.h.dispatch({ type: "FRAME_SET_PROXY_TICKET_REFRESHING", applicationId: l, frameId: e, refreshing: !1 });
    }
    return !0;
}
