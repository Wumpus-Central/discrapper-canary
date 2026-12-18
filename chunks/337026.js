let i, r, a, s;
var l = n(485389),
    o = n(690814),
    d = n(681438);
let u = 0,
    c = !1;
function _() {
    (o.A.emitChange(), (0, d.Dl)());
}
async function E() {
    if (!(0, l.L)()) return;
    let e = u;
    null == a &&
        (a = (async () => {
            let { capGuildModel: t } = await Promise.all([
                n.e(42972),
                n.e(434018),
                n.e(100284),
                n.e(223535),
                n.e(966084),
            ]).then(n.bind(n, 844379));
            e === u &&
                (0, l.L)() &&
                (o.A.setModel(t), (0, d.Vu)((e, n) => (0, l.L)() && t.resolveChannel(e, n)), (i = t.subscribe(_)), _());
        })());
    try {
        await a;
    } finally {
        e === u && null == o.A.getModel() && (a = void 0);
    }
}
n.d(
    t,
    {},
    {
        F0: async function (e) {
            if ((await E(), !(0, l.L)() || null == o.A.getModel())) return;
            let t = u;
            null == s &&
                (s = (async () => {
                    let n = await e();
                    t === u && (0, l.L)() && (o.A.setChannelList(n), (c = !0), _());
                })());
            try {
                await s;
            } finally {
                t !== u || c || (s = void 0);
            }
        },
        PQ: function () {
            (u++,
                r?.(),
                (r = void 0),
                i?.(),
                (i = void 0),
                o.A.setModel(void 0),
                o.A.setChannelList(void 0),
                (c = !1),
                (a = void 0),
                (s = void 0),
                (0, d.Vu)(void 0),
                _());
        },
        V2: E,
        qM: function (e) {
            null != o.A.getModel() && (0, l.L)() && null == r && (r = e());
        },
    },
);
