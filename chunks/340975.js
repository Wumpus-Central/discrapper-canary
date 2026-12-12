var t = a(582128),
    n = a(855986),
    o = a(506774),
    i = a(73153);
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
    u = 221552 == a.j ? d : null;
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
    if ((e && null != f.pending && g({ ...f, pending: null }), e !== b)) for (let l of ((b = e), p)) l();
}
let y = new Set(),
    f = { pending: null, replayId: 0 },
    x = 0;
function v(e) {
    return (
        y.add(e),
        () => {
            y.delete(e);
        }
    );
}
function g(e) {
    for (let l of ((f = e), y)) l();
}
function j(e) {
    b || g({ ...f, pending: { action: e, id: ++x } });
}
a.d(
    l,
    {},
    {
        Ay: u,
        HF: function () {
            return t.useSyncExternalStore(v, () => f);
        },
        MF: function () {
            j("hide");
        },
        XP: function () {
            return (0, n.bG)([d], () => d.getConfig());
        },
        aL: function () {
            (d.setConfig(null), h(!1));
        },
        dR: function () {
            return t.useSyncExternalStore(m, () => b);
        },
        gQ: function () {
            let { pending: e } = f;
            null != e && g({ pending: null, replayId: "replay" === e.action ? e.id : f.replayId });
        },
        iM: function (e) {
            return e?.isStaff() === !0 || e?.isStaffPersonal() === !0;
        },
        nb: function (e) {
            (c(e), j("replay"));
        },
        nh: c,
        s2: h,
    },
);
