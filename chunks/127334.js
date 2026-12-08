var i = n(73153);
n.d(
    t,
    {},
    {
        Cb: function (e, t) {
            i.h.dispatch({ type: "MEDIA_PIP_SESSION_DETACH", id: e, target: t });
        },
        JF: function () {
            i.h.dispatch({ type: "MEDIA_PIP_SESSIONS_CLEAR" });
        },
        Ly: function (e) {
            i.h.dispatch({ type: "MEDIA_PIP_SESSION_CLOSE", id: e });
        },
        MV: function (e) {
            i.h.dispatch({ type: "MEDIA_PIP_SESSION_REGISTER", session: e });
        },
        Ny: function (e, t) {
            i.h.dispatch({ type: "MEDIA_PIP_SESSION_LAYOUT_UPDATE", id: e, layout: t });
        },
        Z0: function (e) {
            i.h.dispatch({ type: "MEDIA_PIP_SESSION_RESEAT", id: e });
        },
        iD: function (e, t, n) {
            i.h.dispatch({ type: "MEDIA_PIP_SESSION_PLAYBACK_UPDATE", id: e, media: t, playing: n });
        },
        jE: function (e, t) {
            i.h.dispatch({ type: "MEDIA_PIP_SESSION_STOP_UPDATE", id: e, stop: t });
        },
        ob: function (e) {
            i.h.dispatch({ type: "MEDIA_PIP_SESSION_RETAIN", id: e });
        },
    },
);
