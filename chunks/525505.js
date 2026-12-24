var r = n(855986),
    i = n(46653),
    l = n(487329),
    a = n(161518),
    o = n(731854);
function s(e, t) {
    return (0, r.bG)([a.A, i.default], () => {
        for (let n of i.default.getId() === t
            ? [
                  ...(e === o.x.STREAM ? a.A.getActiveErrorsOfType(l.iy.SCREENSHARE_OS_ERROR) : []),
                  ...a.A.getActiveErrorsOfType(l.iy.VIDEO_STREAM_SENDER_READY_TIMEOUT),
                  ...a.A.getActiveErrorsOfType(l.iy.VIDEO_STREAM_SENDER_READY_TIMEOUT_NO_STREAM),
              ]
            : [
                  ...a.A.getActiveErrorsOfType(l.iy.VIDEO_STREAM_RECEIVER_READY_TIMEOUT),
                  ...a.A.getActiveErrorsOfType(l.iy.VIDEO_STREAM_RECEIVER_READY_TIMEOUT_NO_STREAM),
              ])
            if (n.mediaContext === e && n.userId === t) return n;
    });
}
n.d(
    t,
    {},
    {
        A: function (e, t) {
            return s(e, t)?.type;
        },
        u: s,
    },
);
