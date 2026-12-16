var i = n(73153);
n(403362);
var r = n(91242);
n.d(
    t,
    {},
    {
        r: function (e) {
            let t = r.A.getFrame(e);
            null != t &&
                i.h.dispatch({ type: "FRAME_STOP", surface: t.surface, applicationId: t.applicationId, frameId: t.id });
        },
    },
);
