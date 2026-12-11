var i = n(980504),
    r = n(146587),
    a = n(130496);
let s = new Map([
    ["1574540482418049106", a.default.ZcGBYv],
    ["1574540482418049107", a.default.ANfV46],
    ["1574540482418049108", a.default.zo9GWH],
    ["1574540482418049109", a.default.hVFFDL],
    ["1574540482418049110", a.default.w45wat],
    ["1574540482418049111", a.default.CTvFso],
    ["1574540482418049112", a.default.rbbMa5],
    ["1574540482418049113", a.default.fj9udC],
    ["1574540482418049114", a.default.McCIhN],
    ["1574540482418049115", a.default.ZdFqTs],
    ["1574540482439024690", a.default.e26TM3],
    ["1574540482439024691", a.default["08v3re"]],
]);
function l(e) {
    return e === i.ht;
}
function o(e) {
    return l(e.soundPack);
}
n.d(
    t,
    {},
    {
        LS: o,
        M8: l,
        _9: function (e) {
            if (!o(e)) return e.name;
            let t = s.get(e.soundId);
            return null != t ? r.intl.string(t) : e.name;
        },
    },
);
