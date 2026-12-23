n.d(t, { wb: () => o, iL: () => u, fs: () => h });
var i = n(855986);
let l = (0, n(945810).mj)({
    kind: "user",
    name: "2026-11-media-picture-in-picture",
    defaultConfig: { available: !1 },
    variations: { 1: { available: !0 } },
});
var r = n(365951);
function s(e) {
    let t = "function" == typeof Element.prototype.moveBefore,
        { available: n } = l.useConfig({ location: "media_pip" }, { autoTrackExposure: e && t });
    return t && n;
}
function a(e) {
    let t = s(e),
        n = (0, i.bG)([r.A], () => r.A.isEnabled());
    return t && n;
}
function o() {
    return s(!0);
}
function u() {
    return a(!0);
}
function h() {
    return a(!1);
}
