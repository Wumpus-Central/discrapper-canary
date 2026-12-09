let l;
var s = n(855986),
    a = n(287809);
function i(e) {
    return e?.isStaff() === !0 || e?.isStaffPersonal() === !0;
}
let r = !1;
n.d(
    t,
    {},
    {
        R: function () {
            let e = a.default.getCurrentUser();
            return (e !== l && ((l = e), (r = i(e))), r);
        },
        y: function () {
            return (0, s.bG)([a.default], () => i(a.default.getCurrentUser()));
        },
    },
);
