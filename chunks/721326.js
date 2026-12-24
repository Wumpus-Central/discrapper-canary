var r = n(769991),
    i = n(73153),
    l = n(466754);
let a = new r.H();
function o(e) {
    i.h.dispatch({ type: "STREAM_DRAWING_SET_MODE", streamKey: e });
}
n.d(
    t,
    {},
    {
        WX: function (e) {
            o(l.A.getActiveStreamKey() === e ? null : e);
        },
        cW: function (e, t) {
            i.h.dispatch({ type: "STREAM_DRAWING_UPDATE_TOOLS", streamKey: e, settings: t });
        },
        vZ: a,
        w3: o,
    },
);
