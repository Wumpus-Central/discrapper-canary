var i = n(73153),
    r = n(964167),
    u = n(625180),
    a = n(91242),
    o = n(944100),
    l = n(409397),
    A = n(869146),
    c = n(976860),
    p = n(331779),
    d = n(566870),
    s = n(506868),
    P = n(652215),
    I = n(165610);
n.d(
    t,
    {},
    {
        A: {
            isInHostWindow: (e) => null != (0, l.A)(e),
            isActivityPopoutOpen: () => A.A.getWindowOpen(P.MLl.ACTIVITY_POPOUT),
            hasOwnPictureInPicture: (e) => (0, d.A)(e),
            isPictureInPicture: (e) => (0, I.ny)(e)?.data.layoutMode === I.y0.PIP,
            enterPictureInPicture(e) {
                u.A.updateFrameLayoutMode({ frameId: e, layoutMode: I.y0.PIP });
            },
            exitMainSlotPictureInPicture(e) {
                u.A.clearMainFrameSlot();
            },
            isOnScreen(e) {
                let t = a.A.getFrame(e);
                return !(null != t && (0, s.mK)(t, (0, r.rm)())) && null != o.A.getWinningTarget(e);
            },
            openSurfaceChannel: (e, t) => ((0, c.pX)(P.BVt.CHANNEL(t.getGuildId() ?? P.ME, t.id)), !0),
            openPinnedApp: (e) => ((0, p.gD)(e), !0),
            focusMainSlotFrame(e) {
                return (
                    this.isActivityPopoutOpen()
                        ? i.h.dispatch({ type: "ACTIVITY_POPOUT_WINDOW_OPEN" })
                        : u.A.updateFrameLayoutMode({ frameId: e, layoutMode: I.y0.FOCUSED }),
                    !0
                );
            },
        },
    },
);
