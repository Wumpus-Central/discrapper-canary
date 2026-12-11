var a = n(858899),
    t = n(73153),
    i = n(407876),
    o = n(143133),
    r = n(432005),
    d = n(963852),
    c = n(195880),
    s = n(101392),
    u = n(399263),
    h = n(146587),
    m = n(290782);
function f() {
    (0, a.P0)({ text: h.intl.string((0, o.dU)(h.t.B3vFdU, m.default.srWQky)), variant: "critical" });
}
class p extends Error {}
function g(e) {
    t.h.dispatch({ type: "SLOWMODE_SET_COOLDOWN", channelId: e, slowmodeType: s.R.SendMessage, cooldownMs: 0 });
}
function I(e, l) {
    let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
        a = (0, c.m)(),
        o = new i.A();
    function s(l) {
        u.A.getFiles(e.channelId).some((e) => e.id === a) &&
            ((o._file = { ...o._file, ...l }),
            t.h.dispatch({ type: "UPLOAD_PROGRESS", channelId: e.channelId, file: o._file }));
    }
    function h() {
        t.h.dispatch({ type: "UPLOAD_COMPLETE", channelId: e.channelId, file: o._file, aborted: !1 });
    }
    return (
        (o.id = a),
        (o._file = { ...o._file, id: a, isPreparing: !0, items: l, preparedCount: 0, preparedTotal: n }),
        o.on("complete", h),
        t.h.dispatch({
            type: "UPLOAD_START",
            channelId: e.channelId,
            file: o._file,
            uploader: o,
            message: (0, r.rh)((0, d.Ay)({ ...e, nonce: a })),
        }),
        {
            nonce: a,
            uploader: o,
            clear: h,
            setPreparedCount: function (e) {
                s({ preparedCount: e });
            },
            markFailed: function () {
                s({ isPreparing: !1, preparationFailed: !0 });
            },
        }
    );
}
n.d(
    l,
    {},
    {
        Dx: g,
        MV: p,
        UQ: f,
        bH: function (e) {
            let { message: l, items: n, send: a } = e;
            for (let e of n) null != e.preparation && (e.preparation.claimed = !0);
            let t = n.filter((e) => null != e.preparation),
                i = I(l, n, t.length),
                o = 0;
            async function r(e) {
                if (null == e.preparation) return !0;
                let l = await e.preparation.ready;
                return (i.setPreparedCount(++o), l);
            }
            !(async function () {
                try {
                    if ((await Promise.all(n.map(r))).some((e) => !e) || n.some((e) => e.isCancelled()))
                        throw Error("Attachment preparation failed");
                    (await a(i), i.clear());
                } catch (e) {
                    (e instanceof p || f(), i.markFailed(), g(l.channelId));
                }
            })();
        },
        lH: I,
    },
);
