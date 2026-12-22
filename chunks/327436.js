var i = n(855986),
    l = n(373949),
    r = n(344693),
    a = n(386203);
let s = [];
function o() {
    let e = (0, l.Pu)(),
        t = (0, i.yK)([a.A], () =>
            r.Jc.filter((e) => {
                let { labId: t } = e;
                return a.A.isLabEnabled(t);
            }).map((e) => {
                let { labId: t } = e;
                return t;
            }),
        );
    return e ? t : s;
}
n.d(
    t,
    {},
    {
        A: function () {
            return o().length;
        },
        n: o,
    },
);
