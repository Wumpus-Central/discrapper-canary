var i = n(855986),
    r = n(73153),
    a = n(956518),
    s = n(477754),
    l = n(197184),
    o = n(998218),
    d = n(165610),
    c = n(5867),
    u = n(818348);
let _ = new Map(),
    E = { audible: !1 },
    f = null,
    A = new Map();
function h(e) {
    let t = A.get(e);
    return null != t && Date.now() - t < 5e3;
}
let I = !1;
function p(e, t) {
    return "hidden" === e || t || I;
}
function m(e, t) {
    return g(e, u.YQ, t);
}
function g(e, t, n) {
    if (null == e) return !1;
    let i = _.get(e);
    return !!(0, d.x1)(i) && !!t(i.data) && (_.set(e, { ...i, data: n(i.data) }), !0);
}
function T(e, t) {
    return null != t && e.launchRequestId !== t;
}
function S(e) {
    for (let t of _.values()) if ((0, d.x1)(t) && t.data.iframeId === e) return t;
}
function N(e, t) {
    let n = S(e);
    return null != n && m(n.id, t);
}
class C extends i.Ay.Store {
    static displayName = "FramesStore";
    isPageLoaded(e, t) {
        let n = _.get(e);
        return (0, d.x1)(n) && n.data.iframeId === t && n.data.pageLoaded;
    }
    getFrame(e) {
        if (null != e) return _.get(e);
    }
    isFramePooled(e) {
        let t = _.get(e);
        return (0, d.x1)(t) && "unpooled" !== t.data.poolVisibility;
    }
    isFrameVisible(e) {
        let t = _.get(e);
        return !(0, d.x1)(t) || "hidden" !== t.data.poolVisibility;
    }
    getFrameByIframeId(e) {
        return S(e);
    }
    isDeviceMuted() {
        return I;
    }
    getMainFrame() {
        return null != f ? (_.get(f) ?? null) : null;
    }
    getAllFrames() {
        return Array.from(_.values());
    }
    getFrameByEmbeddedContext(e, t) {
        if (e.source.type !== s.f.FRAME) return;
        let n = (0, d.ny)(_.get(e.source.frameId));
        if (null != n && n.data.iframeId === t) return n;
    }
    getFrameBySurface(e, t) {
        return _.get((0, d.VA)(e, t));
    }
    getFramesForSurface(e) {
        return Array.from(_.values()).filter((t) => (0, d.VA)(t.applicationId, e) === t.id);
    }
    getFramesForChannel(e) {
        return Array.from(_.values()).filter((t) => (0, l.A)(t.surface) === e);
    }
}
let O = new C(r.h, {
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
            o = (0, d.Yf)(i);
        (_.set(n, {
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
            o === d.sV.MAIN && (f = n));
    },
    FRAME_LAUNCH: function (e) {
        let { frameId: t, proxyTicket: n, launch: i, invite: r, hostWindowKey: s, launchRequestId: l } = e,
            u = _.get(t);
        if (null == u || T(u, l)) return !1;
        let A = (0, a.Ay)(u.applicationId),
            p = null != A && null != i.path ? o.A.toURLSafe(i.path, A)?.toString() : A;
        if (null == p) {
            (_.delete(t), f === t && (f = null));
            return;
        }
        let { id: m, applicationId: g, intent: S, surface: N } = u;
        _.set(t, {
            id: m,
            applicationId: g,
            intent: S,
            surface: N,
            launchRequestId: u.launchRequestId,
            state: "launched",
            data: {
                url: p,
                connectedSince: Date.now(),
                layoutMode: d.y0.FOCUSED,
                activityPanelMode: c.Gd.PANEL,
                proxyTicket: n,
                proxyTicketRefreshing: !1,
                proxyTicketRequestId: null,
                proxyTicketForRefresh: h(g),
                orientationLock: null,
                pipOrientationLock: null,
                runsInBackground: !1,
                pictureInPictureInteractive: !1,
                poolVisibility: "unpooled",
                muted: I,
                userMuted: !1,
                ...E,
                iframeId: null,
                pageLoaded: !1,
                hostWindowKey: s ?? null,
                launch: i,
                invite: r,
            },
        });
    },
    FRAME_LAUNCH_FAIL: function (e) {
        let { frameId: t, launchRequestId: n } = e,
            i = _.get(t);
        if (null != i && T(i, n)) return !1;
        (_.delete(t), f === t && (f = null));
    },
    FRAME_STOP: function (e) {
        let { frameId: t } = e;
        (_.delete(t), f === t && (f = null), Array.from(_.values()).some(d.x1) || (I = !1));
    },
    FRAME_CLEAR_MAIN_SLOT: function (e) {
        let { frameId: t } = e;
        if (f !== t) return !1;
        f = null;
    },
    FRAME_PROMOTE: function (e) {
        let { frameId: t } = e;
        if (null == _.get(t)) return !1;
        f = t;
    },
    FRAME_UPDATE_LAYOUT_MODE: function (e) {
        let { frameId: t, layoutMode: n } = e;
        return m(t, (e) => ({ ...e, layoutMode: n }));
    },
    FRAME_SET_PANEL_MODE: function (e) {
        let { frameId: t, activityPanelMode: n } = e;
        return m(t, (e) => ({ ...e, activityPanelMode: n }));
    },
    FRAME_SET_ORIENTATION_LOCK_STATE: function (e) {
        let { frameId: t, lockState: n, pictureInPictureLockState: i } = e;
        return m(t, (e) => ({
            ...e,
            orientationLock: n ?? null,
            pipOrientationLock: void 0 === i ? e.pipOrientationLock : i,
        }));
    },
    FRAME_SET_RUNS_IN_BACKGROUND: function (e) {
        let { frameId: t, enabled: n } = e;
        return m(t, (e) => ({ ...e, runsInBackground: n }));
    },
    FRAME_SET_PICTURE_IN_PICTURE_INTERACTIVE: function (e) {
        let { frameId: t, enabled: n } = e;
        return m(t, (e) => ({ ...e, pictureInPictureInteractive: n }));
    },
    FRAME_SET_PROXY_TICKET_REFRESHING: function (e) {
        let { frameId: t, refreshing: n, requestId: i } = e;
        return m(t, (e) =>
            n ? { ...e, proxyTicketRefreshing: !0, proxyTicketRequestId: i } : { ...e, proxyTicketRefreshing: !1 },
        );
    },
    FRAME_UPDATE_PROXY_TICKET: function (e) {
        let { applicationId: t, frameId: n, proxyTicket: i, refresh: r } = e;
        return m(n, (e) => ({ ...e, proxyTicket: i, proxyTicketForRefresh: r || h(t) }));
    },
    FRAME_POOL_VISIBILITY_UPDATE: function (e) {
        let { frameId: t, poolVisibility: n } = e;
        return m(t, (e) => ({ ...e, poolVisibility: n, muted: p(n, e.userMuted) }));
    },
    FRAME_SET_USER_MUTED: function (e) {
        let { frameId: t, muted: n } = e;
        return g(
            t,
            (e) => e.userMuted !== n,
            (e) => ({ ...e, userMuted: n, muted: p(e.poolVisibility, n) }),
        );
    },
    FRAME_SET_DEVICE_MUTED: function (e) {
        let { muted: t } = e;
        if (I === t) return !1;
        for (let e of ((I = t), _.values()))
            (0, d.x1)(e) &&
                _.set(e.id, { ...e, data: { ...e.data, muted: p(e.data.poolVisibility, e.data.userMuted) } });
    },
    EMBEDDED_APP_SHIM_STATE_UPDATE: function (e) {
        let { iframeId: t, state: n } = e;
        return N(t, (e) => ({ ...e, audible: n.audible }));
    },
    EMBEDDED_APP_SHIM_DISCONNECT: function (e) {
        let { iframeId: t } = e;
        return N(t, (e) => ({ ...e, ...E }));
    },
    FRAME_PAGE_LOADED: function (e) {
        let { frameId: t, iframeId: n, demoStatus: i } = e;
        return g(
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
        let { frameId: t, iframeId: n } = e;
        return g(
            t,
            (e) => e.iframeId !== n,
            (e) => ({ ...e, iframeId: n, demoStatus: void 0, pageLoaded: !1, pictureInPictureInteractive: !1, ...E }),
        );
    },
    FRAME_IFRAME_UNMOUNT: function (e) {
        let { frameId: t, iframeId: n } = e;
        return g(
            t,
            (e) => e.iframeId === n,
            (e) => ({ ...e, iframeId: null, pictureInPictureInteractive: !1, ...E }),
        );
    },
    FRAME_HOST_WINDOW_MOUNT: function (e) {
        let { frameId: t, windowKey: n } = e;
        return m(t, (e) => ({ ...e, hostWindowKey: n }));
    },
    FRAME_HOST_WINDOW_UNMOUNT: function (e) {
        let { frameId: t, windowKey: n } = e;
        return g(
            t,
            (e) => e.hostWindowKey === n,
            (e) => ({ ...e, hostWindowKey: null }),
        );
    },
    CHANNEL_SELECT: function (e) {
        return m(f, (e) => ({ ...e, layoutMode: d.y0.PIP }));
    },
    APPLICATION_FRAME_UPDATE: function (e) {
        let { applicationId: t } = e;
        return (A.set(t, Date.now()), !1);
    },
    CONNECTION_OPEN: function () {
        return (A.clear(), !1);
    },
});
n.d(t, {}, { A: O });
