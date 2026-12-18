let i,
    r,
    a = new Set();
function s() {
    for (let e of a) e();
}
n.d(
    t,
    {},
    {
        Dl: s,
        Vu: function (e, t) {
            (r?.(), (i = e), (r = t?.(s)), s());
        },
        X6: function (e) {
            return (
                a.add(e),
                () => {
                    a.delete(e);
                }
            );
        },
        ru: function (e) {
            return e.isThread() && i?.(e.guild_id, e.parent_id) === !0;
        },
        xt: function () {
            return null != i;
        },
    },
);
