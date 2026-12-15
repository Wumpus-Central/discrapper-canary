var r = n(855986),
    l = n(73153);
let s = new Map();
class i extends r.Ay.Store {
    getBackground(e) {
        return s.get(e) ?? null;
    }
}
let a = new i(l.h, {
    CONJURE_OVERLAY_BACKGROUND_SET: function (e) {
        let { projectId: t, blur: n, imageEtag: r } = e;
        s.set(t, { blur: n, imageEtag: r });
    },
});
n.d(t, {}, { A: a });
