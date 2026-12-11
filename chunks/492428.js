let i;
var r = n(855986),
    a = n(287809);
function s(e) {
    return e?.isStaff() === !0 || e?.isStaffPersonal() === !0;
}
let l = !1;
n.d(
    t,
    {},
    {
        R: function () {
            let e = a.default.getCurrentUser();
            return (e !== i && ((i = e), (l = s(e))), l);
        },
        y: function () {
            return (0, r.bG)([a.default], () => s(a.default.getCurrentUser()));
        },
    },
);
