n(824446);
var i = n(146587);
let r = !1;
function a(e, t) {
    return r && "en-US" === i.intl.currentLocale ? t : e;
}
n.d(
    t,
    {},
    {
        as: function () {
            r = !0;
        },
        c8: function (e) {
            return a(void 0, e);
        },
        dU: a,
    },
);
