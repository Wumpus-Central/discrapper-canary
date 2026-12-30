var i = n(73153),
    r = n(964167),
    u = n(625180),
    a = n(91242),
    o = n(944100),
    c = n(409397),
    l = n(869146),
    A = n(976860),
    p = n(331779),
    s = n(566870),
    d = n(506868),
    P = n(652215),
    I = n(165610);
n.d(
    t,
    {},
    {
        A: {
            isInHostWindow: (e) => null != (0, c.A)(e),
            isActivityPopoutOpen: () => l.A.getWindowOpen(P.MLl.ACTIVITY_POPOUT),
            hasOwnPictureInPicture: (e) => (0, s.A)(e),
            isPictureInPicture: (e) => (0, I.ny)(e)?.data.layoutMode === I.y0.PIP,
            enterPictureInPicture(e) {
                u.A.updateFrameLayoutMode({ frameId: e, layoutMode: I.y0.PIP });
            },
            exitMainSlotPictureInPicture(e) {
                u.A.clearMainFrameSlot();
            },
            isOnScreen(e) {
                let t = a.A.getFrame(e);
                return !(null != t && (0, d.mK)(t, (0, r.rm)())) && null != o.A.getWinningTarget(e);
            },
            openSurfaceChannel: (e, t) => ((0, A.pX)(P.BVt.CHANNEL(t.getGuildId() ?? P.ME, t.id)), !0),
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
