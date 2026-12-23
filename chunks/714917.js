var r = n(855986),
    s = n(73153);
let l = new Map();
class i extends r.Ay.Store {
    getBackground(e) {
        return l.get(e) ?? null;
    }
}
let a = new i(s.h, {
    CONJURE_OVERLAY_BACKGROUND_SET: function (e) {
        let { projectId: t, blur: n, imageEtag: r } = e;
        l.set(t, { blur: n, imageEtag: r });
    },
});
n.d(t, {}, { A: a });
