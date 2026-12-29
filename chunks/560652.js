var r = n(901562);
let l = null;
n.d(
    t,
    {},
    {
        eg: function (e) {
            return null != l && l.projectId === e && Date.now() <= l.until;
        },
        ld: function (e) {
            l = { projectId: e, until: Date.now() + 2e3 };
        },
        pU: function () {
            r.At.preload();
        },
    },
);
