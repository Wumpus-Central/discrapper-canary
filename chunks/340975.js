var a = t(582128),
    n = t(855986),
    o = t(506774),
    i = t(73153);
let r = "GlobalBannerAppPreview.v12";
class s extends n.Ay.Store {
    static displayName = "GlobalBannerPreviewStore";
    config;
    getConfig() {
        return (void 0 === this.config && (this.config = o.w.get(r) ?? null), this.config);
    }
    setConfig(e) {
        ((this.config = e), null == e ? o.w.remove(r) : o.w.set(r, e), this.emitChange());
    }
}
let d = new s(i.h),
    u = 221552 == t.j ? d : null;
function c(e) {
    d.setConfig(e);
}
let p = new Set(),
    b = !1;
function m(e) {
    return (
        p.add(e),
        () => {
            p.delete(e);
        }
    );
}
function h(e) {
    if ((e && null != x.pending && v({ ...x, pending: null }), e !== b)) for (let l of ((b = e), p)) l();
}
let f = new Set(),
    x = { pending: null, replayId: 0 },
    y = 0;
function g(e) {
    return (
        f.add(e),
        () => {
            f.delete(e);
        }
    );
}
function v(e) {
    for (let l of ((x = e), f)) l();
}
function C(e) {
    b || v({ ...x, pending: { action: e, id: ++y } });
}
t.d(
    l,
    {},
    {
        Ay: u,
        HF: function () {
            return a.useSyncExternalStore(g, () => x);
        },
        MF: function () {
            C("hide");
        },
        XP: function () {
            return (0, n.bG)([d], () => d.getConfig());
        },
        aL: function () {
            (d.setConfig(null), h(!1));
        },
        dR: function () {
            return a.useSyncExternalStore(m, () => b);
        },
        gQ: function () {
            let { pending: e } = x;
            null != e && v({ pending: null, replayId: "replay" === e.action ? e.id : x.replayId });
        },
        iM: function (e) {
            return e?.isStaff() === !0 || e?.isStaffPersonal() === !0;
        },
        nb: function (e) {
            (c(e), C("replay"));
        },
        nh: c,
        s2: h,
    },
);
