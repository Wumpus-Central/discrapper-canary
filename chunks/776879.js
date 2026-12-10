a.d(r, { A: () => t });
var d = a(855986),
    i = a(287809);
a(938796);
var s = a(851767);
function t(e) {
    var r;
    let a,
        t = (0, d.bG)([i.default], () => i.default.getCurrentUser()),
        n =
            ((a = (0, d.bG)([s.A], () => s.A.getUserProfile(e.id))),
            a?.bio === "" &&
                a?.pronouns === "" &&
                a?.banner === void 0 &&
                a?.accentColor === void 0 &&
                e.flags === e.publicFlags &&
                (a?.badges == null || a?.badges?.length === 0));
    return ((r = t?.id), r !== e.id && !n);
}
