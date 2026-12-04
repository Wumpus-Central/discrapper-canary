var i = l(855986),
    s = l(487329),
    a = l(161518);
let n = {
    [s.iy.STREAM_SOUNDSHARE_FAILED]: 0,
    [s.iy.STREAM_SEND_HIGH_PACKET_LOSS]: 1,
    [s.iy.STREAM_VIEW_HIGH_PACKET_LOSS]: 1,
    [s.iy.STREAM_SEND_LOW_FPS]: 2,
    [s.iy.STREAM_VIEW_LOW_FPS]: 2,
    [s.iy.STREAM_BAD_NETWORK_QUALITY]: 3,
};
l.d(
    t,
    {},
    {
        A: function (e) {
            let t = e.id;
            return (0, i.bG)(
                [a.A],
                () => {
                    let e = Array.from(a.A.getActiveErrors().values())
                        .filter((e) => "streamKey" in e && e.streamKey === t && null != n[e.type])
                        .sort((e, t) => (n[e.type] ?? 0) - (n[t.type] ?? 0))[0];
                    return e?.type;
                },
                [t],
            );
        },
    },
);
