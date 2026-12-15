var l = a(196765),
    t = a(854442),
    i = a(492428);
let r = (0, l.v)((e) => ({
    userId: null,
    generation: 0,
    origin: null,
    captureAvailable: !1,
    markCaptureAvailable: (n) => e((e) => (e.generation === n ? { captureAvailable: !0 } : e)),
    mode: null,
    setMode: (n) => e({ mode: n }),
    detailsModalOpen: !1,
    instructionsPosition: null,
    setInstructionsPosition: (n) => e({ instructionsPosition: n }),
    start: (n, a) => {
        ((0, i.R)() && (0, t.yJ)(),
            e((e) =>
                null == e.userId && (0, i.R)()
                    ? {
                          origin: n,
                          userId: a,
                          captureAvailable: !1,
                          mode: null,
                          detailsModalOpen: !1,
                          generation: e.generation + 1,
                      }
                    : e,
            ));
    },
    retarget: (n, a) =>
        e((e) =>
            null != e.userId && e.origin?.channelId !== n.channelId
                ? { origin: n, captureAvailable: a, mode: null, generation: e.generation + 1 }
                : e,
        ),
    stop: () =>
        e((e) => ({
            origin: null,
            userId: null,
            captureAvailable: !1,
            detailsModalOpen: !1,
            generation: e.generation + 1,
        })),
}));
a.d(
    n,
    {},
    {
        M: r,
        h: function (e, n) {
            return n ? (e ?? "capture") : "copy";
        },
    },
);
