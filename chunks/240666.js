n.d(t, { closeBackgroundedConjureAppFrames: () => _, A: () => w, returnToConjureFrameSurface: () => S });
var i = n(582128),
    r = n(991690),
    u = n(197184),
    a = n(625180),
    l = n(91242),
    o = n(457827),
    c = n(995802),
    A = n(734057),
    p = n(964167),
    s = n(944100),
    d = n(409397),
    P = n(869146),
    f = n(976860),
    I = n(331779),
    m = n(566870),
    C = n(506868),
    E = n(652215),
    g = n(165610);
let y = {
    isInHostWindow: (e) => null != (0, d.A)(e),
    isActivityPopoutOpen: () => P.A.getWindowOpen(E.MLl.ACTIVITY_POPOUT),
    hasOwnPictureInPicture: (e) => (0, m.A)(e),
    isPictureInPicture: (e) => (0, g.ny)(e)?.data.layoutMode === g.y0.PIP,
    enterPictureInPicture(e) {
        a.A.updateFrameLayoutMode({ frameId: e, layoutMode: g.y0.PIP });
    },
    isOnScreen(e) {
        let t = l.A.getFrame(e);
        return !(null != t && (0, C.mK)(t, (0, p.rm)())) && null != s.A.getWinningTarget(e);
    },
    openSurfaceChannel: (e, t) => ((0, f.pX)(E.BVt.CHANNEL(t.getGuildId() ?? E.ME, t.id)), !0),
    openPinnedApp: (e) => ((0, I.gD)(e), !0),
};
var N = n(933958),
    O = n(326843),
    F = n(964404),
    V = n(778597),
    L = n(111534),
    h = n(754027);
function M(e) {
    return (
        (0, h.Q5)(e.surface) ||
        (0, h.UT)(e) ||
        (e.intent === g.sV.MAIN && e.applicationId === L.A.getLastBuilderPreviewApplicationId())
    );
}
var v = n(263150);
function _(e, t) {
    if ((0, c.Pc)(e))
        for (let n of l.A.getAllFrames())
            n.applicationId === e &&
                n.id !== t &&
                !(n.surface.type === r.U.OVERLAY || M(n) || y.isInHostWindow(n)) &&
                (l.A.getMainFrame()?.id === n.id
                    ? !y.isActivityPopoutOpen() && y.isPictureInPicture(n)
                    : !y.isOnScreen(n.id)) &&
                (0, o.r)(n.id);
}
function S(e) {
    if (e.intent !== g.sV.INLINE || !(0, c.Pc)(e.applicationId)) return !1;
    let t = (0, v.pX)(e);
    if (null != t) return y.openPinnedApp(t);
    let n = A.A.getChannel((0, u.A)(e.surface));
    return null != n && y.openSurfaceChannel(e.surface, n);
}
function w(e, t) {
    let n = null != t ? (0, g.VA)(e, t) : null;
    i.useEffect(() => {
        if (null != n)
            return (
                _(e, n),
                !(function (e) {
                    let t = l.A.getFrame(e);
                    if (null == t || y.isActivityPopoutOpen()) return;
                    let n = l.A.getMainFrame()?.id === e;
                    t.intent === g.sV.MAIN
                        ? (n || a.A.promoteFrame(e), a.A.resetFrameLayoutModes(e))
                        : n && (0, c.Pc)(t.applicationId) && a.A.clearMainFrameSlot();
                })(n),
                () =>
                    (function (e) {
                        let t = l.A.getFrame(e);
                        if (null != t) {
                            var n;
                            let i;
                            ((0, O.A)(t, F.Ay) &&
                            (0, c.Pc)(t.applicationId) &&
                            ((n = t.id),
                            (null == (i = l.A.getMainFrame()) || i.id === n) &&
                                null == N.Ay.getCurrentEmbeddedActivity())
                                ? t.surface.type !== r.U.VOICE_CHANNEL || (0, h.Q5)(t.surface)
                                    ? 0
                                    : !V.A.isAppVisible(t.surface.channelId, !0)
                                : 1) ||
                            M(t) ||
                            y.hasOwnPictureInPicture(t) ||
                            y.isInHostWindow(t) ||
                            y.isActivityPopoutOpen()
                                ? t.intent === g.sV.MAIN && a.A.demoteMainFrame(e)
                                : (t.intent === g.sV.INLINE && a.A.promoteFrame(e), y.enterPictureInPicture(e));
                        }
                    })(n)
            );
    }, [e, n]);
}
