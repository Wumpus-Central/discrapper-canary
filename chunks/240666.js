n.d(t, { closeBackgroundedConjureAppFrames: () => v, A: () => w, returnToConjureFrameSurface: () => S });
var i = n(582128),
    r = n(991690),
    u = n(197184),
    a = n(625180),
    l = n(91242),
    c = n(457827),
    o = n(995802),
    A = n(734057),
    s = n(754027),
    d = n(260498),
    p = n(418811),
    f = n(964167),
    I = n(944100),
    P = n(409397),
    m = n(869146),
    C = n(976860),
    y = n(566870),
    E = n(69294),
    N = n(652215),
    O = n(165610);
let g = {
    isInHostWindow: (e) => null != (0, P.A)(e),
    isActivityPopoutOpen: () => m.A.getWindowOpen(N.MLl.ACTIVITY_POPOUT),
    hasOwnPictureInPicture: (e) => (0, y.A)(e),
    isPictureInPicture: (e) => (0, O.ny)(e)?.data.layoutMode === O.y0.PIP,
    enterPictureInPicture(e) {
        a.A.updateFrameLayoutMode({ frameId: e, layoutMode: O.y0.PIP });
    },
    isOnScreen(e) {
        let t = l.A.getFrame(e);
        return !(null != t && (0, E.mK)(t, (0, f.rm)())) && null != I.A.getWinningTarget(e);
    },
    openSurfaceChannel: (e, t) => ((0, C.pX)(N.BVt.CHANNEL(t.getGuildId() ?? N.ME, t.id)), !0),
};
var F = n(933958),
    V = n(326843),
    L = n(964404),
    h = n(778597),
    M = n(111534);
function _(e) {
    return (
        (0, s.Q5)(e.surface) ||
        (0, s.UT)(e) ||
        (e.intent === O.sV.MAIN && e.applicationId === M.A.getLastBuilderPreviewApplicationId())
    );
}
function v(e, t) {
    if ((0, o.Pc)(e))
        for (let n of l.A.getAllFrames())
            n.applicationId === e &&
                n.id !== t &&
                !(n.surface.type === r.U.OVERLAY || _(n) || g.isInHostWindow(n)) &&
                (l.A.getMainFrame()?.id === n.id
                    ? !g.isActivityPopoutOpen() && g.isPictureInPicture(n)
                    : !g.isOnScreen(n.id)) &&
                (0, c.r)(n.id);
}
function S(e) {
    if (e.intent !== O.sV.INLINE || !(0, o.Pc)(e.applicationId)) return !1;
    if ((0, s.Q5)(e.surface)) {
        let t = d.Ay.findProjectByApplicationId(e.applicationId);
        return null != t && (0, p.A)(t);
    }
    let t = A.A.getChannel((0, u.A)(e.surface));
    return null != t && g.openSurfaceChannel(e.surface, t);
}
function w(e, t) {
    let n = null != t ? (0, O.VA)(e, t) : null;
    i.useEffect(() => {
        if (null != n)
            return (
                v(e, n),
                !(function (e) {
                    let t = l.A.getFrame(e);
                    if (null == t || g.isActivityPopoutOpen()) return;
                    let n = l.A.getMainFrame()?.id === e;
                    t.intent === O.sV.MAIN
                        ? (n || a.A.promoteFrame(e), a.A.resetFrameLayoutModes(e))
                        : n && (0, o.Pc)(t.applicationId) && a.A.clearMainFrameSlot();
                })(n),
                () =>
                    (function (e) {
                        let t = l.A.getFrame(e);
                        if (null != t) {
                            var n;
                            let i;
                            ((0, V.A)(t, L.Ay) &&
                            (0, o.Pc)(t.applicationId) &&
                            ((n = t.id),
                            (null == (i = l.A.getMainFrame()) || i.id === n) &&
                                null == F.Ay.getCurrentEmbeddedActivity())
                                ? t.surface.type !== r.U.VOICE_CHANNEL || (0, s.Q5)(t.surface)
                                    ? 0
                                    : !h.A.isAppVisible(t.surface.channelId, !0)
                                : 1) ||
                            _(t) ||
                            g.hasOwnPictureInPicture(t) ||
                            g.isInHostWindow(t) ||
                            g.isActivityPopoutOpen()
                                ? t.intent === O.sV.MAIN && a.A.demoteMainFrame(e)
                                : (t.intent === O.sV.INLINE && a.A.promoteFrame(e), g.enterPictureInPicture(e));
                        }
                    })(n)
            );
    }, [e, n]);
}
