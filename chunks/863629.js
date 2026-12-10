var i = o(196765),
    t = o(854442),
    l = o(492428);
let s = (0, i.v)((n) => ({
    userId: null,
    generation: 0,
    origin: null,
    mode: "copy",
    setMode: (e) => n((n) => ({ mode: null == n.origin ? "copy" : e })),
    detailsModalOpen: !1,
    instructionsPosition: null,
    setInstructionsPosition: (e) => n({ instructionsPosition: e }),
    start: (e, o) => {
        ((0, l.R)() && (0, t.yJ)(),
            n((n) =>
                null == n.userId && (0, l.R)()
                    ? {
                          origin: e,
                          userId: o,
                          mode: null == e ? "copy" : "capture",
                          detailsModalOpen: !1,
                          generation: n.generation + 1,
                      }
                    : n,
            ));
    },
    stop: () => n((n) => ({ origin: null, userId: null, detailsModalOpen: !1, generation: n.generation + 1 })),
}));
o.d(e, {}, { M: s });
