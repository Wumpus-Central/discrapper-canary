n(582128);
var i = n(649050);
let r = ["gif", "webp", "png", "apng"],
    a = ["png", "jpg", "jpeg", "webp", "svg"];
function s(e) {
    return "type" in e && "image" === e.type && "string" == typeof e.src;
}
function l(e) {
    let t = e.toLowerCase().split(".").pop();
    return null != t && r.includes(t);
}
function o(e) {
    return "type" in e && "video" === e.type && "string" == typeof e.src;
}
function d(e) {
    return "type" in e && "lottie" === e.type && "function" == typeof e.lottie;
}
function c(e) {
    return "type" in e && "rive" === e.type && "function" == typeof e.rive;
}
function u(e) {
    return "type" in e && "animated-asset" === e.type;
}
function _(e) {
    return "type" in e && "illustration" === e.type;
}
n.d(
    t,
    {},
    {
        $P: c,
        Kh: function (e) {
            return "type" in e && "dynamic" === e.type && "component" in e;
        },
        OZ: function (e) {
            return u(e) ? (0, i.pu)(e.animation) : _(e) ? (0, i.kT)(e.illustration) : void 0;
        },
        Oy: function (e) {
            return null != e && ((!!s(e) && null != e.src && l(e.src)) || o(e) || d(e) || c(e) || u(e));
        },
        RJ: l,
        al: d,
        cZ: o,
        gA: function (e) {
            let t = e.toLowerCase().split(".").pop();
            return null != t && a.includes(t);
        },
        qY: u,
        rm: _,
        wu: s,
    },
);
