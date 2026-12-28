n.d(t, {
    closeBackgroundedConjureAppFrames: () => _,
    A: () => H,
    demoteStoppedMainSlotConjureFrame: () => v,
    returnToConjureFrameSurface: () => w,
});
var i = n(582128),
    r = n(991690),
    u = n(197184),
    a = n(625180),
    l = n(91242),
    o = n(326843),
    c = n(457827),
    A = n(995802),
    p = n(964404),
    s = n(734057),
    d = n(964167),
    P = n(944100),
    I = n(409397),
    f = n(869146),
    m = n(976860),
    C = n(331779),
    E = n(566870),
    g = n(506868),
    y = n(652215),
    F = n(165610);
let N = {
    isInHostWindow: (e) => null != (0, I.A)(e),
    isActivityPopoutOpen: () => f.A.getWindowOpen(y.MLl.ACTIVITY_POPOUT),
    hasOwnPictureInPicture: (e) => (0, E.A)(e),
    isPictureInPicture: (e) => (0, F.ny)(e)?.data.layoutMode === F.y0.PIP,
    enterPictureInPicture(e) {
        a.A.updateFrameLayoutMode({ frameId: e, layoutMode: F.y0.PIP });
    },
    exitMainSlotPictureInPicture(e) {
        a.A.clearMainFrameSlot();
    },
    isOnScreen(e) {
        let t = l.A.getFrame(e);
        return !(null != t && (0, g.mK)(t, (0, d.rm)())) && null != P.A.getWinningTarget(e);
    },
    openSurfaceChannel: (e, t) => ((0, m.pX)(y.BVt.CHANNEL(t.getGuildId() ?? y.ME, t.id)), !0),
    openPinnedApp: (e) => ((0, C.gD)(e), !0),
};
var M = n(933958),
    O = n(778597),
    V = n(111534),
    L = n(754027);
function S(e) {
    return (
        (0, L.Q5)(e.surface) ||
        (0, L.UT)(e) ||
        (e.intent === F.sV.MAIN && e.applicationId === V.A.getLastBuilderPreviewApplicationId())
    );
}
var h = n(263150);
function v(e) {
    let t = l.A.getFrame(e);
    !(
        null == t ||
        l.A.getMainFrame()?.id !== e ||
        t.intent !== F.sV.INLINE ||
        !(0, A.Pc)(t.applicationId) ||
        (0, o.A)(t, p.Ay) ||
        N.isActivityPopoutOpen()
    ) &&
        N.isPictureInPicture(t) &&
        N.exitMainSlotPictureInPicture(e);
}
function _(e, t) {
    if ((0, A.Pc)(e))
        for (let n of l.A.getAllFrames())
            n.applicationId === e &&
                n.id !== t &&
                !(n.surface.type === r.U.OVERLAY || S(n) || N.isInHostWindow(n)) &&
                (l.A.getMainFrame()?.id === n.id
                    ? !N.isActivityPopoutOpen() && N.isPictureInPicture(n)
                    : !N.isOnScreen(n.id)) &&
                (0, c.r)(n.id);
}
function w(e) {
    if (e.intent !== F.sV.INLINE || !(0, A.Pc)(e.applicationId)) return !1;
    let t = (0, h.pX)(e);
    if (null != t) return N.openPinnedApp(t);
    let n = s.A.getChannel((0, u.A)(e.surface));
    return null != n && N.openSurfaceChannel(e.surface, n);
}
function H(e, t) {
    let n = null != t ? (0, F.VA)(e, t) : null;
    i.useEffect(() => {
        if (null != n)
            return (
                _(e, n),
                !(function (e) {
                    let t = l.A.getFrame(e);
                    if (null == t || N.isActivityPopoutOpen()) return;
                    let n = l.A.getMainFrame()?.id === e;
                    t.intent === F.sV.MAIN
                        ? (n || a.A.promoteFrame(e), a.A.resetFrameLayoutModes(e))
                        : n && (0, A.Pc)(t.applicationId) && a.A.clearMainFrameSlot();
                })(n),
                () =>
                    (function (e) {
                        let t = l.A.getFrame(e);
                        if (null != t) {
                            var n;
                            let i;
                            ((0, o.A)(t, p.Ay) &&
                            (0, A.Pc)(t.applicationId) &&
                            ((n = t.id),
                            (null == (i = l.A.getMainFrame()) || i.id === n) &&
                                null == M.Ay.getCurrentEmbeddedActivity())
                                ? t.surface.type !== r.U.VOICE_CHANNEL || (0, L.Q5)(t.surface)
                                    ? 0
                                    : !O.A.isAppVisible(t.surface.channelId, !0)
                                : 1) ||
                            S(t) ||
                            N.hasOwnPictureInPicture(t) ||
                            N.isInHostWindow(t) ||
                            N.isActivityPopoutOpen()
                                ? t.intent === F.sV.MAIN && a.A.demoteMainFrame(e)
                                : (t.intent === F.sV.INLINE && a.A.promoteFrame(e), N.enterPictureInPicture(e));
                        }
                    })(n)
            );
    }, [e, n]);
}
