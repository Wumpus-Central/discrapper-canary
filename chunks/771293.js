var i = n(582128),
    r = n(991690),
    u = n(197184),
    a = n(625180),
    o = n(91242),
    l = n(326843),
    A = n(457827),
    c = n(995802),
    p = n(964404),
    d = n(734057),
    s = n(35525),
    P = n(881511),
    I = n(263150),
    f = n(165610);
function m(e, t) {
    if ((0, c.Pc)(e))
        for (let n of o.A.getAllFrames())
            n.applicationId === e &&
                n.id !== t &&
                !(n.surface.type === r.U.OVERLAY || (0, P.D)(n) || s.A.isInHostWindow(n)) &&
                (o.A.getMainFrame()?.id === n.id
                    ? !s.A.isActivityPopoutOpen() && s.A.isPictureInPicture(n)
                    : !s.A.isOnScreen(n.id)) &&
                (0, A.r)(n.id);
}
n.d(
    t,
    {},
    {
        A: function (e, t) {
            let n = null != t ? (0, f.VA)(e, t) : null;
            i.useEffect(() => {
                if (null != n)
                    return (
                        m(e, n),
                        !(function (e) {
                            let t = o.A.getFrame(e);
                            if (null == t || s.A.isActivityPopoutOpen()) return;
                            let n = o.A.getMainFrame()?.id === e;
                            t.intent === f.sV.MAIN
                                ? (n || a.A.promoteFrame(e), a.A.resetFrameLayoutModes(e))
                                : n && (0, c.Pc)(t.applicationId) && a.A.clearMainFrameSlot();
                        })(n),
                        () =>
                            (function (e) {
                                let t = o.A.getFrame(e);
                                null != t &&
                                    (!(0, P.M)(t) ||
                                    (0, P.D)(t) ||
                                    s.A.hasOwnPictureInPicture(t) ||
                                    s.A.isInHostWindow(t) ||
                                    s.A.isActivityPopoutOpen()
                                        ? t.intent === f.sV.MAIN && a.A.demoteMainFrame(e)
                                        : (t.intent === f.sV.INLINE && a.A.promoteFrame(e),
                                          s.A.enterPictureInPicture(e)));
                            })(n)
                    );
            }, [e, n]);
        },
        closeBackgroundedConjureAppFrames: m,
        demoteStoppedMainSlotConjureFrame: function (e) {
            let t = o.A.getFrame(e);
            !(
                null == t ||
                o.A.getMainFrame()?.id !== e ||
                t.intent !== f.sV.INLINE ||
                !(0, c.Pc)(t.applicationId) ||
                (0, l.A)(t, p.Ay) ||
                s.A.isActivityPopoutOpen()
            ) &&
                s.A.isPictureInPicture(t) &&
                s.A.exitMainSlotPictureInPicture(e);
        },
        returnToConjureFrameSurface: function (e) {
            if (e.intent !== f.sV.INLINE || !(0, c.Pc)(e.applicationId)) return !1;
            let t = (0, I.pX)(e);
            if (null != t) return s.A.openPinnedApp(t);
            let n = d.A.getChannel((0, u.A)(e.surface));
            return null != n && s.A.openSurfaceChannel(e.surface, n);
        },
    },
);
