var r = n(858899),
    i = n(73153),
    l = n(367513),
    a = n(652896),
    o = n(346846),
    s = n(46653),
    u = n(130444),
    c = n(771011);
function d(e, t) {
    i.h.dispatch({
        type: "PASS_THE_CONTROLLER_UPDATE",
        streamKey: (0, a._z)(e),
        isHost: e.ownerId === s.default.getId(),
        host: e.ownerId,
        active: t,
    });
}
n.d(
    t,
    {},
    {
        Bw: function (e) {
            d(e, !c.A.isSelfPassingController((0, a._z)(e)));
        },
        HQ: function (e) {
            i.h.dispatch({ type: "PASS_THE_CONTROLLER_TAKE_BACK", streamKey: (0, a._z)(e) });
        },
        N_: function (e) {
            let t = (0, a._z)(e);
            c.A.isSelfHoldingController(t)
                ? d(e, !1)
                : ((0, o.A)(e),
                  l.A.selectParticipant(e.channelId, t),
                  d(e, !0),
                  null != c.A.getInputGuest(t) && (0, r.P0)({ text: u.Q.PRESS_ESC_TO_EXIT, variant: "default" }));
        },
    },
);
