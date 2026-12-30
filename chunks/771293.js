var i = n(582128),
    r = n(991690),
    u = n(197184),
    a = n(625180),
    o = n(91242),
    c = n(326843),
    l = n(457827),
    A = n(995802),
    p = n(964404),
    s = n(734057),
    d = n(631828),
    P = n(35525),
    I = n(881511),
    f = n(263150),
    m = n(652215),
    y = n(165610);
function C(e, t) {
    if ((0, A.Pc)(e))
        for (let n of o.A.getAllFrames())
            n.applicationId === e &&
                n.id !== t &&
                !(n.surface.type === r.U.OVERLAY || (0, I.D)(n) || P.A.isInHostWindow(n)) &&
                (o.A.getMainFrame()?.id === n.id
                    ? !P.A.isActivityPopoutOpen() && P.A.isPictureInPicture(n)
                    : !P.A.isOnScreen(n.id)) &&
                (0, l.r)(n.id);
}
n.d(
    t,
    {},
    {
        A: function (e, t) {
            let n = null != t ? (0, y.VA)(e, t) : null;
            i.useEffect(() => {
                if (null != n)
                    return (
                        C(e, n),
                        !(function (e) {
                            let t = o.A.getFrame(e);
                            if (null == t || P.A.isActivityPopoutOpen()) return;
                            let n = o.A.getMainFrame()?.id === e;
                            t.intent === y.sV.MAIN
                                ? (n || a.A.promoteFrame(e), a.A.resetFrameLayoutModes(e))
                                : n && (0, A.Pc)(t.applicationId) && a.A.clearMainFrameSlot();
                        })(n),
                        () =>
                            (function (e) {
                                let t = o.A.getFrame(e);
                                null != t &&
                                    (!(0, I.M)(t) ||
                                    (0, I.D)(t) ||
                                    P.A.hasOwnPictureInPicture(t) ||
                                    P.A.isInHostWindow(t) ||
                                    P.A.isActivityPopoutOpen()
                                        ? t.intent === y.sV.MAIN && a.A.demoteMainFrame(e)
                                        : (t.intent === y.sV.INLINE && a.A.promoteFrame(e),
                                          P.A.enterPictureInPicture(e)));
                            })(n)
                    );
            }, [e, n]);
        },
        closeBackgroundedConjureAppFrames: C,
        demoteStoppedMainSlotConjureFrame: function (e) {
            let t = o.A.getFrame(e);
            !(
                null == t ||
                o.A.getMainFrame()?.id !== e ||
                t.intent !== y.sV.INLINE ||
                !(0, A.Pc)(t.applicationId) ||
                (0, c.A)(t, p.Ay) ||
                P.A.isActivityPopoutOpen()
            ) &&
                P.A.isPictureInPicture(t) &&
                P.A.exitMainSlotPictureInPicture(e);
        },
        returnToConjureFrameSurface: function (e) {
            if (e.intent !== y.sV.INLINE || !(0, A.Pc)(e.applicationId)) return !1;
            let t = (0, f.pX)(e);
            if (null != t) return P.A.openPinnedApp(t);
            let n = s.A.getChannel((0, u.A)(e.surface));
            if (null == n) return !1;
            if (n.type === m.rbe.DM) {
                let t = "instanceKey" in e.surface ? e.surface.instanceKey : void 0;
                (0, d.YF)(n.id, { viewId: t });
            }
            return P.A.openSurfaceChannel(e.surface, n);
        },
    },
);
