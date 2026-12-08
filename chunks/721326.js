var i = n(769991),
    r = n(73153),
    l = n(466754);
let s = new i.H();
function a(e) {
    r.h.dispatch({ type: "STREAM_DRAWING_SET_MODE", streamKey: e });
}
n.d(
    t,
    {},
    {
        WX: function (e) {
            a(l.A.getActiveStreamKey() === e ? null : e);
        },
        cW: function (e, t) {
            r.h.dispatch({ type: "STREAM_DRAWING_UPDATE_TOOLS", streamKey: e, settings: t });
        },
        vZ: s,
        w3: a,
    },
);
