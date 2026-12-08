n.d(t, { wb: () => o, iL: () => u, fs: () => h });
var i = n(855986);
let s = (0, n(945810).mj)({
    kind: "user",
    name: "2026-11-media-picture-in-picture",
    defaultConfig: { available: !1 },
    variations: { 1: { available: !0 } },
});
var l = n(365951);
function r(e) {
    let t = "function" == typeof Element.prototype.moveBefore,
        { available: n } = s.useConfig({ location: "media_pip" }, { autoTrackExposure: e && t });
    return t && n;
}
function a(e) {
    let t = r(e),
        n = (0, i.bG)([l.A], () => l.A.settings.enabled);
    return t && n;
}
function o() {
    return r(!0);
}
function u() {
    return a(!0);
}
function h() {
    return a(!1);
}
