var i = n(991690),
    r = n(855986),
    a = n(73153),
    s = n(956518),
    l = n(333807),
    o = n(477754),
    d = n(197184),
    u = n(998218),
    c = n(165610),
    _ = n(5867),
    E = n(818348);
let f = new Map(),
    A = { audible: !1 },
    h = null,
    I = new Map();
function p(e) {
    let t = I.get(e);
    return null != t && Date.now() - t < 5e3;
}
let m = !1,
    g = new Map();
function T(e) {
    let t = g.get(e);
    null != t && (clearTimeout(t.timer), g.delete(e));
}
function S(e) {
    if (!(e.surface.type !== i.U.DEMO && e.surface.type !== i.U.OVERLAY && (0, l.A)(e.applicationId)))
        return void T(e.id);
    let t = e.data.audible;
    if (t === e.data.audioRunsInBackground) return void T(e.id);
    let n = g.get(e.id);
    if (n?.target === t) return;
    T(e.id);
    let r = t ? 1e3 : 15e3,
        a = e.id,
        s = setTimeout(() => {
            g.delete(a);
            let e = (0, c.ny)(f.get(a));
            null != e &&
                e.data.audible === t &&
                e.data.audioRunsInBackground !== t &&
                (f.set(a, { ...e, data: { ...e.data, audioRunsInBackground: t } }), D.emitChange());
        }, r);
    g.set(a, { target: t, timer: s });
}
function N(e, t, n) {
    return ("hidden" === e && !t) || n || m;
}
function C(e, t) {
    return O(e, E.YQ, t);
}
function O(e, t, n) {
    if (null == e) return !1;
    let i = f.get(e);
    return !!(0, c.x1)(i) && !!t(i.data) && (f.set(e, { ...i, data: n(i.data) }), !0);
}
function R(e, t) {
    return null != t && e.launchRequestId !== t;
}
function y(e) {
    for (let t of f.values()) if ((0, c.x1)(t) && t.data.iframeId === e) return t;
}
function L(e, t) {
    let n = y(e);
    if (null == n) return !1;
    let i = C(n.id, t),
        r = (0, c.ny)(f.get(n.id));
    return (null != r && S(r), i);
}
class b extends r.Ay.Store {
    static displayName = "FramesStore";
    isPageLoaded(e, t) {
        let n = f.get(e);
        return (0, c.x1)(n) && n.data.iframeId === t && n.data.pageLoaded;
    }
    getFrame(e) {
        if (null != e) return f.get(e);
    }
    isFramePooled(e) {
        let t = f.get(e);
        return (0, c.x1)(t) && "unpooled" !== t.data.poolVisibility;
    }
    isFrameVisible(e) {
        let t = f.get(e);
        return !(0, c.x1)(t) || "hidden" !== t.data.poolVisibility;
    }
    getFrameByIframeId(e) {
        return y(e);
    }
    isDeviceMuted() {
        return m;
    }
    getMainFrame() {
        return null != h ? (f.get(h) ?? null) : null;
    }
    getAllFrames() {
        return Array.from(f.values());
    }
    getFrameByEmbeddedContext(e, t) {
        if (e.source.type !== o.f.FRAME) return;
        let n = (0, c.ny)(f.get(e.source.frameId));
        if (null != n && n.data.iframeId === t) return n;
    }
    getFrameBySurface(e, t) {
        return f.get((0, c.VA)(e, t));
    }
    getFramesForSurface(e) {
        return Array.from(f.values()).filter((t) => (0, c.VA)(t.applicationId, e) === t.id);
    }
    getFramesForChannel(e) {
        return Array.from(f.values()).filter((t) => (0, d.A)(t.surface) === e);
    }
}
let D = new b(a.h, {
    FRAME_LAUNCH_START: function (e) {
        let {
                applicationId: t,
                frameId: n,
                surface: i,
                hostWindowKey: r,
                launch: a,
                invite: s,
                launchRequestId: l,
            } = e,
            o = (0, c.Yf)(i);
        (T(n),
            f.set(n, {
                id: n,
                applicationId: t,
                intent: o,
                surface: i,
                state: "loading",
                data: null,
                hostWindowKey: r ?? null,
                launch: a,
                invite: s,
                launchRequestId: l,
            }),
            o === c.sV.MAIN && (h = n));
    },
    FRAME_LAUNCH: function (e) {
        let { frameId: t, proxyTicket: n, launch: i, invite: r, hostWindowKey: a, launchRequestId: l } = e,
            o = f.get(t);
        if (null == o || R(o, l)) return !1;
        let d = (0, s.Ay)(o.applicationId),
            E = null != d && null != i.path ? u.A.toURLSafe(i.path, d)?.toString() : d;
        if (null == E) {
            (f.delete(t), h === t && (h = null));
            return;
        }
        let { id: I, applicationId: g, intent: S, surface: N } = o;
        (T(t),
            f.set(t, {
                id: I,
                applicationId: g,
                intent: S,
                surface: N,
                launchRequestId: o.launchRequestId,
                state: "launched",
                data: {
                    url: E,
                    connectedSince: Date.now(),
                    layoutMode: c.y0.FOCUSED,
                    activityPanelMode: _.Gd.PANEL,
                    proxyTicket: n,
                    proxyTicketRefreshing: !1,
                    proxyTicketRequestId: null,
                    proxyTicketForRefresh: p(g),
                    orientationLock: null,
                    pipOrientationLock: null,
                    runsInBackground: !1,
                    audioRunsInBackground: !1,
                    pictureInPictureInteractive: !1,
                    poolVisibility: "unpooled",
                    allowHiddenAudio: !1,
                    muted: m,
                    userMuted: !1,
                    ...A,
                    iframeId: null,
                    pageLoaded: !1,
                    hostWindowKey: a ?? null,
                    launch: i,
                    invite: r,
                },
            }));
    },
    FRAME_LAUNCH_FAIL: function (e) {
        let { frameId: t, launchRequestId: n } = e,
            i = f.get(t);
        if (null != i && R(i, n)) return !1;
        (T(t), f.delete(t), h === t && (h = null));
    },
    FRAME_STOP: function (e) {
        let { frameId: t } = e;
        (T(t), f.delete(t), h === t && (h = null), Array.from(f.values()).some(c.x1) || (m = !1));
    },
    FRAME_CLEAR_MAIN_SLOT: function (e) {
        let { frameId: t } = e;
        if (h !== t) return !1;
        h = null;
    },
    FRAME_PROMOTE: function (e) {
        let { frameId: t } = e;
        if (null == f.get(t)) return !1;
        h = t;
    },
    FRAME_UPDATE_LAYOUT_MODE: function (e) {
        let { frameId: t, layoutMode: n } = e;
        return C(t, (e) => ({ ...e, layoutMode: n }));
    },
    FRAME_SET_PANEL_MODE: function (e) {
        let { frameId: t, activityPanelMode: n } = e;
        return C(t, (e) => ({ ...e, activityPanelMode: n }));
    },
    FRAME_SET_ORIENTATION_LOCK_STATE: function (e) {
        let { frameId: t, lockState: n, pictureInPictureLockState: i } = e;
        return C(t, (e) => ({
            ...e,
            orientationLock: n ?? null,
            pipOrientationLock: void 0 === i ? e.pipOrientationLock : i,
        }));
    },
    FRAME_SET_RUNS_IN_BACKGROUND: function (e) {
        let { frameId: t, enabled: n } = e;
        return C(t, (e) => ({ ...e, runsInBackground: n }));
    },
    FRAME_SET_PICTURE_IN_PICTURE_INTERACTIVE: function (e) {
        let { frameId: t, enabled: n } = e;
        return C(t, (e) => ({ ...e, pictureInPictureInteractive: n }));
    },
    FRAME_SET_PROXY_TICKET_REFRESHING: function (e) {
        let { frameId: t, refreshing: n, requestId: i } = e;
        return C(t, (e) =>
            n ? { ...e, proxyTicketRefreshing: !0, proxyTicketRequestId: i } : { ...e, proxyTicketRefreshing: !1 },
        );
    },
    FRAME_UPDATE_PROXY_TICKET: function (e) {
        let { applicationId: t, frameId: n, proxyTicket: i, refresh: r } = e;
        return C(n, (e) => ({ ...e, proxyTicket: i, proxyTicketForRefresh: r || p(t) }));
    },
    FRAME_POOL_VISIBILITY_UPDATE: function (e) {
        let { frameId: t, poolVisibility: n, allowHiddenAudio: i = !1 } = e,
            r = "hidden" === n && i;
        return C(t, (e) => ({ ...e, poolVisibility: n, allowHiddenAudio: r, muted: N(n, r, e.userMuted) }));
    },
    FRAME_SET_USER_MUTED: function (e) {
        let { frameId: t, muted: n } = e;
        return O(
            t,
            (e) => e.userMuted !== n,
            (e) => ({ ...e, userMuted: n, muted: N(e.poolVisibility, e.allowHiddenAudio, n) }),
        );
    },
    FRAME_SET_DEVICE_MUTED: function (e) {
        let { muted: t } = e;
        if (m === t) return !1;
        for (let e of ((m = t), f.values()))
            (0, c.x1)(e) &&
                f.set(e.id, {
                    ...e,
                    data: { ...e.data, muted: N(e.data.poolVisibility, e.data.allowHiddenAudio, e.data.userMuted) },
                });
    },
    EMBEDDED_APP_SHIM_STATE_UPDATE: function (e) {
        let { iframeId: t, state: n } = e;
        return L(t, (e) => ({ ...e, audible: n.audible }));
    },
    EMBEDDED_APP_SHIM_DISCONNECT: function (e) {
        let { iframeId: t } = e;
        return L(t, (e) => ({ ...e, ...A }));
    },
    FRAME_PAGE_LOADED: function (e) {
        let { frameId: t, iframeId: n, demoStatus: i } = e;
        return O(
            t,
            (e) => e.iframeId === n && (!e.pageLoaded || (null != i && null == e.demoStatus)),
            (e) => ({
                ...e,
                pageLoaded: !0,
                demoStatus: i,
                launch: e.launch.waitForPreviewContent ? { ...e.launch, waitForPreviewContent: !1 } : e.launch,
            }),
        );
    },
    FRAME_IFRAME_MOUNT: function (e) {
        let { frameId: t, iframeId: n } = e,
            i = O(
                t,
                (e) => e.iframeId !== n,
                (e) => ({
                    ...e,
                    iframeId: n,
                    demoStatus: void 0,
                    pageLoaded: !1,
                    pictureInPictureInteractive: !1,
                    ...A,
                }),
            );
        if (i) {
            let e = (0, c.ny)(f.get(t));
            null != e && S(e);
        }
        return i;
    },
    FRAME_IFRAME_UNMOUNT: function (e) {
        let { frameId: t, iframeId: n } = e,
            i = O(
                t,
                (e) => e.iframeId === n,
                (e) => ({ ...e, iframeId: null, pictureInPictureInteractive: !1, ...A }),
            );
        if (i) {
            let e = (0, c.ny)(f.get(t));
            null != e && S(e);
        }
        return i;
    },
    FRAME_HOST_WINDOW_MOUNT: function (e) {
        let { frameId: t, windowKey: n } = e;
        return C(t, (e) => ({ ...e, hostWindowKey: n }));
    },
    FRAME_HOST_WINDOW_UNMOUNT: function (e) {
        let { frameId: t, windowKey: n } = e;
        return O(
            t,
            (e) => e.hostWindowKey === n,
            (e) => ({ ...e, hostWindowKey: null }),
        );
    },
    CHANNEL_SELECT: function (e) {
        return C(h, (e) => ({ ...e, layoutMode: c.y0.PIP }));
    },
    APPLICATION_FRAME_UPDATE: function (e) {
        let { applicationId: t } = e;
        return (I.set(t, Date.now()), !1);
    },
    CONNECTION_OPEN: function () {
        return (I.clear(), !1);
    },
});
n.d(t, {}, { A: D });
